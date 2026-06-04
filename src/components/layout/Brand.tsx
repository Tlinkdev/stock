import { Link } from "@tanstack/react-router";

export function Brand() {
  return (
    <Link to="/" className="flex items-center gap-2.5 group">
      <span className="relative flex h-9 w-9 items-center justify-center rounded-lg brand-gradient text-white font-bold text-sm shadow-sm">
        T
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-[15px] font-semibold tracking-tight">
          <span style={{ color: "var(--brand-blue)" }}>T-Link</span>{" "}
          <span style={{ color: "var(--brand-green)" }}>Stock</span>
        </span>
        <span className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          Network Operateur
        </span>
      </span>
    </Link>
  );
}
