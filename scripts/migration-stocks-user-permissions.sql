-- Migration : créer la table stocks_user_permissions
-- Exécute cette requête dans le SQL Editor du dashboard Supabase

CREATE TABLE IF NOT EXISTS stocks_user_permissions (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  email text NOT NULL UNIQUE,
  role text NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'user')),
  can_manage_products boolean DEFAULT false,
  can_manage_sim_cards boolean DEFAULT false,
  can_manage_categories boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Activer RLS (Row Level Security)
ALTER TABLE stocks_user_permissions ENABLE ROW LEVEL SECURITY;

-- Permettre l'accès complet avec la clé service_role (via les server functions)
CREATE POLICY "Service role full access" ON stocks_user_permissions
  FOR ALL USING (true) WITH CHECK (true);

-- Permettre la lecture pour tous les utilisateurs authentifiés
CREATE POLICY "Authenticated users can read" ON stocks_user_permissions
  FOR SELECT USING (auth.role() = 'authenticated');

-- Insérer l'admin principal
INSERT INTO stocks_user_permissions (email, role, can_manage_products, can_manage_sim_cards, can_manage_categories)
VALUES ('k.tazir@tlinkoperateur.com', 'admin', true, true, true)
ON CONFLICT (email) DO NOTHING;