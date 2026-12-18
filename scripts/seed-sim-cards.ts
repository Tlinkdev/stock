/**
 * Seed script — insère des exemples de cartes SIM dans Supabase.
 *
 * Prérequis : la table sim_cards doit exister.
 * Exécute d'abord scripts/migration-sim-cards.sql dans le SQL Editor Supabase.
 *
 * Usage :
 *   bun run scripts/seed-sim-cards.ts
 */

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  console.error("❌ VITE_SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY requis dans .env");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { persistSession: false },
});

const simCards = [
  { operator: "Orange", quantity: 10 },
  { operator: "Orange", quantity: 5 },
  { operator: "Orange", quantity: 8 },
  { operator: "SFR", quantity: 12 },
  { operator: "SFR", quantity: 3 },
  { operator: "SFR", quantity: 7 },
  { operator: "Bouygues", quantity: 15 },
  { operator: "Bouygues", quantity: 4 },
  { operator: "Bouygues", quantity: 6 },
  { operator: "Bouygues", quantity: 9 },
];

console.log(`🌱 Insertion de ${simCards.length} cartes SIM dans Supabase…\n`);

const { data, error } = await supabase.from("sim_cards").insert(simCards).select();

if (error) {
  console.error("❌ Erreur :", error.message);
  process.exit(1);
}

console.log(`✅ ${data.length} cartes SIM insérées :\n`);

for (const s of data) {
  console.log(`   • ${s.operator} — Qté ${s.quantity}`);
}

console.log(`\n🎉 Terminé !`);