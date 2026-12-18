-- ────────────────────────────────────
-- Add emergency_packs tables (Stock Manager)
-- ────────────────────────────────────

-- Main emergency packs table
create table if not exists public.emergency_packs (
  id                uuid        primary key default gen_random_uuid(),
  salesperson_email text        not null,
  salesperson_name  text        not null,
  total_packs       integer     not null default 1,
  notes             text,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

-- Items within each pack
create table if not exists public.emergency_pack_items (
  id                    uuid        primary key default gen_random_uuid(),
  pack_id               uuid        not null references public.emergency_packs(id) on delete cascade,
  product_type          text        not null,
  product_serial_number text        not null,
  product_name          text,
  quantity              integer     not null default 1,
  created_at            timestamptz not null default now()
);

-- Distribution tracking
create table if not exists public.emergency_pack_distributions (
  id                    uuid        primary key default gen_random_uuid(),
  pack_id               uuid        not null references public.emergency_packs(id) on delete cascade,
  pack_item_id          uuid        references public.emergency_pack_items(id),
  product_name          text,
  product_type          text        not null,
  product_serial_number text        not null,
  quantity              integer     not null default 1,
  distributed_at        timestamptz not null default now()
);

-- Indexes
create index if not exists idx_emergency_packs_salesperson on public.emergency_packs (salesperson_email);
create index if not exists idx_emergency_pack_items_pack   on public.emergency_pack_items (pack_id);
create index if not exists idx_emergency_pack_dist_pack    on public.emergency_pack_distributions (pack_id);

-- Triggers for updated_at
drop trigger if exists trg_emergency_packs_set_updated_at on public.emergency_packs;
create trigger trg_emergency_packs_set_updated_at
  before update on public.emergency_packs
  for each row execute function public.set_updated_at();

-- RLS
alter table public.emergency_packs enable row level security;
alter table public.emergency_pack_items enable row level security;
alter table public.emergency_pack_distributions enable row level security;

create policy "Service role full access"
  on public.emergency_packs for all
  using (true)
  with check (true);

create policy "Service role full access"
  on public.emergency_pack_items for all
  using (true)
  with check (true);

create policy "Service role full access"
  on public.emergency_pack_distributions for all
  using (true)
  with check (true);