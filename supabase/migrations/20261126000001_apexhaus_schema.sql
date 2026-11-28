-- APEXHAUS Bespoke Car Dealership & Modding Atelier Schema
-- Follows Supabase & Postgres Best Practices (RLS on all public tables, TO role clauses, cached select auth.uid(), B-tree FK indexes)

create table if not exists public.saved_builds (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete cascade,
  build_code text not null unique,
  title text not null,
  config jsonb not null,
  summary jsonb not null,
  is_public boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_saved_builds_user_id on public.saved_builds using btree (user_id);
create index if not exists idx_saved_builds_build_code on public.saved_builds using btree (build_code);

alter table public.saved_builds enable row level security;

-- Public builds can be loaded by build_code; private builds belong strictly to their owner
create policy "Public saved builds are viewable by everyone"
  on public.saved_builds
  for select
  to anon, authenticated
  using ( is_public = true or (select auth.uid()) = user_id );

create policy "Authenticated users insert own builds"
  on public.saved_builds
  for insert
  to authenticated
  with check ( (select auth.uid()) = user_id );

create policy "Users update own saved builds"
  on public.saved_builds
  for update
  to authenticated
  using ( (select auth.uid()) = user_id )
  with check ( (select auth.uid()) = user_id );

create policy "Users delete own saved builds"
  on public.saved_builds
  for delete
  to authenticated
  using ( (select auth.uid()) = user_id );

create table if not exists public.acquisition_orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete set null,
  order_number text not null unique,
  order_type text not null check (order_type in ('stock-acquisition', 'turnkey-modded-build', 'atelier-parts-only')),
  client_name text not null,
  client_email text not null,
  delivery_city text not null,
  payment_method text not null,
  vehicle_name text not null,
  marque text not null,
  build_code text not null,
  total_usd integer not null check (total_usd >= 0),
  status text not null default 'Confirmed Allocation',
  created_at timestamptz not null default now()
);

create index if not exists idx_acquisition_orders_user_id on public.acquisition_orders using btree (user_id);

alter table public.acquisition_orders enable row level security;

create policy "Users view own acquisition orders"
  on public.acquisition_orders
  for select
  to authenticated
  using (
    (select auth.uid()) = user_id
    or coalesce(((select auth.jwt()) -> 'app_metadata' ->> 'role'), '') = 'dealer_admin'
  );

create policy "Clients submit acquisition orders"
  on public.acquisition_orders
  for insert
  to anon, authenticated
  with check (
    user_id is null or (select auth.uid()) = user_id
  );
