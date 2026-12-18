import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { u as useProducts, r as refreshProducts } from "./productStore-BOFbqgqQ.mjs";
import { c as createSsrRpc } from "./createSsrRpc-BS_kOgc4.mjs";
import { c as createServerFn } from "./server-DtqMRH5k.mjs";
import { P as PageLoading, c as cn } from "./router-CHncDDIO.mjs";
import { B as Button } from "./button-BsAPMCLa.mjs";
import { c as cva } from "../_libs/class-variance-authority.mjs";
import { I as Input } from "./input-CRqMiTeg.mjs";
import { L as Label } from "./label-DauE6Z-i.mjs";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-CejXIN5w.mjs";
import { R as Root, P as Portal, C as Content, a as Close, T as Title, O as Overlay, D as Description } from "../_libs/radix-ui__react-dialog.mjs";
import { T as Textarea } from "./textarea-yYLVTDJz.mjs";
import { A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-C5ESWS-t.mjs";
import "../_libs/seroval.mjs";
import { t as PackageOpen, u as ChevronDown, e as ChevronRight, G as Gift, v as Pencil, i as Trash2, k as UserPlus, L as LoaderCircle, h as Plus, X } from "../_libs/lucide-react.mjs";
import { o as objectType, c as arrayType, n as numberType, s as stringType } from "../_libs/zod.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "node:stream";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/clsx.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
import "../_libs/radix-ui__react-dropdown-menu.mjs";
import "../_libs/radix-ui__primitive.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/radix-ui__react-context.mjs";
import "../_libs/@radix-ui/react-use-controllable-state+[...].mjs";
import "../_libs/@radix-ui/react-use-layout-effect+[...].mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/radix-ui__react-menu.mjs";
import "../_libs/radix-ui__react-collection.mjs";
import "../_libs/radix-ui__react-direction.mjs";
import "../_libs/@radix-ui/react-dismissable-layer+[...].mjs";
import "../_libs/@radix-ui/react-use-callback-ref+[...].mjs";
import "../_libs/@radix-ui/react-use-escape-keydown+[...].mjs";
import "../_libs/radix-ui__react-focus-guards.mjs";
import "../_libs/radix-ui__react-focus-scope.mjs";
import "../_libs/radix-ui__react-popper.mjs";
import "../_libs/floating-ui__react-dom.mjs";
import "../_libs/floating-ui__dom.mjs";
import "../_libs/floating-ui__core.mjs";
import "../_libs/floating-ui__utils.mjs";
import "../_libs/radix-ui__react-arrow.mjs";
import "../_libs/radix-ui__react-use-size.mjs";
import "../_libs/radix-ui__react-portal.mjs";
import "../_libs/radix-ui__react-presence.mjs";
import "../_libs/radix-ui__react-roving-focus.mjs";
import "../_libs/radix-ui__react-id.mjs";
import "../_libs/aria-hidden.mjs";
import "../_libs/react-remove-scroll.mjs";
import "../_libs/react-remove-scroll-bar.mjs";
import "../_libs/react-style-singleton.mjs";
import "../_libs/get-nonce.mjs";
import "../_libs/use-sidecar.mjs";
import "../_libs/use-callback-ref.mjs";
import "../_libs/radix-ui__react-label.mjs";
import "../_libs/radix-ui__react-select.mjs";
import "../_libs/radix-ui__number.mjs";
import "../_libs/radix-ui__react-use-previous.mjs";
import "../_libs/@radix-ui/react-visually-hidden+[...].mjs";
import "../_libs/radix-ui__react-alert-dialog.mjs";
const packInputSchema = objectType({
  salespersonEmail: stringType().email("Email invalide"),
  salespersonName: stringType().min(1, "Nom obligatoire"),
  totalPacks: numberType().int().min(1, "Au moins 1 pack"),
  notes: stringType().optional(),
  items: arrayType(objectType({
    productType: stringType().min(1, "Type de produit obligatoire"),
    productSerialNumber: stringType().min(1, "Numéro de série obligatoire"),
    productName: stringType().optional(),
    quantity: numberType().int().min(1, "Au moins 1")
  })).min(0)
});
const distributeSchema = objectType({
  packId: stringType().min(1),
  packItemId: stringType().min(1),
  quantity: numberType().int().min(1, "Quantité doit être >= 1")
});
const packIdSchema = objectType({
  id: stringType().min(1)
});
const updatePackSchema = objectType({
  id: stringType().min(1),
  salespersonEmail: stringType().email("Email invalide"),
  salespersonName: stringType().min(1, "Nom obligatoire"),
  totalPacks: numberType().int().min(1, "Au moins 1 pack"),
  notes: stringType().optional()
});
const listEmergencyPacks = createServerFn({
  method: "GET"
}).handler(createSsrRpc("464771766c7b9d1710d9ae8268959d21b62f98c28402a71b891fbcc1c1992ffb"));
createServerFn({
  method: "GET"
}).inputValidator(packIdSchema).handler(createSsrRpc("20805ede25496961ef80627753dd1a0c8044b9dced70581b1023dcfa5a0c057d"));
const createEmergencyPack = createServerFn({
  method: "POST"
}).inputValidator(packInputSchema).handler(createSsrRpc("7ebd35a18df43275fc7dbbe1e160f597425ed3fefb9300ef3e3791f78f6af1e7"));
const updateEmergencyPack = createServerFn({
  method: "POST"
}).inputValidator(updatePackSchema).handler(createSsrRpc("f3141e9e61bb8c98f7728f499885dcb7ff65f306223cc21d8ff2b9b8c6439243"));
const addItemSchema = objectType({
  packId: stringType().min(1),
  productType: stringType().min(1, "Type de produit obligatoire"),
  productSerialNumber: stringType().min(1, "Numéro de série obligatoire"),
  productName: stringType().optional()
});
const addItemToPack = createServerFn({
  method: "POST"
}).inputValidator(addItemSchema).handler(createSsrRpc("d10e1219f3921152553acec908b9e5fdd6798e007bf8284e393ccde96a9b6b6c"));
const deleteEmergencyPack = createServerFn({
  method: "POST"
}).inputValidator(packIdSchema).handler(createSsrRpc("96af753e2fb010e496e7845cb2a75e2db0906840f958dbfce86b4d4c2ed56d0b"));
const distributeProduct = createServerFn({
  method: "POST"
}).inputValidator(distributeSchema).handler(createSsrRpc("478b1f3e3aafacebcf9d84fe923b52764808dc312581abe008488035a3ee82cb"));
let emergencyPacks = [];
let emergencyPacksLoaded = false;
const listeners = /* @__PURE__ */ new Set();
const loadingListeners = /* @__PURE__ */ new Set();
function emit() {
  listeners.forEach((l) => l());
}
function emitLoading() {
  loadingListeners.forEach((l) => l());
}
function subscribe(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}
function getSnapshot() {
  return emergencyPacks;
}
function subscribeLoading(cb) {
  loadingListeners.add(cb);
  return () => loadingListeners.delete(cb);
}
function getLoadingSnapshot() {
  return emergencyPacksLoaded;
}
if (typeof window !== "undefined") {
  listEmergencyPacks().then((data) => {
    emergencyPacks = data;
    emergencyPacksLoaded = true;
    emit();
    emitLoading();
  }).catch((err) => {
    console.error("Erreur chargement packs de secours:", err);
    emergencyPacksLoaded = true;
    emitLoading();
  });
}
function useEmergencyPacks() {
  return reactExports.useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
function useEmergencyPacksLoaded() {
  return reactExports.useSyncExternalStore(subscribeLoading, getLoadingSnapshot, getLoadingSnapshot);
}
async function addEmergencyPack(input) {
  const pack = await createEmergencyPack({ data: input });
  emergencyPacks = [pack, ...emergencyPacks];
  emit();
  try {
    const { logAction } = await import("./activityLogStore-DqtXvT1J.mjs");
    logAction("pack.create", "pack", pack.id, pack.salespersonName);
  } catch {
  }
  return pack;
}
async function editEmergencyPack(id, input) {
  const result = await updateEmergencyPack({ data: { id, ...input } });
  if (!result) return null;
  const idx = emergencyPacks.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  const updated = result;
  emergencyPacks = [
    ...emergencyPacks.slice(0, idx),
    updated,
    ...emergencyPacks.slice(idx + 1)
  ];
  emit();
  try {
    const { logAction } = await import("./activityLogStore-DqtXvT1J.mjs");
    logAction("pack.update", "pack", id, input.salespersonName);
  } catch {
  }
  return updated;
}
async function removeEmergencyPack(id) {
  const deleted = emergencyPacks.find((p) => p.id === id);
  await deleteEmergencyPack({ data: { id } });
  const next = emergencyPacks.filter((p) => p.id !== id);
  if (next.length === emergencyPacks.length) return false;
  emergencyPacks = next;
  emit();
  try {
    const { logAction } = await import("./activityLogStore-DqtXvT1J.mjs");
    logAction("pack.delete", "pack", id, deleted?.salespersonName);
  } catch {
  }
  return true;
}
async function distributeProductFromPack(packId, packItemId, quantity) {
  const pack = emergencyPacks.find((p) => p.id === packId);
  const item = pack?.items.find((it) => it.id === packItemId);
  await distributeProduct({ data: { packId, packItemId, quantity } });
  try {
    const { logAction } = await import("./activityLogStore-DqtXvT1J.mjs");
    logAction("pack.distribute", "pack", packId, pack?.salespersonName, {
      productSerialNumber: item?.productSerialNumber ?? "",
      productType: item?.productType ?? "",
      quantity
    });
  } catch {
  }
  await refreshProducts();
  const packIdx = emergencyPacks.findIndex((p) => p.id === packId);
  if (packIdx !== -1) {
    const pack2 = emergencyPacks[packIdx];
    const updatedItems = pack2.items.map((item2) => {
      if (item2.id === packItemId) {
        return { ...item2, quantity: item2.quantity - quantity };
      }
      return item2;
    });
    emergencyPacks = [
      ...emergencyPacks.slice(0, packIdx),
      { ...pack2, items: updatedItems },
      ...emergencyPacks.slice(packIdx + 1)
    ];
    emit();
  }
  return true;
}
async function addItemToExistingPack(packId, productType, productSerialNumber, productName) {
  const item = await addItemToPack({
    data: { packId, productType, productSerialNumber, productName }
  });
  const packIdx = emergencyPacks.findIndex((p) => p.id === packId);
  if (packIdx !== -1) {
    const pack = emergencyPacks[packIdx];
    emergencyPacks = [
      ...emergencyPacks.slice(0, packIdx),
      { ...pack, items: [...pack.items, item] },
      ...emergencyPacks.slice(packIdx + 1)
    ];
    emit();
  }
  try {
    const { logAction } = await import("./activityLogStore-DqtXvT1J.mjs");
    logAction("pack.add_item", "pack", packId, productName || productType, {
      productType,
      productSerialNumber
    });
  } catch {
  }
  return true;
}
const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80",
        secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive: "border-transparent bg-destructive text-destructive-foreground shadow hover:bg-destructive/80",
        outline: "text-foreground"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function Badge({ className, variant, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn(badgeVariants({ variant }), className), ...props });
}
const Dialog = Root;
const DialogPortal = Portal;
const DialogOverlay = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Overlay,
  {
    ref,
    className: cn(
      "fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className
    ),
    ...props
  }
));
DialogOverlay.displayName = Overlay.displayName;
const DialogContent = reactExports.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogPortal, { children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx(DialogOverlay, {}),
  /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Content,
    {
      ref,
      className: cn(
        "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg",
        className
      ),
      ...props,
      children: [
        children,
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Close, { className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Close" })
        ] })
      ]
    }
  )
] }));
DialogContent.displayName = Content.displayName;
const DialogHeader = ({ className, ...props }) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("flex flex-col space-y-1.5 text-center sm:text-left", className), ...props });
DialogHeader.displayName = "DialogHeader";
const DialogFooter = ({ className, ...props }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  "div",
  {
    className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
    ...props
  }
);
DialogFooter.displayName = "DialogFooter";
const DialogTitle = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Title,
  {
    ref,
    className: cn("text-lg font-semibold leading-none tracking-tight", className),
    ...props
  }
));
DialogTitle.displayName = Title.displayName;
const DialogDescription = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Description,
  {
    ref,
    className: cn("text-sm text-muted-foreground", className),
    ...props
  }
));
DialogDescription.displayName = Description.displayName;
const PRODUCT_TYPES = [
  "Poste fixe",
  "DECT",
  "Mikrotik 4G",
  "Routeur fibre",
  "Switch",
  "SIM/4G",
  "Cordon",
  "Accessoire",
  "Autre"
];
function EmergencyPackForm({ open, onClose, pack }) {
  const products = useProducts();
  const [email, setEmail] = reactExports.useState(pack?.salespersonEmail ?? "");
  const [name, setName] = reactExports.useState(pack?.salespersonName ?? "");
  const [totalPacks, setTotalPacks] = reactExports.useState(String(pack?.totalPacks ?? 1));
  const [notes, setNotes] = reactExports.useState(pack?.notes ?? "");
  const [items, setItems] = reactExports.useState(() => {
    if (pack) {
      return pack.items.map((it) => ({
        key: it.id,
        productType: it.productType,
        productSerialNumber: it.productSerialNumber,
        productName: it.productName ?? "",
        quantity: it.quantity
      }));
    }
    return [
      {
        key: "new-1",
        productType: "",
        productSerialNumber: "",
        productName: "",
        quantity: 1
      }
    ];
  });
  const [submitting, setSubmitting] = reactExports.useState(false);
  function addItem() {
    setItems((prev) => [
      ...prev,
      {
        key: `new-${Date.now()}`,
        productType: "",
        productSerialNumber: "",
        productName: "",
        quantity: 1
      }
    ]);
  }
  function removeItem(key) {
    setItems((prev) => prev.filter((it) => it.key !== key));
  }
  function updateItem(key, field, value) {
    setItems(
      (prev) => prev.map((it) => it.key === key ? { ...it, [field]: value } : it)
    );
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (!email) {
      toast.error("L'email du commercial est obligatoire");
      return;
    }
    if (!name) {
      toast.error("Le nom du commercial est obligatoire");
      return;
    }
    const validItems = items.filter(
      (it) => it.productType && it.productSerialNumber && it.quantity > 0
    );
    if (validItems.length === 0) {
      toast.error("Ajoutez au moins un article valide");
      return;
    }
    setSubmitting(true);
    try {
      if (pack) {
        await editEmergencyPack(pack.id, {
          salespersonEmail: email,
          salespersonName: name,
          totalPacks: Number(totalPacks),
          notes: notes || void 0
        });
        toast.success("Pack mis à jour");
      } else {
        await addEmergencyPack({
          salespersonEmail: email,
          salespersonName: name,
          totalPacks: Number(totalPacks),
          notes: notes || void 0,
          items: validItems.map((it) => ({
            productType: it.productType,
            productSerialNumber: it.productSerialNumber,
            productName: it.productName || void 0,
            quantity: it.quantity
          }))
        });
        toast.success("Pack de secours créé");
      }
      onClose();
    } catch (err) {
      toast.error(pack ? "Erreur lors de la mise à jour" : "Erreur lors de la création");
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (o) => !o && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-lg max-h-[90vh] overflow-y-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: pack ? "Modifier le pack" : "Nouveau pack de secours" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-sm", children: [
            "Email commercial ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "email",
              value: email,
              onChange: (e) => setEmail(e.target.value),
              placeholder: "commercial@exemple.com"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-sm", children: [
            "Nom commercial ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: name,
              onChange: (e) => setName(e.target.value),
              placeholder: "Jean Dupont"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 sm:grid-cols-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm", children: "Nombre de packs" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            type: "number",
            min: 1,
            value: totalPacks,
            onChange: (e) => setTotalPacks(e.target.value)
          }
        )
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm", children: "Notes" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            value: notes,
            onChange: (e) => setNotes(e.target.value),
            placeholder: "Notes optionnelles...",
            rows: 2
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-sm font-semibold", children: [
            "Articles du pack ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: !pack && /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "button", variant: "outline", size: "sm", onClick: addItem, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5 mr-1" }),
            "Ajouter"
          ] }) })
        ] }),
        pack ? (
          // Read-only items display when editing
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: pack.items.map((it) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-lg border border-border bg-muted/30 p-3 text-sm",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: it.productName || it.productType }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground mt-0.5", children: [
                  it.productType,
                  " — S/N: ",
                  it.productSerialNumber,
                  " — Qty: ",
                  it.quantity
                ] })
              ]
            },
            it.id
          )) })
        ) : items.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-lg border border-border bg-muted/20 p-3 space-y-2",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-medium text-muted-foreground", children: [
                  "Article #",
                  idx + 1
                ] }),
                items.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => removeItem(item.key),
                    className: "text-destructive hover:text-destructive/80",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-2 sm:grid-cols-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Type" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Select,
                    {
                      value: item.productType,
                      onValueChange: (v) => updateItem(item.key, "productType", v),
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "h-8 text-xs", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Type" }) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: PRODUCT_TYPES.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: t, className: "text-xs", children: t }, t)) })
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "S/N" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      className: "h-8 text-xs",
                      value: item.productSerialNumber,
                      onChange: (e) => updateItem(item.key, "productSerialNumber", e.target.value),
                      placeholder: "Numéro de série",
                      list: "serial-numbers"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("datalist", { id: "serial-numbers", children: products.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: p.serialNumber }, p.id)) })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-2 sm:grid-cols-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Nom produit" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      className: "h-8 text-xs",
                      value: item.productName,
                      onChange: (e) => updateItem(item.key, "productName", e.target.value),
                      placeholder: "Nom (optionnel)"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs", children: "Quantité" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      className: "h-8 text-xs",
                      type: "number",
                      min: 1,
                      value: item.quantity,
                      onChange: (e) => updateItem(item.key, "quantity", Number(e.target.value))
                    }
                  )
                ] })
              ] })
            ]
          },
          item.key
        ))
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "outline", onClick: onClose, children: "Annuler" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "submit", disabled: submitting, children: [
          submitting && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin mr-1" }),
          pack ? "Enregistrer" : "Créer le pack"
        ] })
      ] })
    ] })
  ] }) });
}
function DistributeDialog({ open, onClose, packId, items }) {
  const availableItems = items.filter((it) => it.quantity > 0);
  const [selectedItemId, setSelectedItemId] = reactExports.useState("");
  const [quantity, setQuantity] = reactExports.useState("1");
  const [submitting, setSubmitting] = reactExports.useState(false);
  const selectedItem = items.find((it) => it.id === selectedItemId);
  async function handleSubmit(e) {
    e.preventDefault();
    if (!selectedItemId) {
      toast.error("Sélectionnez un article à distribuer");
      return;
    }
    const qty = Number(quantity);
    if (!qty || qty <= 0) {
      toast.error("Quantité invalide");
      return;
    }
    if (selectedItem && qty > selectedItem.quantity) {
      toast.error(
        `Quantité insuffisante. Disponible: ${selectedItem.quantity}`
      );
      return;
    }
    setSubmitting(true);
    try {
      await distributeProductFromPack(packId, selectedItemId, qty);
      toast.success(`${qty} produit${qty > 1 ? "s" : ""} distribué${qty > 1 ? "s" : ""}`);
      onClose();
    } catch (err) {
      toast.error("Erreur lors de la distribution");
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (o) => !o && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-md", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Distribuer un produit" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-sm", children: [
          "Article ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: selectedItemId, onValueChange: setSelectedItemId, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Sélectionner un article" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: availableItems.map((it) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: it.id, children: [
            it.productName || it.productType,
            " — ",
            it.productSerialNumber,
            " (x",
            it.quantity,
            ")"
          ] }, it.id)) })
        ] }),
        availableItems.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive mt-1", children: "Aucun article disponible (tous ont été distribués)." })
      ] }),
      selectedItem && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-muted/30 p-3 text-sm space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Type:" }),
          " ",
          selectedItem.productType
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "S/N:" }),
          " ",
          selectedItem.productSerialNumber
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Disponible:" }),
          " ",
          selectedItem.quantity
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-sm", children: [
          "Quantité à distribuer ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            type: "number",
            min: 1,
            max: selectedItem?.quantity ?? 1,
            value: quantity,
            onChange: (e) => setQuantity(e.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "outline", onClick: onClose, children: "Annuler" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "submit",
            disabled: submitting || availableItems.length === 0,
            children: [
              submitting && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin mr-1" }),
              "Distribuer"
            ]
          }
        )
      ] })
    ] })
  ] }) });
}
function DeleteConfirmDialog({ open, onClose, packId, salespersonName }) {
  const [submitting, setSubmitting] = reactExports.useState(false);
  async function handleDelete() {
    setSubmitting(true);
    try {
      await removeEmergencyPack(packId);
      toast.success(`Pack de ${salespersonName} supprimé`);
      onClose();
    } catch (err) {
      toast.error("Erreur lors de la suppression");
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialog, { open, onOpenChange: (o) => !o && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Supprimer le pack" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogDescription, { children: [
        "Êtes-vous sûr de vouloir supprimer le pack de ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: salespersonName }),
        " ? Cette action est irréversible et supprimera également tous les articles associés."
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { disabled: submitting, children: "Annuler" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        AlertDialogAction,
        {
          disabled: submitting,
          onClick: (e) => {
            e.preventDefault();
            handleDelete();
          },
          className: "bg-destructive hover:bg-destructive/90",
          children: [
            submitting && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin mr-1" }),
            "Supprimer"
          ]
        }
      )
    ] })
  ] }) });
}
function EmergencyPacksPage() {
  const packsLoaded = useEmergencyPacksLoaded();
  const packs = useEmergencyPacks();
  const [formOpen, setFormOpen] = reactExports.useState(false);
  const [editingPack, setEditingPack] = reactExports.useState(void 0);
  const [assignOpen, setAssignOpen] = reactExports.useState(false);
  const [assignEmail, setAssignEmail] = reactExports.useState("");
  const [assignName, setAssignName] = reactExports.useState("");
  const [assigning, setAssigning] = reactExports.useState(false);
  const [addingToPack, setAddingToPack] = reactExports.useState(void 0);
  const [addType, setAddType] = reactExports.useState("");
  const [addSerial, setAddSerial] = reactExports.useState("");
  const [addName, setAddName] = reactExports.useState("");
  const [adding, setAdding] = reactExports.useState(false);
  const [distributePack, setDistributePack] = reactExports.useState(void 0);
  const [deletingPack, setDeletingPack] = reactExports.useState(void 0);
  const [expandedId, setExpandedId] = reactExports.useState(null);
  if (!packsLoaded) return /* @__PURE__ */ jsxRuntimeExports.jsx(PageLoading, {});
  const totalPacks = packs.reduce((sum, p) => sum + p.totalPacks, 0);
  const totalSalespeople = packs.length;
  const totalDistributableItems = packs.reduce((sum, p) => sum + p.items.filter((it) => it.quantity > 0).length, 0);
  function openAssign() {
    setAssignEmail("");
    setAssignName("");
    setAssignOpen(true);
  }
  async function createStandardPack() {
    if (assigning) return;
    setAssigning(true);
    try {
      await addEmergencyPack({
        salespersonEmail: assignEmail,
        salespersonName: assignName,
        totalPacks: 1,
        items: []
      });
      toast.success("Pack attribué à " + assignName);
      setAssignOpen(false);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Erreur inconnue";
      toast.error(`Erreur : ${message}`);
      console.error(err);
    } finally {
      setAssigning(false);
    }
  }
  function openAddItem(pack) {
    setAddType("");
    setAddSerial("");
    setAddName("");
    setAddingToPack(pack);
  }
  async function handleAddItem(e) {
    e.preventDefault();
    if (!addingToPack || adding) return;
    setAdding(true);
    try {
      await addItemToExistingPack(addingToPack.id, addType, addSerial, addName || void 0);
      toast.success(`${addType} ajouté au pack`);
      setAddingToPack(void 0);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Erreur inconnue";
      toast.error(`Erreur : ${message}`);
      console.error(err);
    } finally {
      setAdding(false);
    }
  }
  function openEdit(pack) {
    setEditingPack(pack);
    setFormOpen(true);
  }
  function handleFormClose() {
    setFormOpen(false);
    setEditingPack(void 0);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.18em] text-muted-foreground", children: "Stocks" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-1 text-2xl sm:text-3xl font-semibold tracking-tight", children: "Packs de Secours" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Gestion des packs de secours assignés aux commerciaux." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 sm:grid-cols-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border shadow-sm p-5 flex flex-col gap-1 bg-blue-50/50", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium uppercase tracking-wide text-muted-foreground", children: "Total packs" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl font-bold tabular-nums", children: totalPacks }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
          packs.length,
          " commercial",
          packs.length !== 1 ? "s" : ""
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border shadow-sm p-5 flex flex-col gap-1 bg-green-50/50", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium uppercase tracking-wide text-muted-foreground", children: "Commerciaux assignés" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl font-bold tabular-nums", children: totalSalespeople })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border shadow-sm p-5 flex flex-col gap-1 bg-amber-50/50", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium uppercase tracking-wide text-muted-foreground", children: "Articles disponibles" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl font-bold tabular-nums", children: totalDistributableItems })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-sm font-semibold text-foreground/80", children: [
        packs.length,
        " pack",
        packs.length !== 1 ? "s" : ""
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: openAssign, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(PackageOpen, { className: "h-4 w-4 mr-1" }),
        "Ajouter un pack"
      ] })
    ] }),
    packs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-border bg-card shadow-sm px-5 py-12 text-center text-sm text-muted-foreground", children: "Aucun pack de secours enregistré." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-border bg-card shadow-sm overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: packs.map((pack) => {
      const isExpanded = expandedId === pack.id;
      const itemCount = pack.items.length;
      const distributableItems = pack.items.filter((it) => it.quantity > 0);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3 px-5 py-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => setExpandedId(isExpanded ? null : pack.id), className: "flex items-center gap-2 text-left flex-1 min-w-0", children: [
            isExpanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4 shrink-0 text-muted-foreground" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4 shrink-0 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium truncate block", children: pack.salespersonName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground truncate block", children: pack.salespersonEmail })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "shrink-0", children: [
            pack.totalPacks,
            " pack",
            pack.totalPacks > 1 ? "s" : ""
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground shrink-0", children: [
            itemCount,
            " article",
            itemCount > 1 ? "s" : ""
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "ghost", size: "icon", className: "h-8 w-8", title: "Distribuer", onClick: () => setDistributePack(pack), disabled: distributableItems.length === 0, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Gift, { className: "h-4 w-4 text-emerald-600" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "ghost", size: "icon", className: "h-8 w-8", title: "Modifier", onClick: () => openEdit(pack), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "h-4 w-4" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "ghost", size: "icon", className: "h-8 w-8", title: "Supprimer", onClick: () => setDeletingPack(pack), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4 text-destructive" }) })
          ] })
        ] }),
        isExpanded && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border bg-muted/20 px-5 py-4 space-y-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: "Articles" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "outline", size: "sm", onClick: () => openAddItem(pack), children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(PackageOpen, { className: "h-3.5 w-3.5 mr-1" }),
              "Ajouter un article"
            ] })
          ] }),
          pack.items.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Aucun article." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: pack.items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between rounded-lg border border-border bg-card px-3 py-2 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(PackageOpen, { className: "h-3.5 w-3.5 shrink-0 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium truncate", children: item.productName || item.productType }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground shrink-0", children: item.productType }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground shrink-0 font-mono", children: [
                "S/N: ",
                item.productSerialNumber
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: item.quantity > 0 ? "secondary" : "outline", className: "shrink-0 ml-2", children: [
              "x",
              item.quantity
            ] })
          ] }, item.id)) })
        ] }) })
      ] }, pack.id);
    }) }) }),
    formOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(EmergencyPackForm, { open: formOpen, onClose: handleFormClose, pack: editingPack }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: assignOpen, onOpenChange: (o) => !o && setAssignOpen(false), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "h-5 w-5 text-secondary" }),
        "Attribuer le pack standard"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: (e) => {
        e.preventDefault();
        createStandardPack();
      }, className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Le pack sera créé vide. Vous pourrez ajouter des articles ensuite." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-sm", children: [
            "Email du commercial ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "email", value: assignEmail, onChange: (e) => setAssignEmail(e.target.value), placeholder: "commercial@exemple.com", required: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-sm", children: [
            "Nom du commercial ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: assignName, onChange: (e) => setAssignName(e.target.value), placeholder: "Jean Dupont", required: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "pt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "outline", onClick: () => setAssignOpen(false), children: "Annuler" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "submit", disabled: assigning, children: [
            assigning && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin mr-1" }),
            "Créer le pack"
          ] })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: !!addingToPack, onOpenChange: (o) => !o && setAddingToPack(void 0), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogTitle, { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(PackageOpen, { className: "h-5 w-5 text-secondary" }),
        "Ajouter un article",
        addingToPack && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-normal text-muted-foreground", children: [
          "— ",
          addingToPack.salespersonName
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleAddItem, className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-sm", children: [
            "Type ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: addType, onValueChange: setAddType, required: true, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Type de produit" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: ["SIM/4G", "DECT", "Poste fixe", "Switch", "Cordon", "Routeur fibre", "Mikrotik 4G", "Accessoire", "Autre"].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: t, children: t }, t)) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-sm", children: [
            "Numéro de série ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: addSerial, onChange: (e) => setAddSerial(e.target.value), placeholder: "S/N-XXXXX", required: true })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm", children: "Nom du produit" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { value: addName, onChange: (e) => setAddName(e.target.value), placeholder: "Nom (optionnel)" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "pt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "button", variant: "outline", onClick: () => setAddingToPack(void 0), children: "Annuler" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "submit", disabled: adding, children: [
            adding && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin mr-1" }),
            "Ajouter"
          ] })
        ] })
      ] })
    ] }) }),
    distributePack && /* @__PURE__ */ jsxRuntimeExports.jsx(DistributeDialog, { open: !!distributePack, onClose: () => setDistributePack(void 0), packId: distributePack.id, items: distributePack.items }),
    deletingPack && /* @__PURE__ */ jsxRuntimeExports.jsx(DeleteConfirmDialog, { open: !!deletingPack, onClose: () => setDeletingPack(void 0), packId: deletingPack.id, salespersonName: deletingPack.salespersonName })
  ] });
}
export {
  EmergencyPacksPage as component
};
