/**
 * Seed script — insère des exemples de produits dans Supabase.
 *
 * Usage :
 *   bun run scripts/seed.ts
 *
 * Prérequis :
 *   Les variables VITE_SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY
 *   doivent être définies dans l'environnement (via .env à la racine).
 */

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  console.error(
    "❌ Missing environment variables. Ensure VITE_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set in .env",
  );
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { persistSession: false },
});

const products = [
  {
    name: "Yealink T31G",
    product_type: "Poste fixe",
    quantity: 25,
    serial_number: "YLT31G-001",
    brand: "Yealink",
    category: "Classique",
    description: "Poste téléphonique IP d'entrée de gamme, idéal pour les postes de travail standards.",
  },
  {
    name: "Yealink T54W",
    product_type: "Poste fixe",
    quantity: 10,
    serial_number: "YLT54W-042",
    brand: "Yealink",
    category: "SEWAN",
    description: "Poste IP tactile haut de gamme avec Wi-Fi intégré.",
  },
  {
    name: "Yealink W73H",
    product_type: "DECT",
    quantity: 0,
    serial_number: "DECT-W73H-108",
    brand: "Yealink",
    category: "Classique",
    description: "Combiné DECT robuste pour environnements exigeants.",
  },
  {
    name: "Mikrotik SXT LTE6",
    product_type: "Mikrotik 4G",
    quantity: 3,
    serial_number: "SXT-LTE6-022",
    brand: "Mikrotik",
    category: "SEWAN reconditionné",
    description: "Routeur 4G extérieur avec antenne intégrée — reconditionné.",
  },
  {
    name: "Mikrotik hAP ax³",
    product_type: "Routeur fibre",
    quantity: 8,
    serial_number: "hAP-AX3-015",
    brand: "Mikrotik",
    category: "SEWAN",
    description: "Routeur Wi-Fi 6 double bande pour fibre optique.",
  },
  {
    name: "Mikrotik CCR2004-1G-12S+2XS",
    product_type: "Switch",
    quantity: 2,
    serial_number: "CCR2004-001",
    brand: "Mikrotik",
    category: "SEWAN",
    description: "Switch cœur de réseau 12 ports SFP+ 10 Gbps.",
  },
  {
    name: "Yealink MP58",
    product_type: "Poste fixe",
    quantity: 15,
    serial_number: "MP58-034",
    brand: "Yealink",
    category: "Classique",
    description: "Poste IP Microsoft Teams natif avec écran couleur.",
  },
  {
    name: "Yealink W80B",
    product_type: "DECT",
    quantity: 5,
    serial_number: "DECT-W80B-007",
    brand: "Yealink",
    category: "Classique",
    description: "Borne DECT pour jusqu'à 8 combinés, couverture étendue.",
  },
  {
    name: "Mikrotik LtAP mini",
    product_type: "Mikrotik 4G",
    quantity: 0,
    serial_number: "LTAP-MINI-003",
    brand: "Mikrotik",
    category: "SEWAN reconditionné",
    description: "Routeur 4G compact pour véhicules — actuellement en rupture.",
  },
  {
    name: "Mikrotik RB5009UG+S+IN",
    product_type: "Routeur fibre",
    quantity: 7,
    serial_number: "RB5009-012",
    brand: "Mikrotik",
    category: "SEWAN",
    description: "Routeur Gigabit avec port SFP+ 10 Gbps pour liaison fibre.",
  },
  {
    name: "Mikrotik CSS610-8G-2S+IN",
    product_type: "Switch",
    quantity: 12,
    serial_number: "CSS610-088",
    brand: "Mikrotik",
    category: "Classique",
    description: "Switch manageable 8 ports Gigabit + 2 SFP+.",
  },
  {
    name: "Yealink CP965",
    product_type: "Poste fixe",
    quantity: 4,
    serial_number: "CP965-021",
    brand: "Yealink",
    category: "SEWAN",
    description: "Téléphone de conférence IP haut de gamme avec microphone à 360°.",
  },
];

console.log(`🌱 Insertion de ${products.length} produits dans Supabase…\n`);

const { data, error } = await supabase.from("products").insert(products).select();

if (error) {
  console.error("❌ Erreur lors de l'insertion :", error.message);
  process.exit(1);
}

console.log(`✅ ${data.length} produits insérés avec succès :\n`);

for (const p of data) {
  console.log(`   • ${p.name} (${p.serial_number}) — Qté ${p.quantity}`);
}

console.log(`\n🎉 Base de données initialisée !`);