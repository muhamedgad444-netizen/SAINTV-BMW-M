-- SAINTV x BMW M Motorsport Production Schema (Supabase / PostgreSQL)
create extension if not exists "pgcrypto";

create table if not exists public.capsule_products (
  id text primary key,
  sku text unique not null,
  name text not null,
  category text not null,
  price_egp integer not null check (price_egp >= 0),
  compare_at_egp integer,
  price_usd integer not null check (price_usd >= 0),
  compare_at_usd integer,
  stock_left integer not null default 0 check (stock_left >= 0),
  is_limited_quattro boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.capsule_orders (
  id uuid primary key default gen_random_uuid(),
  order_number text unique not null,
  client_name text not null,
  client_phone text not null,
  client_email text not null,
  governorate text not null,
  street_address text not null,
  delivery_method text not null check (delivery_method in ('bosta-express', 'new-cairo-pickup', 'sheikh-zayed-pickup')),
  payment_method text not null check (payment_method in ('instapay', 'bosta-cod', 'valu-card')),
  items jsonb not null default '[]'::jsonb,
  subtotal_egp integer not null,
  shipping_egp integer not null,
  total_egp integer not null,
  total_usd integer not null,
  status text not null default 'Confirmed · Preparing Drop',
  created_at timestamptz not null default now()
);

create index if not exists idx_capsule_orders_number on public.capsule_orders (order_number);
create index if not exists idx_capsule_orders_created_at on public.capsule_orders (created_at desc);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  created_at timestamptz not null default now()
);

alter table public.capsule_products enable row level security;
alter table public.capsule_orders enable row level security;
alter table public.newsletter_subscribers enable row level security;

create policy "Public can read capsule products"
  on public.capsule_products
  for select
  to anon, authenticated
  using (true);

create policy "Customers can submit capsule orders"
  on public.capsule_orders
  for insert
  to anon, authenticated
  with check (total_egp >= 0 and total_usd >= 0);

create policy "Authenticated staff can view capsule orders"
  on public.capsule_orders
  for select
  to authenticated
  using (true);

create policy "Customers can subscribe to drop dispatches"
  on public.newsletter_subscribers
  for insert
  to anon, authenticated
  with check (length(email) > 3);
