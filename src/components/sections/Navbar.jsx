import { useState } from "react";
import {
  HeartHandshake,
  HelpCircle,
  Info,
  Layers,
  Menu,
  Percent,
  ShoppingBag,
  ShoppingCart,
  Workflow,
  X
} from "lucide-react";
import Container from "../ui/Container.jsx";
import Button from "../ui/Button.jsx";
import Logo from "../ui/Logo.jsx";
import { RouteLink, useRouter } from "../../router/Router.jsx";
import { useDemoStore } from "../../state/DemoStore.jsx";

const desktopLinks = [
  { label: "About", to: "/about", icon: Info },
  { label: "Products", to: "/products", icon: Layers },
  { label: "Opportunity", to: "/business-opportunity", icon: HeartHandshake },
  { label: "Compensation", to: "/compensation-plan", icon: Percent },
  { label: "FAQ", to: "/faq", icon: HelpCircle }
];

const mobileLinks = [
  { label: "About Us", to: "/about", icon: Info },
  { label: "Products", to: "/products", icon: ShoppingBag },
  { label: "Business Opportunity", to: "/business-opportunity", icon: HeartHandshake },
  { label: "How It Works", to: "/how-it-works", icon: Workflow },
  { label: "Compensation Plan", to: "/compensation-plan", icon: Layers },
  { label: "Contact Us", to: "/contact", icon: HelpCircle },
  { label: "FAQ", to: "/faq", icon: HelpCircle }
];

const portalHome = {
  customer: "/dashboard",
  distributor: "/distributor",
  admin: "/admin"
};

const isActive = (route, to) => route === to || route.startsWith(`${to}/`);

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [announcementHidden, setAnnouncementHidden] = useState(false);
  const { route } = useRouter();
  const { cartCount, siteContent, session, signOut } = useDemoStore();
  const showAnnouncement = siteContent.announcement && !announcementHidden;

  return (
    <>
      {showAnnouncement ? (
        <div className="bg-base-900 text-base-100">
          <Container className="flex items-center justify-between gap-4 py-2.5 text-xs">
            <p className="text-balance">{siteContent.announcement}</p>
            <button
              type="button"
              aria-label="Dismiss announcement"
              onClick={() => setAnnouncementHidden(true)}
              className="rounded-full p-1 text-base-300 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </Container>
        </div>
      ) : null}

      <header className="sticky top-0 z-50 border-b border-base-200/70 bg-white/85 backdrop-blur">
        <Container className="flex h-20 items-center justify-between gap-4">
          <RouteLink to="/" aria-label="Solenne home" className="flex shrink-0 items-center gap-3">
            <Logo />
          </RouteLink>

          <nav
            className="hidden items-center gap-6 text-sm font-medium text-base-600 xl:flex"
            aria-label="Main navigation"
          >
            {desktopLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(route, link.to);
              return (
                <RouteLink
                  key={link.to}
                  to={link.to}
                  aria-current={active ? "page" : undefined}
                  className={`group flex items-center gap-2 whitespace-nowrap transition hover:text-base-900 ${
                    active ? "text-base-900" : ""
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 transition ${
                      active ? "text-brand-600" : "text-brand-500 group-hover:text-brand-600"
                    }`}
                  />
                  {link.label}
                </RouteLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <RouteLink
              to="/cart"
              aria-label={`Shopping cart, ${cartCount} item${cartCount === 1 ? "" : "s"}`}
              className="relative flex h-11 w-11 items-center justify-center rounded-full border border-base-200 text-base-700 transition hover:border-brand-300 hover:text-brand-700"
            >
              <ShoppingCart className="h-4 w-4" />
              {cartCount > 0 ? (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-brand-600 px-1 text-[11px] font-semibold text-white">
                  {cartCount}
                </span>
              ) : null}
            </RouteLink>

            <div className="hidden items-center gap-3 xl:flex">
              {session ? (
                <>
                  <Button as={RouteLink} to={portalHome[session.role] || "/"} variant="ghost">
                    {session.role === "admin" ? "Admin console" : "My dashboard"}
                  </Button>
                  <div className="flex items-center gap-2 rounded-full border border-base-200 bg-base-50 py-1 pl-1 pr-3 text-sm">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-500/20 text-xs font-semibold text-brand-700">
                      {session.initials}
                    </span>
                    <span className="max-w-[120px] truncate font-semibold text-base-700">
                      {session.name.split(" ")[0]}
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <Button as={RouteLink} to="/signin" variant="ghost">
                    Sign in
                  </Button>
                  <Button as={RouteLink} to="/signup">
                    Join Solenne
                  </Button>
                </>
              )}
            </div>

            <button
              className="rounded-full border border-base-200 p-2.5 text-base-700 xl:hidden"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((prev) => !prev)}
              type="button"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </Container>

        {open ? (
          <div className="border-t border-base-200 bg-white/95 xl:hidden">
            <Container className="flex flex-col gap-4 py-6 text-sm font-medium text-base-600">
              {mobileLinks.map((link) => {
                const Icon = link.icon;
                const active = isActive(route, link.to);
                return (
                  <RouteLink
                    key={link.to}
                    to={link.to}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center gap-2 transition hover:text-base-900 ${
                      active ? "font-semibold text-base-900" : ""
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    <Icon className="h-4 w-4 text-brand-500" />
                    {link.label}
                  </RouteLink>
                );
              })}
              <div className="flex flex-col gap-3 border-t border-base-100 pt-4">
                {session ? (
                  <>
                    <Button
                      as={RouteLink}
                      to={portalHome[session.role] || "/"}
                      onClick={() => setOpen(false)}
                    >
                      {session.role === "admin" ? "Admin console" : "My dashboard"}
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={() => {
                        signOut();
                        setOpen(false);
                      }}
                    >
                      Sign out
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      as={RouteLink}
                      to="/signin"
                      variant="ghost"
                      onClick={() => setOpen(false)}
                    >
                      Sign in
                    </Button>
                    <Button as={RouteLink} to="/signup" onClick={() => setOpen(false)}>
                      Join Solenne
                    </Button>
                  </>
                )}
              </div>
            </Container>
          </div>
        ) : null}
      </header>
    </>
  );
};

export default Navbar;
