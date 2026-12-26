import { useState } from "react";
import {
  BookOpenCheck,
  Gift,
  LayoutGrid,
  LogOut,
  Menu,
  Package,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Wallet,
  X
} from "lucide-react";
import { RouteLink, useRouter } from "../../router/Router.jsx";
import Button from "../ui/Button.jsx";
import Logo from "../ui/Logo.jsx";

const portalConfig = {
  customer: {
    title: "Customer Dashboard",
    subtitle: "Welcome back, Maya",
    name: "Maya Thompson",
    initials: "MT",
    role: "Solenne customer",
    secondary: { label: "View orders", to: "/dashboard#orders", icon: Package },
    primary: { label: "Shop catalogue", to: "/products" },
    links: [
      { label: "Overview", to: "/dashboard", icon: LayoutGrid },
      { label: "Orders & refills", to: "/dashboard#orders", icon: Package },
      { label: "Rewards", to: "/dashboard#rewards", icon: Gift },
      { label: "Catalogue", to: "/products", icon: ShoppingBag }
    ]
  },
  distributor: {
    title: "Distributor Dashboard",
    subtitle: "Welcome back, Jordan",
    name: "Jordan Ellis",
    initials: "JE",
    role: "Silver distributor",
    secondary: { label: "Share referral", to: "/distributor/referrals", icon: Share2 },
    primary: { label: "Request withdrawal", to: "/distributor/withdrawals" },
    links: [
      { label: "Overview", to: "/distributor", icon: LayoutGrid },
      { label: "Referral links & team", to: "/distributor/referrals", icon: Share2 },
      { label: "Commission ledger", to: "/distributor/commissions", icon: BookOpenCheck },
      { label: "Verification", to: "/distributor/verification", icon: ShieldCheck },
      { label: "Withdrawals", to: "/distributor/withdrawals", icon: Wallet }
    ]
  },
  admin: {
    title: "Admin Dashboard",
    subtitle: "Operations console",
    name: "Solenne Ops",
    initials: "SO",
    role: "Administrator",
    secondary: { label: "Verification queue", to: "/admin/verification", icon: ShieldCheck },
    primary: { label: "Withdrawal requests", to: "/admin/withdrawals" },
    links: [
      { label: "Overview", to: "/admin", icon: LayoutGrid },
      { label: "Distributor verification", to: "/admin/verification", icon: ShieldCheck },
      { label: "Withdrawal requests", to: "/admin/withdrawals", icon: Wallet }
    ]
  }
};

const demoWorkspaces = [
  { key: "customer", label: "Customer", to: "/dashboard" },
  { key: "distributor", label: "Distributor", to: "/distributor" },
  { key: "admin", label: "Admin", to: "/admin" }
];

const targetPath = (to) => to.split("#")[0] || "/";

const SidebarContent = ({ portal, route, onNavigate }) => {
  const config = portalConfig[portal];

  return (
    <>
      <RouteLink
        to="/"
        aria-label="Solenne home"
        className="flex items-center gap-3"
        onClick={onNavigate}
      >
        <Logo subtitle={config.role} />
      </RouteLink>
      <RouteLink
        to="/"
        className="mt-6 inline-flex text-sm font-semibold text-brand-600"
        onClick={onNavigate}
      >
        ← Back to landing
      </RouteLink>

      <nav
        className="mt-8 space-y-2 text-sm text-base-600"
        aria-label={`${config.title} navigation`}
      >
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

      <div className="mt-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-base-400">
          Demo workspaces
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {demoWorkspaces.map((workspace) => {
            const active = workspace.key === portal;
            return (
              <RouteLink
                key={workspace.key}
                to={workspace.to}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  active
                    ? "bg-brand-600 text-white"
                    : "border border-base-200 text-base-600 hover:border-brand-300 hover:text-brand-700"
                }`}
              >
                {workspace.label}
              </RouteLink>
            );
          })}
        </div>
      </div>

      <div className="mt-auto pt-8">
        <RouteLink
          to="/"
          onClick={onNavigate}
          className="flex items-center gap-2 text-sm font-semibold text-base-500 hover:text-base-900"
        >
          <LogOut className="h-4 w-4" />
          Sign out
        </RouteLink>
      </div>
    </>
  );
};

const DashboardLayout = ({ portal = "customer", children }) => {
  const [open, setOpen] = useState(false);
  const { route } = useRouter();
  const config = portalConfig[portal] || portalConfig.customer;
  const SecondaryIcon = config.secondary.icon;

  return (
    <div className="min-h-screen bg-base-50 text-base-900">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 flex-col border-r border-base-200 bg-white px-6 py-8 lg:flex">
          <SidebarContent portal={portal} route={route} />
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="border-b border-base-200 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4">
              <div>
                <p className="text-sm text-base-500">{config.subtitle}</p>
                <h1 className="text-xl font-semibold text-base-900">{config.title}</h1>
              </div>
              <div className="flex items-center gap-3">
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
                <div className="hidden items-center gap-2 rounded-full border border-base-200 bg-base-50 px-3 py-1 text-sm lg:flex">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-500/20 text-xs font-semibold text-brand-700">
                    {config.initials}
                  </span>
                  <span className="font-semibold text-base-700">{config.name}</span>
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
                  {config.initials}
                </span>
                <span className="font-semibold text-base-700">{config.name}</span>
              </div>
            </div>
          </header>

          {open ? (
            <div className="fixed inset-0 z-50 lg:hidden">
              <div
                className="absolute inset-0 bg-base-900/40"
                onClick={() => setOpen(false)}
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

          <main className="flex-1 px-6 py-8">{children}</main>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
