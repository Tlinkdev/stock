-- Migration: Create emergency packs tables
-- Run this in the Supabase SQL Editor

CREATE TABLE IF NOT EXISTS emergency_packs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  salesperson_email TEXT NOT NULL,
  salesperson_name TEXT NOT NULL,
  total_packs INTEGER NOT NULL DEFAULT 1,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS emergency_pack_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pack_id UUID NOT NULL REFERENCES emergency_packs(id) ON DELETE CASCADE,
  product_type TEXT NOT NULL,
  product_serial_number TEXT NOT NULL,
  product_name TEXT,
  quantity INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS emergency_pack_distributions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pack_id UUID NOT NULL REFERENCES emergency_packs(id) ON DELETE CASCADE,
  pack_item_id UUID REFERENCES emergency_pack_items(id) ON DELETE SET NULL,
  product_name TEXT,
  product_type TEXT NOT NULL,
  product_serial_number TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  distributed_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Index for faster lookups
CREATE INDEX IF NOT EXISTS idx_emergency_pack_items_pack_id ON emergency_pack_items(pack_id);
CREATE INDEX IF NOT EXISTS idx_emergency_pack_distributions_pack_id ON emergency_pack_distributions(pack_id);