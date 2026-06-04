# T-Link Stock Manager — Implementation Plan

A modern, responsive inventory dashboard for T-Link Network Operateur. Frontend-only with mock data, structured so a backend can plug in later.

## Brand & design tokens
Add T-Link palette to `src/styles.css` as semantic tokens (oklch):
- `--primary` green `#00B050`, `--secondary` blue `#0070C0`
- `--background` `#F5F7FA`, `--card` `#FFFFFF`, `--foreground` `#4A4A4A`, `--border` `#E0E0E0`
- Status tokens: `--success` (green), `--warning` (orange), `--destructive` (red)
- Subtle blue→green gradient utility for navbar accent
- Rounded cards, soft shadows, Inter-style typography

## Routes (TanStack Start, file-based)
Top horizontal navbar in `__root.tsx` (logo left, links center/right, account icon right). No sidebar.

- `/` — Dashboard
- `/products` — Products table
- `/products/new` — Add Product
- `/products/$id` — Product details
- `/products/$id/edit` — Edit Product
- `/categories` — Stock Categories (SEWAN / Classique / Reconditionné)
- `/settings` — Settings (placeholder)

## Data layer
`src/types/product.ts`:
```ts
type ProductType = "Poste fixe" | "DECT" | "Mikrotik 4G" | "Routeur fibre" | "Switch";
type Category = "SEWAN" | "Classique" | "Reconditionné";
type Status = "Available" | "Low stock" | "Out of stock";
interface Product { id, name, productType, quantity, serialNumber, brand, category, status, description, createdAt, updatedAt }
```
- `src/data/mockProducts.ts` — ~15 sample products across all types/categories
- `src/store/productStore.ts` — Zustand store (in-memory CRUD) so backend swap is one file
- `src/utils/status.ts` — derive status from quantity (0 → Out, ≤3 → Low, else Available)

## Components
- `components/layout/TopNav.tsx` — logo, NavLinks, account icon, mobile hamburger sheet
- `components/layout/Brand.tsx` — T-Link wordmark with green/blue accent
- `components/dashboard/StatCard.tsx`, `CategoryChart.tsx`, `TypeChart.tsx` (Recharts), `LowStockList.tsx`, `RecentProducts.tsx`
- `components/products/ProductTable.tsx` (with search/filter/sort), `ProductForm.tsx` (shared add/edit, zod validation), `DeleteConfirmDialog.tsx`, `StatusBadge.tsx`, `CategoryBadge.tsx`
- `components/categories/CategorySection.tsx`

## Pages
1. **Dashboard** — 10 stat cards (totals, per-category, per-type), 2 charts (category distribution pie, type distribution bar), low-stock alerts, recent products.
2. **Products** — filterable/sortable table, search bar, "Add Product" CTA, row actions (View/Edit/Delete with confirm modal).
3. **Add/Edit Product** — shared `ProductForm` with zod validation (all fields required, quantity ≥ 0), sonner toast on save.
4. **Product details** — full info card with edit/delete actions.
5. **Stock Categories** — 3 sections, each with a card grid of its products.

## Validation & UX
- zod schema in `ProductForm`; inline error messages
- Sonner toasts for add/edit/delete
- Mobile: navbar collapses to sheet; tables become stacked cards on small screens
- Active nav link uses brand green underline

## Folder structure
```
src/
  components/{layout,dashboard,products,categories,ui}
  routes/
  data/
  store/
  types/
  utils/
```

## Out of scope (this iteration)
- Backend / auth / persistence (mock data resets on reload)
- Settings page is a stub
- Export / import / multi-user roles

Ready to build on approval.