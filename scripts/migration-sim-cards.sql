-- Migration : créer la table sim_cards
-- Exécute cette requête dans le SQL Editor du dashboard Supabase

CREATE TABLE IF NOT EXISTS sim_cards (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  operator text NOT NULL CHECK (operator IN ('Orange', 'SFR', 'Bouygues')),
  quantity integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Activer RLS (Row Level Security)
ALTER TABLE sim_cards ENABLE ROW LEVEL SECURITY;

-- Permettre l'accès complet avec la clé service_role (via les server functions)
CREATE POLICY "Service role full access" ON sim_cards
  FOR ALL USING (true) WITH CHECK (true);