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

alter table public.wishlist_shares enable row level security;

-- The token cannot be chosen or changed by the browser.
revoke all on public.wishlist_shares from anon, authenticated;
grant select, delete on public.wishlist_shares to authenticated;
grant insert (user_id, name) on public.wishlist_shares to authenticated;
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
-- Stopping sharing also deletes the bookings made with that link.
create table if not exists public.gift_claims (
    user_id uuid not null references public.wishlist_shares (user_id) on delete cascade,
    item_id text not null,
    claimer_name text not null,
    claim_secret uuid not null default gen_random_uuid(),
    created_at timestamptz not null default now(),
    primary key (user_id, item_id),
    constraint gift_claims_name_length check (char_length(claimer_name) between 1 and 40)
);

alter table public.gift_claims enable row level security;
revoke all on public.gift_claims from anon, authenticated;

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

-- Books one item. Returns a secret that lets the same person cancel later,
-- or nothing if the item is already booked or no longer on the list.
create or replace function public.claim_gift(share_token text, gift_item text, gift_name text)
returns uuid
language sql
volatile
security definer
set search_path = ''
as $$
    insert into public.gift_claims (user_id, item_id, claimer_name)
    select s.user_id, gift_item, left(btrim(gift_name), 40)
    from public.wishlist_shares s
    join public.wishlists w on w.user_id = s.user_id
    where s.token = share_token
        and btrim(gift_name) <> ''
        and (select auth.uid()) is distinct from s.user_id
        and exists (
            select 1 from public.get_wanted_items(w.data) wanted
            where wanted.item ->> 'id' = gift_item
        )
    on conflict do nothing
    returning claim_secret;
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
    select count(*)::integer
    from public.gift_claims c
    join public.wishlists w on w.user_id = c.user_id
    where c.user_id = (select auth.uid())
        and exists (
            select 1 from public.get_wanted_items(w.data) wanted
            where wanted.item ->> 'id' = c.item_id
        );
$$;

revoke all on function public.get_wanted_items(jsonb) from public, anon, authenticated;
revoke all on function public.claim_gift(text, text, text) from public;
revoke all on function public.cancel_gift(text, text, uuid) from public;
revoke all on function public.get_my_gift_count() from public, anon;
grant execute on function public.claim_gift(text, text, text) to anon, authenticated;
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
        'items', coalesce((
            select jsonb_agg(jsonb_build_object(
                'id', wanted.item -> 'id',
                'name', wanted.item -> 'name',
                'price', wanted.item -> 'price',
                'url', wanted.item -> 'url',
                'category', wanted.item -> 'category',
                'priority', wanted.item -> 'priority',
                'bookedBy', case when (select auth.uid()) is distinct from s.user_id
                    then c.claimer_name
                end
            ) order by wanted.position_number)
            from public.get_wanted_items(w.data) wanted
            left join public.gift_claims c
                on c.user_id = s.user_id and c.item_id = wanted.item ->> 'id'
        ), '[]'::jsonb)
    )
    from public.wishlist_shares s
    join public.wishlists w on w.user_id = s.user_id
    where s.token = share_token;
$$;

revoke all on function public.get_shared_wishlist(text) from public;
grant execute on function public.get_shared_wishlist(text) to anon, authenticated;
