-- My Wishlist: database setup.
-- Supabase dashboard > SQL Editor > New query > paste all of this > Run.
-- Safe to run more than once.

create table if not exists public.wishlists (
    user_id uuid primary key references auth.users (id) on delete cascade,
    data jsonb not null,
    version integer not null default 1,
    updated_at timestamptz not null default now(),
    constraint wishlists_data_size check (octet_length(data::text) < 1000000)
);

-- Each person can only reach their own row.
alter table public.wishlists enable row level security;

revoke all on public.wishlists from anon, authenticated;
grant select, insert, update on public.wishlists to authenticated;

drop policy if exists "Read own wishlist" on public.wishlists;
create policy "Read own wishlist" on public.wishlists
    for select to authenticated
    using ((select auth.uid()) = user_id);

drop policy if exists "Create own wishlist" on public.wishlists;
create policy "Create own wishlist" on public.wishlists
    for insert to authenticated
    with check ((select auth.uid()) = user_id);

drop policy if exists "Update own wishlist" on public.wishlists;
create policy "Update own wishlist" on public.wishlists
    for update to authenticated
    using ((select auth.uid()) = user_id)
    with check ((select auth.uid()) = user_id);

-- Keep updated_at correct on every save.
create or replace function public.set_wishlist_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
    new.updated_at = now();
    return new;
end;
$$;

drop trigger if exists wishlists_updated_at on public.wishlists;
create trigger wishlists_updated_at
    before update on public.wishlists
    for each row execute function public.set_wishlist_updated_at();

-- ------------------------------------------
-- Sharing with a QR code
-- ------------------------------------------

-- One share link per person. The random token is the secret part of the link.
create table if not exists public.wishlist_shares (
    user_id uuid primary key references auth.users (id) on delete cascade,
    token text not null unique default replace(gen_random_uuid()::text, '-', ''),
    name text not null default '',
    created_at timestamptz not null default now(),
    constraint wishlist_shares_name_length check (char_length(name) <= 40)
);

-- Each list can have its own link. An empty list_id is the link for all items.
alter table public.wishlist_shares add column if not exists list_id text not null default '';
alter table public.wishlist_shares drop constraint if exists wishlist_shares_list_length;
alter table public.wishlist_shares add constraint wishlist_shares_list_length
    check (char_length(list_id) <= 40);
alter table if exists public.gift_claims drop constraint if exists gift_claims_user_id_fkey;
alter table public.wishlist_shares drop constraint if exists wishlist_shares_pkey;
alter table public.wishlist_shares add primary key (user_id, list_id);

alter table public.wishlist_shares enable row level security;

-- The token cannot be chosen or changed by the browser.
revoke all on public.wishlist_shares from anon, authenticated;
grant select, delete on public.wishlist_shares to authenticated;
grant insert (user_id, name, list_id) on public.wishlist_shares to authenticated;
grant update (name) on public.wishlist_shares to authenticated;

drop policy if exists "Manage own share" on public.wishlist_shares;
create policy "Manage own share" on public.wishlist_shares
    for all to authenticated
    using ((select auth.uid()) = user_id)
    with check ((select auth.uid()) = user_id);

-- ------------------------------------------
-- Gift booking by friends (no login needed)
-- ------------------------------------------

-- Nobody can open this table directly, not even the owner of the wishlist:
-- the functions below decide what each person may see.
-- amount is empty when one person gives the whole gift, or the part of the
-- price a friend wants to give when several friends share one gift.
create table if not exists public.gift_claims (
    user_id uuid not null,
    item_id text not null,
    claimer_name text not null,
    claim_secret uuid not null default gen_random_uuid(),
    created_at timestamptz not null default now(),
    constraint gift_claims_name_length check (char_length(claimer_name) between 1 and 40)
);

