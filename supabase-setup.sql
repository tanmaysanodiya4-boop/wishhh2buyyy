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

-- The only way to read someone else's list: with the exact token, and only
-- these fields of items that are not bought yet.
create or replace function public.get_shared_wishlist(share_token text)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
    select jsonb_build_object(
        'name', s.name,
        'items', coalesce((
            select jsonb_agg(jsonb_build_object(
                'name', item -> 'name',
                'price', item -> 'price',
                'url', item -> 'url',
                'category', item -> 'category',
                'priority', item -> 'priority'
            ) order by position)
            from jsonb_array_elements(
                case when jsonb_typeof(w.data -> 'products') = 'array'
                    then w.data -> 'products'
                    else '[]'::jsonb
                end
            ) with ordinality as products (item, position)
            where item -> 'purchased' is distinct from 'true'::jsonb
        ), '[]'::jsonb)
    )
    from public.wishlist_shares s
    join public.wishlists w on w.user_id = s.user_id
    where s.token = share_token;
$$;

revoke all on function public.get_shared_wishlist(text) from public;
grant execute on function public.get_shared_wishlist(text) to anon, authenticated;
