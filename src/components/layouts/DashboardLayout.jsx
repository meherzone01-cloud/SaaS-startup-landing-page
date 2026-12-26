import { useState } from "react";
import {
  ArrowLeft,
  BarChart3,
  BookOpenCheck,
  FilePenLine,
  Gift,
  LayoutGrid,
  LogOut,
  Menu,
  Package,
  Percent,
  ReceiptText,
  Share2,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  UserCheck,
  UserRound,
  Users,
  Wallet,
  X
} from "lucide-react";
import { RouteLink, useRouter } from "../../router/Router.jsx";
import Button from "../ui/Button.jsx";
import Logo from "../ui/Logo.jsx";
import Notice from "../ui/Notice.jsx";
import { useDemoStore } from "../../state/DemoStore.jsx";

const portalConfig = {
  customer: {
    title: "Customer Dashboard",
    roleLabel: "Solenne customer",
    secondary: { label: "Order history", to: "/dashboard/orders", icon: Package },
    primary: { label: "Shop catalogue", to: "/products" },
    links: [
      { label: "Overview", to: "/dashboard", icon: LayoutGrid },
      { label: "Order history", to: "/dashboard/orders", icon: Package },
      { label: "Profile", to: "/dashboard/profile", icon: UserRound },
      { label: "Rewards", to: "/dashboard#rewards", icon: Gift },
      { label: "Shop catalogue", to: "/products", icon: ShoppingBag },
      { label: "Shopping cart", to: "/cart", icon: ShoppingCart }
    ]
  },
  distributor: {
    title: "Distributor Dashboard",
    roleLabel: "Solenne distributor",
    secondary: { label: "Share referral", to: "/distributor/referrals", icon: Share2 },
    primary: { label: "Request withdrawal", to: "/distributor/withdrawals" },
    links: [
      { label: "Overview", to: "/distributor", icon: LayoutGrid },
      { label: "My profile", to: "/distributor/profile", icon: UserRound },
      { label: "My team", to: "/distributor/team", icon: Users },
      { label: "Referral links", to: "/distributor/referrals", icon: Share2 },
      { label: "Sales history", to: "/distributor/sales", icon: ReceiptText },
      { label: "Commissions", to: "/distributor/commissions", icon: BookOpenCheck },
      { label: "Verification", to: "/distributor/verification", icon: ShieldCheck },
      { label: "Withdrawals", to: "/distributor/withdrawals", icon: Wallet }
    ]
  },
  admin: {
    title: "Admin Dashboard",
    roleLabel: "Administrator",
    subtitle: "Operations console",
    secondary: { label: "View storefront", to: "/", icon: ArrowLeft },
    primary: { label: "Website content", to: "/admin/content" },
    links: [
      { label: "Overview", to: "/admin", icon: LayoutGrid },
      { label: "Customers", to: "/admin/customers", icon: Users },
      { label: "Distributors", to: "/admin/distributors", icon: UserCheck },
      { label: "Products", to: "/admin/products", icon: Package },
      { label: "Orders", to: "/admin/orders", icon: ShoppingBag },
      { label: "Sales reports", to: "/admin/reports", icon: BarChart3 },
      { label: "Commission reports", to: "/admin/commissions", icon: Percent },
      { label: "Withdrawals", to: "/admin/withdrawals", icon: Wallet },
      { label: "Verification", to: "/admin/verification", icon: ShieldCheck },
      { label: "Website content", to: "/admin/content", icon: FilePenLine }
    ]
  }
};

const targetPath = (to) => to.split("#")[0] || "/";

