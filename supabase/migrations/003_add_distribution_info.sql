-- ────────────────────────────────────
-- Add distribution_info column to products
-- ────────────────────────────────────
-- Stores info about which commercial distributed the product
-- and when, for display in the "Envoyé" filter.

alter table public.products
  add column if not exists distribution_info jsonb;

-- distribution_info shape:
-- {
--   "commercialName":  "Jean Dupont",
--   "commercialEmail": "jean@example.com",
--   "distributedAt":   "2026-06-12T14:30:00Z",
--   "packId":          "uuid-of-pack"
-- }