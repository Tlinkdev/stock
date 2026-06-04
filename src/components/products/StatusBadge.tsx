import type { Status } from "@/types/product";
import { cn } from "@/lib/utils";

const styles: Record<Status, string> = {
  Available: "bg-success/10 text-success border-success/20",
  "Low stock": "bg-warning/10 text-warning border-warning/30",
  "Out of stock": "bg-destructive/10 text-destructive border-destructive/20",
};

const labels: Record<Status, string> = {
  Available: "Disponible",
  "Low stock": "Stock faible",
  "Out of stock": "Rupture de stock",
};

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        styles[status]
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          status === "Available" && "bg-success",
          status === "Low stock" && "bg-warning",
          status === "Out of stock" && "bg-destructive"
        )}
      />
      {labels[status]}
    </span>
  );
}