const SidebarContent = ({ portal, route, onNavigate }) => {
  const config = portalConfig[portal];
  const { session, signOut } = useDemoStore();

  return (
    <div className="flex min-h-full flex-col">
      <RouteLink to="/" aria-label="Solenne home" className="flex items-center gap-3" onClick={onNavigate}>
        <Logo subtitle={config.roleLabel} />
      </RouteLink>
      <RouteLink
        to="/"
        className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600"
        onClick={onNavigate}
      >
        <ArrowLeft className="h-4 w-4" /> Back to website
      </RouteLink>

      <nav className="mt-7 space-y-1 text-sm text-base-600" aria-label={`${config.title} navigation`}>
        {config.links.map((link) => {
          const Icon = link.icon;
          const active = !link.to.includes("#") && route === targetPath(link.to);
          return (
            <RouteLink
              key={`${link.to}-${link.label}`}
              to={link.to}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition ${
                active ? "bg-brand-50 font-semibold text-brand-700" : "hover:bg-base-100"
              }`}
            >
              <Icon className={`h-4 w-4 ${active ? "text-brand-600" : "text-brand-500"}`} />
              {link.label}
            </RouteLink>
          );
        })}
      </nav>

      <div className="mt-auto pt-8">
        <div className="mb-3 rounded-2xl border border-base-200 bg-base-50 p-3 text-xs text-base-500">
          <p className="font-semibold text-base-700">{session?.name}</p>
          <p className="mt-0.5 break-all">{session?.email}</p>
        </div>
        <RouteLink
          to="/"
          onClick={() => {
            signOut();
            if (onNavigate) onNavigate();
          }}
          className="flex items-center gap-2 text-sm font-semibold text-base-500 transition hover:text-base-900"
        >
          <LogOut className="h-4 w-4" />
          Sign out
        </RouteLink>
      </div>
    </div>
  );
};

const DashboardLayout = ({ portal = "customer", children }) => {
  const [open, setOpen] = useState(false);
  const { route } = useRouter();
  const { session } = useDemoStore();
  const config = portalConfig[portal] || portalConfig.customer;
  const SecondaryIcon = config.secondary.icon;
  const firstName = session?.name?.split(" ")[0];
  const subtitle =
    config.subtitle || (firstName ? `Welcome back, ${firstName}` : "Welcome back");
  const showSharedSample =
    portal === "distributor" && session?.id && session.id !== "PT-1042";

  return (
    <div className="min-h-screen bg-base-50 text-base-900">
      <div className="flex min-h-screen">
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 overflow-y-auto border-r border-base-200 bg-white px-6 py-8 lg:flex">
          <SidebarContent portal={portal} route={route} />
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="border-b border-base-200 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4">
              <div>
                <p className="text-sm text-base-500">{subtitle}</p>
                <h1 className="text-xl font-semibold text-base-900">{config.title}</h1>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  as={RouteLink}
                  to={config.secondary.to}
                  variant="secondary"
                  className="hidden h-10 sm:inline-flex"
                >
                  <SecondaryIcon className="h-4 w-4" />
                  {config.secondary.label}
                </Button>
                <Button as={RouteLink} to={config.primary.to} className="h-10">
                  {config.primary.label}
                </Button>
                <div className="hidden items-center gap-2 rounded-full border border-base-200 bg-base-50 px-3 py-1 text-sm xl:flex">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-500/20 text-xs font-semibold text-brand-700">
                    {session?.initials}
                  </span>
                  <span className="font-semibold text-base-700">{session?.name}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-base-200 px-6 py-3 lg:hidden">
              <button
                type="button"
                className="flex items-center gap-2 text-sm font-semibold text-base-600"
                onClick={() => setOpen(true)}
                aria-expanded={open}
              >
                <Menu className="h-4 w-4" />
                Open menu
              </button>
              <div className="flex items-center gap-2 rounded-full border border-base-200 bg-base-50 px-3 py-1 text-sm">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-500/20 text-xs font-semibold text-brand-700">
                  {session?.initials}
                </span>
                <span className="font-semibold text-base-700">{session?.name}</span>
              </div>
            </div>
          </header>

          {open ? (
            <div className="fixed inset-0 z-50 lg:hidden">
              <div
                className="absolute inset-0 bg-base-900/40"
                onClick={() => setOpen(false)}
                aria-hidden="true"
              />
              <div className="absolute left-0 top-0 flex h-full w-72 flex-col overflow-y-auto bg-white p-6 shadow-xl">
                <div className="mb-4 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close menu"
                    className="rounded-full p-1 text-base-600 transition hover:bg-base-100"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <SidebarContent
                  portal={portal}
                  route={route}
                  onNavigate={() => setOpen(false)}
                />
              </div>
            </div>
          ) : null}

          <main className="flex-1 px-4 py-6 sm:px-6 sm:py-8">
            {showSharedSample ? (
              <div className="mb-6">
                <Notice title="Shared sample workspace">
                  You are signed in as {session.name} ({session.id}). Team, ledger, verification,
                  and withdrawal screens show the shared PT-1042 sample dataset so every
                  distributor tool can be previewed in this demo.
                </Notice>
              </div>
            ) : null}
            {children}
          </main>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
