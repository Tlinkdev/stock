-- ────────────────────────────────────
-- Add products table (Stock Manager)
-- ────────────────────────────────────
-- Ran on database "Taches" (aznnohyubhyyxezcdsdq) on 2026-06-04

create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create table if not exists public.products (
  id           uuid        primary key default gen_random_uuid(),
  name         text        not null,
  product_type text        not null,
  quantity     integer     not null default 0,
  serial_number text       not null default '',
  brand        text        not null default '',
  category     text        not null,
  status       text        not null default 'Available',
  description  text,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create index if not exists idx_products_category     on public.products (category);
create index if not exists idx_products_status       on public.products (status);
create index if not exists idx_products_product_type on public.products (product_type);

drop trigger if exists trg_products_set_updated_at on public.products;
create trigger trg_products_set_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

alter table public.products enable row level security;

create policy "Service role full access"
  on public.products for all
  using (true)
  with check (true);