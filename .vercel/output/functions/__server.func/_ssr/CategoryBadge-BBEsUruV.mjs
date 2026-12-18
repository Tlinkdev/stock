import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { c as cn } from "./router-CHncDDIO.mjs";
const styles = {
  SEWAN: "bg-[color:var(--brand-blue)]/10 text-[color:var(--brand-blue)] border-[color:var(--brand-blue)]/20",
  Classique: "bg-[color:var(--brand-green)]/10 text-[color:var(--brand-green)] border-[color:var(--brand-green)]/20",
  "SEWAN reconditionné": "bg-[color:var(--brand-blue)]/10 text-[color:var(--brand-blue)] border-[color:var(--brand-blue)]/30 border-dashed",
  "Classique reconditionné": "bg-[color:var(--brand-green)]/10 text-[color:var(--brand-green)] border-[color:var(--brand-green)]/30 border-dashed"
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
