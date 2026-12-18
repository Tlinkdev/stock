import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { b as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { P as PRODUCT_TYPES, C as CATEGORIES } from "./product-CzLKhpty.mjs";
import { b as updateProduct, f as addProduct } from "./productStore-BrxhzpLM.mjs";
import { B as Button, c as cn } from "./router-tdLLcAk3.mjs";
import { I as Input } from "./input-ATOratRA.mjs";
import { L as Label } from "./label-DdM9YPIv.mjs";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-UCC_TWXo.mjs";
import { o as objectType, s as stringType, e as enumType } from "../_libs/zod.mjs";
const Textarea = reactExports.forwardRef(
  ({ className, ...props }, ref) => {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "textarea",
      {
        className: cn(
          "flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className
        ),
        ref,
        ...props
      }
    );
  }
);
Textarea.displayName = "Textarea";
const schema = objectType({
  name: stringType().trim().min(1, "Le nom du produit est obligatoire").max(120),
  productType: enumType(PRODUCT_TYPES, { message: "Le type de produit est obligatoire" }),
  serialNumber: stringType().trim().min(1, "Le numéro de série est obligatoire").max(80),
  brand: stringType().trim().min(1, "La marque est obligatoire").max(80),
  category: enumType(CATEGORIES, { message: "La catégorie de stock est obligatoire" }),
  description: stringType().max(500).optional()
});
function ProductForm({ product }) {
  const navigate = useNavigate();
  const isEdit = !!product;
  const [name, setName] = reactExports.useState(product?.name ?? "");
  const [productType, setProductType] = reactExports.useState(product?.productType ?? "");
  const [serialNumber, setSerialNumber] = reactExports.useState(product?.serialNumber ?? "");
  const [brand, setBrand] = reactExports.useState(product?.brand ?? "");
  const [category, setCategory] = reactExports.useState(product?.category ?? "");
  const [description, setDescription] = reactExports.useState(product?.description ?? "");
  const [errors, setErrors] = reactExports.useState({});
  const [submitting, setSubmitting] = reactExports.useState(false);
  async function handleSubmit(e) {
    e.preventDefault();
    const parsed = schema.safeParse({
      name,
      productType,
      serialNumber,
      brand,
      category,
      description: description || void 0
    });
    if (!parsed.success) {
      const next = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      toast.error("Veuillez corriger les erreurs et réessayer");
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      const payload = { ...parsed.data, quantity: product?.quantity ?? 0 };
      if (isEdit && product) {
        await updateProduct(product.id, payload);
        toast.success("Produit mis à jour");
        navigate({ to: "/products/$id", params: { id: product.id } });
      } else {
        const created = await addProduct(payload);
        toast.success("Produit ajouté");
        navigate({ to: "/products/$id", params: { id: created.id } });
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Erreur inconnue";
      toast.error(`Erreur : ${msg}`);
      console.error("Erreur détaillée:", err);
    } finally {
      setSubmitting(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-5 sm:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Nom du produit", error: errors.name, required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: name, onChange: (e) => setName(e.target.value), placeholder: "ex. Yealink T31G" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Type de produit", error: errors.productType, required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: productType, onValueChange: setProductType, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Sélectionner un type" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: PRODUCT_TYPES.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: t, children: t }, t)) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Numéro de série", error: errors.serialNumber, required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          value: serialNumber,
          onChange: (e) => setSerialNumber(e.target.value),
          placeholder: "ex. YLT31G-001"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Marque", error: errors.brand, required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: brand, onChange: (e) => setBrand(e.target.value), placeholder: "ex. Yealink" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Catégorie de stock", error: errors.category, required: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: category, onValueChange: setCategory, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Sélectionner une catégorie" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c, children: c }, c)) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Description", error: errors.description, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Textarea,
      {
        value: description,
        onChange: (e) => setDescription(e.target.value),
        placeholder: "Notes optionnelles sur ce produit",
        rows: 4
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, variant: "outline", type: "button", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: isEdit && product ? "/products/$id" : "/products", params: isEdit && product ? { id: product.id } : void 0, children: "Annuler" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", disabled: submitting, className: "bg-primary text-primary-foreground hover:bg-primary/90", children: isEdit ? "Enregistrer les modifications" : "Enregistrer le produit" })
    ] })
  ] });
}
function Field({
  label,
  error,
  required,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-sm", children: [
      label,
      required && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive ml-0.5", children: "*" })
    ] }),
    children,
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive", children: error })
  ] });
}
export {
  ProductForm as P
};
