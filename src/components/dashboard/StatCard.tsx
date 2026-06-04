import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  icon: Icon,
  accent = "blue",
  hint,
}: {
  label: string;
  value: number | string;
  icon: LucideIcon;
  accent?: "blue" | "green" | "amber" | "muted";
  hint?: string;
}) {
  const accentClasses: Record<string, string> = {
    blue: "text-[color:var(--brand-blue)] bg-[color:var(--brand-blue)]/10",
    green: "text-[color:var(--brand-green)] bg-[color:var(--brand-green)]/10",
    amber: "text-warning bg-warning/10",
    muted: "text-muted-foreground bg-muted",
  };

  return (
    <div className="rounded-xl border border-border bg-card p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground truncate">
            {label}
          </p>
          <p className="mt-1 text-2xl font-semibold text-foreground tabular-nums">
            {value}
          </p>
          {hint && <p className="mt-0.5 text-xs text-muted-foreground">{hint}</p>}
        </div>
        <span className={cn("flex h-10 w-10 items-center justify-center rounded-lg", accentClasses[accent])}>
          <Icon className="h-5 w-5" />
        </span>
      </div>
    </div>
  );
}
