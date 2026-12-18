import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { c as cn } from "./router-tdLLcAk3.mjs";
const styles = {
  SEWAN: "bg-[color:var(--brand-blue)]/10 text-[color:var(--brand-blue)] border-[color:var(--brand-blue)]/20",
  Classique: "bg-[color:var(--brand-green)]/10 text-[color:var(--brand-green)] border-[color:var(--brand-green)]/20",
  Reconditionné: "bg-muted text-foreground border-border"
};
function CategoryBadge({ category }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium",
        styles[category]
      ),
      children: category
    }
  );
}
export {
  CategoryBadge as C
};