alter table public.gift_claims add column if not exists amount numeric(12, 2);
alter table public.gift_claims drop constraint if exists gift_claims_amount;
alter table public.gift_claims add constraint gift_claims_amount check (amount is null or amount >= 1);
alter table public.gift_claims drop constraint if exists gift_claims_pkey;
alter table public.gift_claims add primary key (claim_secret);
alter table public.gift_claims drop constraint if exists gift_claims_user_id_fkey;
alter table public.gift_claims add constraint gift_claims_user_id_fkey
    foreign key (user_id) references public.wishlists (user_id) on delete cascade;
create index if not exists gift_claims_item on public.gift_claims (user_id, item_id);

alter table public.gift_claims enable row level security;
revoke all on public.gift_claims from anon, authenticated;

-- Bookings are cleared once the owner has stopped their last link.
create or replace function public.clear_gifts_without_share()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
    delete from public.gift_claims c
    where c.user_id = old.user_id
        and not exists (
            select 1 from public.wishlist_shares s where s.user_id = old.user_id
        );
    return null;
end;
$$;

drop trigger if exists wishlist_shares_clear_gifts on public.wishlist_shares;
create trigger wishlist_shares_clear_gifts
    after delete on public.wishlist_shares
    for each row execute function public.clear_gifts_without_share();

-- Items that are not bought yet, in list order.
create or replace function public.get_wanted_items(wishlist_data jsonb)
returns table (item jsonb, position_number bigint)
language sql
immutable
set search_path = ''
as $$
    select product.value, product.ordinality
    from jsonb_array_elements(
        case when jsonb_typeof(wishlist_data -> 'products') = 'array'
            then wishlist_data -> 'products'
            else '[]'::jsonb
        end
    ) with ordinality as product
    where product.value -> 'purchased' is distinct from 'true'::jsonb;
$$;

-- The details of one list, or nothing if it was deleted.
create or replace function public.get_list_details(wishlist_data jsonb, wanted_list text)
returns jsonb
language sql
immutable
set search_path = ''
as $$
    select list.value
    from jsonb_array_elements(
        case when jsonb_typeof(wishlist_data -> 'lists') = 'array'
            then wishlist_data -> 'lists'
            else '[]'::jsonb
        end
    ) as list
    where list.value ->> 'id' = wanted_list
    limit 1;
$$;

-- Books a whole gift (no amount) or a part of it. Returns a secret that lets
-- the same person cancel later, or nothing if that is not possible any more.
drop function if exists public.claim_gift(text, text, text);
create or replace function public.claim_gift(
    share_token text,
    gift_item text,
    gift_name text,
    gift_amount numeric default null
)
returns uuid
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
    share public.wishlist_shares;
    wishlist jsonb;
    price numeric;
    booked integer;
    booked_whole boolean;
    booked_amount numeric;
    new_secret uuid;
begin
    select * into share from public.wishlist_shares s where s.token = share_token;
    if not found
        or btrim(coalesce(gift_name, '')) = ''
        or (select auth.uid()) is not distinct from share.user_id then
        return null;
    end if;

    -- One booking at a time per wishlist, so two friends cannot take the same gift
    select w.data into wishlist from public.wishlists w
    where w.user_id = share.user_id for update;

    select case when jsonb_typeof(wanted.item -> 'price') = 'number'
        then (wanted.item ->> 'price')::numeric end
    into price
    from public.get_wanted_items(wishlist) wanted
    where wanted.item ->> 'id' = gift_item
        and (
            share.list_id = ''
            or (
                wanted.item ->> 'listId' = share.list_id
                and public.get_list_details(wishlist, share.list_id) is not null
            )
        )
    limit 1;
    if price is null then
        return null;
    end if;

    -- Keeps someone with the link from filling the database
    if (select count(*) from public.gift_claims c where c.user_id = share.user_id) >= 2000 then
        return null;
    end if;

    select count(*), coalesce(bool_or(c.amount is null), false), coalesce(sum(c.amount), 0)
    into booked, booked_whole, booked_amount
    from public.gift_claims c
    where c.user_id = share.user_id and c.item_id = gift_item;

    if gift_amount is null then
        if booked > 0 then
            return null;
        end if;
    elsif booked_whole
        or booked >= 30
        or gift_amount < 1
        or booked_amount + round(gift_amount, 2) > price then
        return null;
    end if;

    insert into public.gift_claims (user_id, item_id, claimer_name, amount)
    values (share.user_id, gift_item, left(btrim(gift_name), 40), round(gift_amount, 2))
    returning claim_secret into new_secret;
    return new_secret;
