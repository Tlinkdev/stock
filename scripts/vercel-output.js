// Restructures Nitro build output from dist/ to .vercel/output/ (Vercel Build Output API v3).
// Nitro with Vercel preset generates the correct format flat inside dist/, but Vercel
// reads .vercel/output/ at the project root.

import { existsSync, mkdirSync, cpSync, rmSync, readFileSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const vercelOutput = join(root, ".vercel", "output");
const dist = join(root, "dist");

if (!existsSync(dist)) {
  console.error("dist/ not found — skipping Vercel output restructure");
  process.exit(0);
}

// Remove any existing .vercel/output
if (existsSync(vercelOutput)) {
  rmSync(vercelOutput, { recursive: true });
}

// Create directory structure
mkdirSync(join(vercelOutput, "static"), { recursive: true });
mkdirSync(join(vercelOutput, "functions", "__server.func"), { recursive: true });

// Copy config.json
if (existsSync(join(dist, "config.json"))) {
  cpSync(join(dist, "config.json"), join(vercelOutput, "config.json"));
}

// Copy static assets (dist/client/ → .vercel/output/static/)
if (existsSync(join(dist, "client"))) {
  cpSync(join(dist, "client"), join(vercelOutput, "static"), { recursive: true });
}

// Copy server function (dist/server/ → .vercel/output/functions/__server.func/)
if (existsSync(join(dist, "server"))) {
  cpSync(join(dist, "server"), join(vercelOutput, "functions", "__server.func"), { recursive: true });
}

console.log("Vercel Build Output API structure created at .vercel/output/");