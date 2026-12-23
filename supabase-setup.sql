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