end;
$$;

create or replace function public.cancel_gift(share_token text, gift_item text, gift_secret uuid)
returns boolean
language sql
volatile
security definer
set search_path = ''
as $$
    with removed as (
        delete from public.gift_claims c
        using public.wishlist_shares s
        where s.token = share_token
            and c.user_id = s.user_id
            and c.item_id = gift_item
            and c.claim_secret = gift_secret
        returning c.item_id
    )
    select exists (select 1 from removed);
$$;

-- The owner only learns how many surprises are coming, never which.
create or replace function public.get_my_gift_count()
returns integer
language sql
stable
security definer
set search_path = ''
as $$
    select count(distinct c.item_id)::integer
    from public.gift_claims c
    join public.wishlists w on w.user_id = c.user_id
    where c.user_id = (select auth.uid())
        and exists (
            select 1 from public.get_wanted_items(w.data) wanted
            where wanted.item ->> 'id' = c.item_id
        );
$$;

revoke all on function public.clear_gifts_without_share() from public, anon, authenticated;
revoke all on function public.get_list_details(jsonb, text) from public, anon, authenticated;
revoke all on function public.get_wanted_items(jsonb) from public, anon, authenticated;
revoke all on function public.claim_gift(text, text, text, numeric) from public;
revoke all on function public.cancel_gift(text, text, uuid) from public;
revoke all on function public.get_my_gift_count() from public, anon;
grant execute on function public.claim_gift(text, text, text, numeric) to anon, authenticated;
grant execute on function public.cancel_gift(text, text, uuid) to anon, authenticated;
grant execute on function public.get_my_gift_count() to authenticated;

-- The only way to read someone else's list: with the exact token, and only
-- these fields of items that are not bought yet. A logged-in owner does not
-- get the bookings, so the surprise is safe when they open their own link.
create or replace function public.get_shared_wishlist(share_token text)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
    select jsonb_build_object(
        'name', s.name,
        'isOwner', (select auth.uid()) is not distinct from s.user_id,
        'listName', list.details -> 'name',
        'occasion', list.details -> 'occasion',
        'date', list.details -> 'date',
        'items', coalesce((
            select jsonb_agg(jsonb_build_object(
                'id', wanted.item -> 'id',
                'name', wanted.item -> 'name',
                'price', wanted.item -> 'price',
                'url', wanted.item -> 'url',
                'photo', wanted.item -> 'photo',
                'category', wanted.item -> 'category',
                'priority', wanted.item -> 'priority',
                'bookedBy', gifts.whole_name,
                'pledged', gifts.pledged,
                'pledgedBy', gifts.names
            ) order by wanted.position_number)
            from public.get_wanted_items(w.data) wanted
            left join lateral (
                select
                    max(c.claimer_name) filter (where c.amount is null) as whole_name,
                    sum(c.amount) as pledged,
                    jsonb_agg(c.claimer_name order by c.created_at)
                        filter (where c.amount is not null) as names
                from public.gift_claims c
                where c.user_id = s.user_id
                    and c.item_id = wanted.item ->> 'id'
                    and (select auth.uid()) is distinct from s.user_id
            ) gifts on true
            where s.list_id = '' or wanted.item ->> 'listId' = s.list_id
        ), '[]'::jsonb)
    )
    from public.wishlist_shares s
    join public.wishlists w on w.user_id = s.user_id
    left join lateral (
        select public.get_list_details(w.data, s.list_id) as details
    ) list on true
    where s.token = share_token
        and (s.list_id = '' or list.details is not null);
$$;

revoke all on function public.get_shared_wishlist(text) from public;
grant execute on function public.get_shared_wishlist(text) to anon, authenticated;
