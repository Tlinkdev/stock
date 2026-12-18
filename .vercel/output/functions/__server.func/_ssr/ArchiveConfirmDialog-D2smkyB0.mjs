import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-GjTy-5xl.mjs";
function DeleteConfirmDialog({
  open,
  onOpenChange,
  productName,
  onConfirm,
  loading
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialog, { open, onOpenChange, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Supprimer le produit ?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { children: productName ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        "Cela supprimera définitivement",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: productName }),
        " de votre stock. Cette action est irréversible."
      ] }) : "Cette action est irréversible." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { disabled: loading, children: "Annuler" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        AlertDialogAction,
        {
          onClick: onConfirm,
          disabled: loading,
          className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
          children: loading ? "Suppression…" : "Supprimer"
        }
      )
    ] })
  ] }) });
}
function ArchiveConfirmDialog({
  open,
  onOpenChange,
  productName,
  onConfirm,
  loading
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialog, { open, onOpenChange, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Envoyer le produit ?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { children: productName ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        "Cela marquera",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: productName }),
        " comme envoyé. Vous pourrez annuler l'envoi à tout moment."
      ] }) : "Ce produit sera marqué comme envoyé." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { disabled: loading, children: "Annuler" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        AlertDialogAction,
        {
          onClick: onConfirm,
          disabled: loading,
          children: loading ? "Envoi…" : "Envoyer"
        }
      )
    ] })
  ] }) });
}
export {
  ArchiveConfirmDialog as A,
  DeleteConfirmDialog as D
};
