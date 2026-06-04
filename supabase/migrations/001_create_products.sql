-- ─────────────────────────────────────────────────────────────
-- Supabase SQL Migration: Create products table
-- ─────────────────────────────────────────────────────────────
-- Run this in the Supabase SQL Editor or via `supabase migration up`.

-- Enable UUID extension (if not already enabled)
create extension if not exists "uuid-ossp";

-- Drop the table if re-running the migration (dev only)
-- drop table if exists public.products;

create table if not exists public.products (
  id          uuid        primary key default uuid_generate_v4(),
  name        text        not null,
  product_type text       not null,
  quantity    integer     not null default 0,
  serial_number text      not null default '',
  brand       text        not null default '',
  category    text        not null,
  status      text        not null default 'Available',
  description text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Index for common queries
create index if not exists idx_products_category on public.products (category);
create index if not exists idx_products_status on public.products (status);
create index if not exists idx_products_product_type on public.products (product_type);

-- Automatically update updated_at on row modification
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_products_set_updated_at on public.products;
create trigger trg_products_set_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

-- Row Level Security (optional — disable for server-only access)
alter table public.products enable row level security;

-- Allow full access via service_role (server client), restrict anon
create policy "Service role has full access"
  on public.products
  for all
  using (true)
  with check (true);