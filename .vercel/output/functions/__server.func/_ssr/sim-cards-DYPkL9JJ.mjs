import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { c as createSsrRpc } from "./createSsrRpc-BS_kOgc4.mjs";
import { c as createServerFn } from "./server-DtqMRH5k.mjs";
import { B as Button } from "./button-BsAPMCLa.mjs";
import { I as Input } from "./input-CRqMiTeg.mjs";
import { L as Label } from "./label-DauE6Z-i.mjs";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-CejXIN5w.mjs";
import { P as PageLoading } from "./router-CHncDDIO.mjs";
import "../_libs/seroval.mjs";
import { h as Plus, A as ArrowUpFromLine, i as Trash2 } from "../_libs/lucide-react.mjs";
import { o as objectType, n as numberType, e as enumType, s as stringType } from "../_libs/zod.mjs";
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
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/class-variance-authority.mjs";
import "../_libs/clsx.mjs";
import "../_libs/radix-ui__react-label.mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/radix-ui__react-select.mjs";
import "../_libs/radix-ui__number.mjs";
import "../_libs/radix-ui__primitive.mjs";
import "../_libs/radix-ui__react-collection.mjs";
import "../_libs/radix-ui__react-context.mjs";
import "../_libs/radix-ui__react-direction.mjs";
import "../_libs/@radix-ui/react-dismissable-layer+[...].mjs";
import "../_libs/@radix-ui/react-use-callback-ref+[...].mjs";
import "../_libs/@radix-ui/react-use-escape-keydown+[...].mjs";
import "../_libs/radix-ui__react-focus-guards.mjs";
import "../_libs/radix-ui__react-focus-scope.mjs";
import "../_libs/radix-ui__react-id.mjs";
import "../_libs/@radix-ui/react-use-layout-effect+[...].mjs";
import "../_libs/radix-ui__react-popper.mjs";
import "../_libs/floating-ui__react-dom.mjs";
import "../_libs/floating-ui__dom.mjs";
import "../_libs/floating-ui__core.mjs";
import "../_libs/floating-ui__utils.mjs";
import "../_libs/radix-ui__react-arrow.mjs";
import "../_libs/radix-ui__react-use-size.mjs";
import "../_libs/radix-ui__react-portal.mjs";
import "../_libs/@radix-ui/react-use-controllable-state+[...].mjs";
import "../_libs/radix-ui__react-use-previous.mjs";
import "../_libs/@radix-ui/react-visually-hidden+[...].mjs";
import "../_libs/aria-hidden.mjs";
import "../_libs/react-remove-scroll.mjs";
import "tslib";
import "../_libs/react-remove-scroll-bar.mjs";
import "../_libs/react-style-singleton.mjs";
import "../_libs/get-nonce.mjs";
import "../_libs/use-sidecar.mjs";
import "../_libs/use-callback-ref.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/tailwind-merge.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "../_libs/supabase__functions-js.mjs";
import "../_libs/radix-ui__react-dropdown-menu.mjs";
import "../_libs/radix-ui__react-menu.mjs";
import "../_libs/radix-ui__react-presence.mjs";
import "../_libs/radix-ui__react-roving-focus.mjs";
const OPERATORS$1 = ["Orange", "SFR", "Bouygues"];
const OPERATORS = ["Orange", "SFR", "Bouygues"];
const simCardInputSchema = objectType({
  operator: enumType(OPERATORS, {
    message: "L'opérateur est obligatoire"
  }),
  quantity: numberType().int()
});
const simCardIdSchema = objectType({
  id: stringType().min(1)
});
const listSimCards = createServerFn({
  method: "GET"
}).handler(createSsrRpc("abb61c9be9a9c9e3a3ced6ff12b912e3a6d42dea24556e96f10d69bc6a182100"));
createServerFn({
  method: "GET"
}).inputValidator(simCardIdSchema).handler(createSsrRpc("186eb10666cc725b70e673b6a114d0faf1ecb95b98e26b21efe6822b32c2661c"));
const createSimCard = createServerFn({
  method: "POST"
}).inputValidator(simCardInputSchema).handler(createSsrRpc("51ea57da72eff97380690315196e2fdf35b3f78ec656afe7b8fd706209987ba5"));
createServerFn({
  method: "POST"
}).inputValidator(objectType({
  id: stringType().min(1),
  ...simCardInputSchema.shape
})).handler(createSsrRpc("684abe50953d004e45451f2c81a02c23626f64af7f92500f20456363d4e10440"));
const deleteSimCard = createServerFn({
  method: "POST"
}).inputValidator(simCardIdSchema).handler(createSsrRpc("63e2934689044b856b43ebc9d62b5f1012919c96bdf6c432c131bbb98afd27df"));
let simCards = [];
let simCardsLoaded = false;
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
  return simCards;
}
function subscribeLoading(cb) {
  loadingListeners.add(cb);
  return () => loadingListeners.delete(cb);
}
function getLoadingSnapshot() {
  return simCardsLoaded;
}
if (typeof window !== "undefined") {
  listSimCards().then((data) => {
    simCards = data;
    simCardsLoaded = true;
    emit();
    emitLoading();
  }).catch((err) => {
    console.error("Erreur chargement cartes SIM:", err);
    simCardsLoaded = true;
    emitLoading();
  });
}
function useSimCards() {
  return reactExports.useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
function useSimCardsLoaded() {
  return reactExports.useSyncExternalStore(subscribeLoading, getLoadingSnapshot, getLoadingSnapshot);
}
async function addSimCard(input) {
  const card = await createSimCard({ data: input });
  simCards = [card, ...simCards];
  emit();
  return card;
}
async function removeSimCard(id) {
  await deleteSimCard({ data: { id } });
  const next = simCards.filter((s) => s.id !== id);
  if (next.length === simCards.length) return false;
  simCards = next;
  emit();
  return true;
}
const operatorColors = {
  Orange: "bg-orange-100 text-orange-700 border-orange-300",
  SFR: "bg-red-100 text-red-700 border-red-300",
  Bouygues: "bg-blue-100 text-blue-700 border-blue-300"
};
function SimCardsPage() {
  const simsLoaded = useSimCardsLoaded();
  const sims = useSimCards();
  const [operator, setOperator] = reactExports.useState("");
  const [quantity, setQuantity] = reactExports.useState("");
  const [submitting, setSubmitting] = reactExports.useState(false);
  const [sendOperator, setSendOperator] = reactExports.useState("");
  const [sendQuantity, setSendQuantity] = reactExports.useState("");
  const [sending, setSending] = reactExports.useState(false);
  async function handleSendSubmit(e) {
    e.preventDefault();
    if (!sendOperator) {
      toast.error("L'opérateur est obligatoire");
      return;
    }
    const qty = Number(sendQuantity);
    if (!qty || qty <= 0) {
      toast.error("La quantité doit être supérieure à 0");
      return;
    }
    setSending(true);
    try {
      await addSimCard({
        operator: sendOperator,
        quantity: -qty
      });
      toast.success(`${qty} carte${qty > 1 ? "s" : ""} SIM ${sendOperator} envoyée${qty > 1 ? "s" : ""}`);
      setSendOperator("");
      setSendQuantity("");
    } catch (err) {
      toast.error("Erreur lors de l'envoi");
      console.error(err);
    } finally {
      setSending(false);
    }
  }
  if (!simsLoaded) return /* @__PURE__ */ jsxRuntimeExports.jsx(PageLoading, {});
  async function handleSubmit(e) {
    e.preventDefault();
    if (!operator) {
      toast.error("L'opérateur est obligatoire");
      return;
    }
    const qty = quantity === "" ? 0 : Number(quantity);
    setSubmitting(true);
    try {
      await addSimCard({
        operator,
        quantity: qty
      });
      toast.success("Carte SIM ajoutée");
      setOperator("");
      setQuantity("");
    } catch (err) {
      toast.error("Erreur lors de l'ajout");
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  }
  async function handleDelete(id, operator2) {
    try {
      await removeSimCard(id);
      toast.success(`${operator2} supprimé`);
    } catch (err) {
      toast.error("Erreur lors de la suppression");
      console.error(err);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.18em] text-muted-foreground", children: "Téléphonie" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-1 text-2xl sm:text-3xl font-semibold tracking-tight", children: "Cartes SIM" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Gestion des cartes SIM Orange, SFR et Bouygues." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 sm:grid-cols-3", children: OPERATORS$1.map((op) => {
      const total = sims.filter((s) => s.operator === op).reduce((sum, s) => sum + s.quantity, 0);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded-xl border shadow-sm p-5 flex flex-col gap-1 ${operatorColors[op].split(" ").slice(0, 2).join(" ")}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium uppercase tracking-wide", children: op }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl font-bold tabular-nums", children: total }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
          sims.filter((s) => s.operator === op).length,
          " entrée",
          sims.filter((s) => s.operator === op).length !== 1 ? "s" : ""
        ] })
      ] }, op);
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "rounded-xl border border-border bg-card shadow-sm p-5 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground/80", children: "Ajouter une carte SIM" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-sm", children: [
            "Opérateur ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: operator, onValueChange: setOperator, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Sélectionner" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: OPERATORS$1.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: o, children: o }, o)) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm", children: "Quantité" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "number", min: 0, value: quantity, onChange: (e) => setQuantity(e.target.value), placeholder: "0" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "submit", disabled: submitting, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
        "Ajouter"
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSendSubmit, className: "rounded-xl border border-destructive/30 bg-card shadow-sm p-5 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-destructive/80", children: "Envoyer des cartes SIM" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-sm", children: [
            "Opérateur ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: sendOperator, onValueChange: setSendOperator, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Sélectionner" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: OPERATORS$1.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: o, children: o }, o)) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm", children: "Quantité à envoyer" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Input, { type: "number", min: 1, value: sendQuantity, onChange: (e) => setSendQuantity(e.target.value), placeholder: "1" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { type: "submit", variant: "destructive", disabled: sending, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpFromLine, { className: "h-4 w-4" }),
        "Envoyer"
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card shadow-sm overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-3 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-sm font-semibold", children: [
        sims.length,
        " carte",
        sims.length !== 1 ? "s" : "",
        " SIM"
      ] }) }),
      sims.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-12 text-center text-sm text-muted-foreground", children: "Aucune carte SIM enregistrée." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: sims.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3 px-5 py-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${operatorColors[s.operator]}`, children: s.operator }),
          s.quantity < 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-destructive", children: [
            "Quantité : ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold tabular-nums", children: Math.abs(s.quantity) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1.5 inline-flex items-center rounded-full border border-destructive/30 bg-destructive/10 px-2 py-0.5 text-[10px] font-medium text-destructive uppercase", children: "Envoyé" })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-foreground", children: [
            "Quantité : ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold tabular-nums", children: s.quantity })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "ghost", size: "icon", className: "h-8 w-8 text-destructive shrink-0", onClick: () => handleDelete(s.id, s.operator), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" }) })
      ] }, s.id)) })
    ] })
  ] });
}
export {
  SimCardsPage as component
};
