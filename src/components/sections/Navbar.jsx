import { useState } from "react";
import { Menu, X } from "lucide-react";
import Container from "../ui/Container.jsx";
import Button from "../ui/Button.jsx";
import Logo from "../ui/Logo.jsx";
import { navLinks } from "../../data/content.js";
import { RouteLink } from "../../router/Router.jsx";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-base-200/70 bg-white/80 backdrop-blur">
      <Container className="flex h-20 items-center justify-between">
        <RouteLink to="/" aria-label="Solenne home" className="flex items-center gap-3">
          <Logo />
        </RouteLink>

        <nav
          className="hidden items-center gap-7 text-sm font-medium text-base-600 lg:flex"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <RouteLink
                key={link.to}
                to={link.to}
                className="group flex items-center gap-2 transition hover:text-base-900"
              >
                <Icon className="h-4 w-4 text-brand-500 transition group-hover:text-brand-600" />
                {link.label}
              </RouteLink>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button as={RouteLink} to="/signin" variant="ghost">
            Sign in
          </Button>
          <Button as={RouteLink} to="/signup">
            Join Solenne
          </Button>
        </div>

        <button
          className="rounded-full border border-base-200 p-2 text-base-700 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
          type="button"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      {open ? (
        <div className="border-t border-base-200 bg-white/95 lg:hidden">
          <Container className="flex flex-col gap-4 py-6 text-sm font-medium text-base-600">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <RouteLink
                  key={link.to}
                  to={link.to}
                  className="flex items-center gap-2 transition hover:text-base-900"
                  onClick={() => setOpen(false)}
                >
                  <Icon className="h-4 w-4 text-brand-500" />
                  {link.label}
                </RouteLink>
              );
            })}
            <div className="flex flex-col gap-3">
              <Button as={RouteLink} to="/signin" variant="ghost" onClick={() => setOpen(false)}>
                Sign in
              </Button>
              <Button as={RouteLink} to="/signup" onClick={() => setOpen(false)}>
                Join Solenne
              </Button>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
};

export default Navbar;
