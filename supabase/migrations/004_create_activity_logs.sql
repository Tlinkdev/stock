create table if not exists public.activity_logs (
  id          uuid        primary key default gen_random_uuid(),
  user_email  text        not null,
  action_type text        not null,   -- e.g. "product.create", "pack.create", "auth.login"
  entity_type text        not null,   -- "product", "pack", "auth"
  entity_id   text,                   -- UUID of affected entity (nullable for auth)
  entity_name text,                   -- Human-readable name for display
  details     jsonb,                  -- Extra context payload
  created_at  timestamptz not null default now()
);

-- Index for chronological listing
create index if not exists idx_activity_logs_created_at on public.activity_logs (created_at desc);

-- Index for filtering by user
create index if not exists idx_activity_logs_user on public.activity_logs (user_email);

-- RLS
alter table public.activity_logs enable row level security;
create policy "Service role full access" on public.activity_logs for all using (true) with check (true);