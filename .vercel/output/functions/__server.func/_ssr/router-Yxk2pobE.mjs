import { Q as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { Q as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { c as createRouter, a as createRootRouteWithContext, u as useRouter, b as useNavigate, O as Outlet, H as HeadContent, S as Scripts, d as createFileRoute, l as lazyRouteComponent, L as Link } from "../_libs/tanstack__react-router.mjs";
import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { T as Toaster$1 } from "../_libs/sonner.mjs";
import { c as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { c as createClient } from "../_libs/supabase__supabase-js.mjs";
import { S as Slot } from "../_libs/radix-ui__react-slot.mjs";
import { c as cva } from "../_libs/class-variance-authority.mjs";
import { L as LoaderCircle, H as House, a as LayoutDashboard, P as Package, b as Layers, C as CreditCard, B as Backpack, S as Settings, c as LogOut, X, M as Menu } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
const Toaster = ({ ...props }) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Toaster$1,
    {
      className: "toaster group",
      toastOptions: {
        classNames: {
          toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
        }
      },
      ...props
    }
  );
};
function Brand() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "flex items-center group", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    "img",
    {
      src: "/tlink-logo.webp",
      alt: "T-Link Network Operateur",
      className: "h-9 w-auto object-contain"
    }
  ) });
}
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
const supabaseUrl = "https://aznnohyubhyyxezcdsdq.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF6bm5vaHl1Ymh5eXhlemNkc2RxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIwODc3MTcsImV4cCI6MjA4NzY2MzcxN30.6qJSSGOq1cBLsMvuJBkOBCgOCdoTdogfu6WQdJnu860";
const supabase = createClient(supabaseUrl, supabaseAnonKey);
const ADMIN_EMAIL = "k.tazir@tlinkoperateur.com";
const LOCAL_SESSION_KEY = "tlink_local_session";
function getLocalCredentials() {
  const email = "admin@tlink.com";
  const password = "Tlink2025!";
  return { email, password };
}
function buildLocalUser(email) {
  return {
    id: "local-admin",
    email,
    role: "authenticated",
    app_metadata: {},
    user_metadata: { name: "Admin local" },
    aud: "authenticated",
    created_at: (/* @__PURE__ */ new Date()).toISOString()
  };
}
function saveLocalSession(user) {
  localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(user));
}
function clearLocalSession() {
  localStorage.removeItem(LOCAL_SESSION_KEY);
}
function getLocalSession() {
  const raw = localStorage.getItem(LOCAL_SESSION_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
function useSession() {
  const [user, setUser] = reactExports.useState(null);
  const [loading, setLoading] = reactExports.useState(true);
  reactExports.useEffect(() => {
    let cancelled = false;
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (cancelled) return;
      if (session?.user) {
        setUser(session.user);
        setLoading(false);
        return;
      }
      const local = getLocalSession();
      if (local) {
        setUser(local);
      }
      setLoading(false);
    }).catch(() => {
      if (!cancelled) {
        const local = getLocalSession();
        if (local) setUser(local);
        setLoading(false);
      }
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (cancelled) return;
      if (session?.user) {
        setUser(session.user);
      } else {
        const local = getLocalSession();
        setUser(local ?? null);
      }
      setLoading(false);
    });
    return () => {
      cancelled = true;
      subscription.unsubscribe();
    };
  }, []);
  return { user, loading };
}
async function login(email, password) {
  const creds = getLocalCredentials();
  if (creds && email === creds.email && password === creds.password) {
    const localUser = buildLocalUser(email);
    saveLocalSession(localUser);
    return;
  }
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  clearLocalSession();
}
async function register(email, password) {
  const { error } = await supabase.auth.signUp({ email, password });
  if (error) throw error;
}
async function logout() {
  clearLocalSession();
  try {
    await supabase.auth.signOut();
  } catch {
  }
}
function isAdminEmail(email) {
  return email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();
}
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
const Button = reactExports.forwardRef(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Comp, { className: cn(buttonVariants({ variant, size, className })), ref, ...props });
  }
);
Button.displayName = "Button";
const links = [
  { to: "/", label: "Tableau de bord", icon: LayoutDashboard, exact: true },
  { to: "/products", label: "Produits", icon: Package, exact: false },
  { to: "/categories", label: "Catégories de stock", icon: Layers, exact: true },
  { to: "/sim-cards", label: "Cartes SIM", icon: CreditCard, exact: true },
  { to: "/emergency-packs", label: "Packs de Secours", icon: Backpack, exact: true },
  { to: "/settings", label: "Paramètres", icon: Settings, exact: true }
];
function TopNav() {
  const [open, setOpen] = reactExports.useState(false);
  const { user } = useSession();
  const router2 = useRouter();
  const [loggingOut, setLoggingOut] = reactExports.useState(false);
  async function handleLogout() {
    setLoggingOut(true);
    try {
      await logout();
      router2.navigate({ to: "/login" });
    } catch {
      setLoggingOut(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-0 top-0 h-[3px] brand-gradient" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Brand, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "hidden lg:flex items-center gap-1", children: links.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: l.to,
          activeOptions: { exact: l.exact },
          className: "group relative inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-foreground/70 transition-colors hover:text-foreground hover:bg-muted data-[status=active]:text-foreground data-[status=active]:bg-accent",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(l.icon, { className: "h-4 w-4 opacity-70 group-data-[status=active]:opacity-100 group-data-[status=active]:text-primary" }),
            l.label,
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-primary opacity-0 transition-opacity group-data-[status=active]:opacity-100" })
          ]
        },
        l.to
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        user && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/account",
              "aria-label": "Mon compte",
              className: "hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full brand-gradient text-white text-sm font-bold shadow-sm hover:opacity-90 transition-opacity",
              children: user.email?.charAt(0).toUpperCase() ?? "?"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              "aria-label": "Déconnexion",
              disabled: loggingOut,
              onClick: handleLogout,
              className: "h-9 w-9 rounded-full border border-border",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "h-4 w-4 text-destructive" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setOpen((v) => !v),
            "aria-label": "Ouvrir/fermer le menu",
            className: "lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card text-foreground",
            children: open ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { className: "h-4 w-4" })
          }
        )
      ] })
    ] }),
    open && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:hidden border-t border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "mx-auto max-w-7xl px-4 py-2 sm:px-6 flex flex-col", children: links.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Link,
      {
        to: l.to,
        activeOptions: { exact: l.exact },
        onClick: () => setOpen(false),
        className: cn(
          "inline-flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-foreground/75",
          "data-[status=active]:bg-accent data-[status=active]:text-foreground"
        ),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(l.icon, { className: "h-4 w-4 text-primary" }),
          l.label
        ]
      },
      l.to
    )) }) })
  ] });
}
function NotFoundPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-[60vh] items-center justify-center px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-[0.18em] text-muted-foreground", children: "Erreur 404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-2 text-7xl font-bold text-foreground", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Page introuvable" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "La page que vous recherchez n'existe pas ou a été déplacée." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Link,
      {
        to: "/",
        className: "inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(House, { className: "h-4 w-4" }),
          "Retour au tableau de bord"
        ]
      }
    ) })
  ] }) });
}
const appCss = "/assets/styles-BAIqsDT4.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(NotFoundPage, {});
}
function ErrorComponent({ error, reset }) {
  console.error("ROOT ERROR:", error);
  const router2 = useRouter();
  reactExports.useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
    fetch("/__error_log?msg=" + encodeURIComponent(error.message)).catch(() => {
    });
  }, [error]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-[60vh] items-center justify-center px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "This page didn't load" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Something went wrong on our end. You can try refreshing or head back home." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const Route$g = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "T-Link Stock Manager" },
      { name: "description", content: "Inventory management for T-Link Network Operateur." },
      { name: "author", content: "T-Link Network Operateur" },
      { property: "og:title", content: "T-Link Stock Manager" },
      { property: "og:description", content: "Inventory management for T-Link Network Operateur." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" }
    ],
    links: [{ rel: "stylesheet", href: appCss }]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$g.useRouteContext();
  const { user, loading } = useSession();
  const router2 = useRouter();
  const navigate = useNavigate();
  reactExports.useEffect(() => {
    if (loading) return;
    const path2 = router2.state.location.pathname;
    if (!user && path2 !== "/login" && path2 !== "/register") {
      navigate({ to: "/login" });
    }
  }, [loading, user]);
  if (loading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(QueryClientProvider, { client: queryClient, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-8 w-8 animate-spin text-muted-foreground" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Toaster, { richColors: true, position: "top-right" })
    ] });
  }
  const path = router2.state.location.pathname;
  const isAuthPage = path === "/login" || path === "/register";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(QueryClientProvider, { client: queryClient, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background text-foreground", children: [
      !isAuthPage && user && /* @__PURE__ */ jsxRuntimeExports.jsx(TopNav, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "main",
        {
          className: !isAuthPage && user ? "mx-auto max-w-7xl px-4 sm:px-6 py-6 sm:py-8" : "",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {})
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Toaster, { richColors: true, position: "top-right" })
  ] });
}
function PageLoading() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-[50vh] items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-8 w-8 animate-spin text-muted-foreground mx-auto" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm text-muted-foreground", children: "Chargement…" })
  ] }) });
}
const $$splitComponentImporter$f = () => import("./sim-cards-6xsQrhgg.mjs");
const Route$f = createFileRoute("/sim-cards")({
  head: () => ({
    meta: [{
      title: "Cartes SIM — T-Link Stock Manager"
    }, {
      name: "description",
      content: "Gestion des cartes SIM Orange, SFR et Bouygues."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$f, "component"),
  pendingComponent: PageLoading
});
const $$splitComponentImporter$e = () => import("./settings-B7tkmi7X.mjs");
const Route$e = createFileRoute("/settings")({
  head: () => ({
    meta: [{
      title: "Paramètres — T-Link Stock Manager"
    }, {
      name: "description",
      content: "Gestion des utilisateurs et permissions."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$e, "component")
});
const $$splitComponentImporter$d = () => import("./register-Dz2Nf3Q-.mjs");
const Route$d = createFileRoute("/register")({
  head: () => ({
    meta: [{
      title: "Inscription — T-Link Stock Manager"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$d, "component")
});
const $$splitComponentImporter$c = () => import("./products-BFsOu0JM.mjs");
const Route$c = createFileRoute("/products")({
  component: lazyRouteComponent($$splitComponentImporter$c, "component")
});
const $$splitComponentImporter$b = () => import("./login-BjzDK9yi.mjs");
const Route$b = createFileRoute("/login")({
  head: () => ({
    meta: [{
      title: "Connexion — T-Link Stock Manager"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$b, "component")
});
const $$splitComponentImporter$a = () => import("./loading-DU78Pq4-.mjs");
const Route$a = createFileRoute("/loading")({
  head: () => ({
    meta: [{
      title: "Chargement — T-Link Stock Manager"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$a, "component")
});
const $$splitComponentImporter$9 = () => import("./emergency-packs-B13jz3eN.mjs");
const Route$9 = createFileRoute("/emergency-packs")({
  head: () => ({
    meta: [{
      title: "Packs de Secours — T-Link Stock Manager"
    }, {
      name: "description",
      content: "Gestion des packs de secours assignés aux commerciaux."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$9, "component"),
  pendingComponent: PageLoading
});
const $$splitComponentImporter$8 = () => import("./categories-D2Njq7n9.mjs");
const Route$8 = createFileRoute("/categories")({
  head: () => ({
    meta: [{
      title: "Catégories de stock — T-Link Stock Manager"
    }, {
      name: "description",
      content: "Produits regroupés par stock SEWAN, Classique et Reconditionné."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$8, "component"),
  pendingComponent: PageLoading
});
const $$splitComponentImporter$7 = () => import("./account-CKnofIvY.mjs");
const Route$7 = createFileRoute("/account")({
  head: () => ({
    meta: [{
      title: "Mon compte — T-Link Stock Manager"
    }, {
      name: "description",
      content: "Gérer votre profil et vos informations de compte."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const $$splitComponentImporter$6 = () => import("./404-DpkUUQ2g.mjs");
const Route$6 = createFileRoute("/404")({
  head: () => ({
    meta: [{
      title: "Page introuvable — T-Link Stock Manager"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./index-WB6xi4cW.mjs");
const Route$5 = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "Tableau de bord — T-Link Stock Manager"
    }, {
      name: "description",
      content: "Aperçu en temps réel du stock télécom et réseau T-Link."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./products.index-36707qEJ.mjs");
const Route$4 = createFileRoute("/products/")({
  head: () => ({
    meta: [{
      title: "Produits — T-Link Stock Manager"
    }, {
      name: "description",
      content: "Parcourir, filtrer et gérer tous les produits télécom et réseau."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component"),
  pendingComponent: PageLoading
});
const $$splitComponentImporter$3 = () => import("./products.new-FVQNa4Uk.mjs");
const Route$3 = createFileRoute("/products/new")({
  head: () => ({
    meta: [{
      title: "Ajouter un produit — T-Link Stock Manager"
    }, {
      name: "description",
      content: "Ajouter un nouveau produit télécom ou réseau au stock T-Link."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component"),
  pendingComponent: PageLoading
});
const $$splitComponentImporter$2 = () => import("./products._id-BFsOu0JM.mjs");
const Route$2 = createFileRoute("/products/$id")({
  pendingComponent: PageLoading,
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./products._id.index-C5lnI2HY.mjs");
const Route$1 = createFileRoute("/products/$id/")({
  head: () => ({
    meta: [{
      title: "Détails du produit — T-Link Stock Manager"
    }, {
      name: "description",
      content: "Vue détaillée d'un produit du stock T-Link."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component"),
  pendingComponent: PageLoading
});
const $$splitComponentImporter = () => import("./products._id.edit-Kbxrw3_I.mjs");
const Route = createFileRoute("/products/$id/edit")({
  head: () => ({
    meta: [{
      title: "Modifier le produit — T-Link Stock Manager"
    }, {
      name: "description",
      content: "Modifier un produit dans le stock T-Link."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component"),
  pendingComponent: PageLoading
});
const SimCardsRoute = Route$f.update({
  id: "/sim-cards",
  path: "/sim-cards",
  getParentRoute: () => Route$g
});
const SettingsRoute = Route$e.update({
  id: "/settings",
  path: "/settings",
  getParentRoute: () => Route$g
});
const RegisterRoute = Route$d.update({
  id: "/register",
  path: "/register",
  getParentRoute: () => Route$g
});
const ProductsRoute = Route$c.update({
  id: "/products",
  path: "/products",
  getParentRoute: () => Route$g
});
const LoginRoute = Route$b.update({
  id: "/login",
  path: "/login",
  getParentRoute: () => Route$g
});
const LoadingRoute = Route$a.update({
  id: "/loading",
  path: "/loading",
  getParentRoute: () => Route$g
});
const EmergencyPacksRoute = Route$9.update({
  id: "/emergency-packs",
  path: "/emergency-packs",
  getParentRoute: () => Route$g
});
const CategoriesRoute = Route$8.update({
  id: "/categories",
  path: "/categories",
  getParentRoute: () => Route$g
});
const AccountRoute = Route$7.update({
  id: "/account",
  path: "/account",
  getParentRoute: () => Route$g
});
const R404Route = Route$6.update({
  id: "/404",
  path: "/404",
  getParentRoute: () => Route$g
});
const IndexRoute = Route$5.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$g
});
const ProductsIndexRoute = Route$4.update({
  id: "/",
  path: "/",
  getParentRoute: () => ProductsRoute
});
const ProductsNewRoute = Route$3.update({
  id: "/new",
  path: "/new",
  getParentRoute: () => ProductsRoute
});
const ProductsIdRoute = Route$2.update({
  id: "/$id",
  path: "/$id",
  getParentRoute: () => ProductsRoute
});
const ProductsIdIndexRoute = Route$1.update({
  id: "/",
  path: "/",
  getParentRoute: () => ProductsIdRoute
});
const ProductsIdEditRoute = Route.update({
  id: "/edit",
  path: "/edit",
  getParentRoute: () => ProductsIdRoute
});
const ProductsIdRouteChildren = {
  ProductsIdEditRoute,
  ProductsIdIndexRoute
};
const ProductsIdRouteWithChildren = ProductsIdRoute._addFileChildren(
  ProductsIdRouteChildren
);
const ProductsRouteChildren = {
  ProductsIdRoute: ProductsIdRouteWithChildren,
  ProductsNewRoute,
  ProductsIndexRoute
};
const ProductsRouteWithChildren = ProductsRoute._addFileChildren(
  ProductsRouteChildren
);
const rootRouteChildren = {
  IndexRoute,
  R404Route,
  AccountRoute,
  CategoriesRoute,
  EmergencyPacksRoute,
  LoadingRoute,
  LoginRoute,
  ProductsRoute: ProductsRouteWithChildren,
  RegisterRoute,
  SettingsRoute,
  SimCardsRoute
};
const routeTree = Route$g._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  Button as B,
  PageLoading as P,
  logout as a,
  buttonVariants as b,
  cn as c,
  router as d,
  isAdminEmail as i,
  login as l,
  register as r,
  supabase as s,
  useSession as u
};
