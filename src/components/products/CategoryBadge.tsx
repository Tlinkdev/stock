import type { Category } from "@/types/product";
import { cn } from "@/lib/utils";

const styles: Record<Category, string> = {
  SEWAN: "bg-[color:var(--brand-blue)]/10 text-[color:var(--brand-blue)] border-[color:var(--brand-blue)]/20",
  Classique: "bg-[color:var(--brand-green)]/10 text-[color:var(--brand-green)] border-[color:var(--brand-green)]/20",
  Reconditionné: "bg-muted text-foreground border-border",
};

export function CategoryBadge({ category }: { category: Category }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium",
        styles[category]
      )}
    >
      {category}
    </span>
  );
}
