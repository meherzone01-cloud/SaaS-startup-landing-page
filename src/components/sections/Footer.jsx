import { useState } from "react";
import { Mail, MapPin, Phone, Shield } from "lucide-react";
import { RiLinkedinFill, RiTwitterXLine, RiYoutubeFill } from "react-icons/ri";
import Container from "../ui/Container.jsx";
import Button from "../ui/Button.jsx";
import Logo from "../ui/Logo.jsx";
import { company } from "../../data/content.js";
import { RouteLink } from "../../router/Router.jsx";

const footerColumns = [
  {
    title: "Explore",
    links: [
      { label: "Catalogue", to: "/products" },
      { label: "Why Solenne", to: "/#features" },
      { label: "How It Works", to: "/#how-it-works" },
      { label: "Starter Kits", to: "/#starter-kits" },
      { label: "Stories", to: "/#testimonials" },
      { label: "FAQ", to: "/#faq" }
    ]
  },
  {
    title: "Distributors",
    links: [
      { label: "Distributor dashboard", to: "/distributor" },
      { label: "Referral links & team", to: "/distributor/referrals" },
      { label: "Commission ledger", to: "/distributor/commissions" },
      { label: "Verification", to: "/distributor/verification" },
      { label: "Withdrawals", to: "/distributor/withdrawals" }
    ]
  },
  {
    title: "Customers",
    links: [
      { label: "Customer dashboard", to: "/dashboard" },
      { label: "Shop catalogue", to: "/products" },
      { label: "Sign in", to: "/signin" },
      { label: "Become a distributor", to: "/signup" },
      { label: "Admin console", to: "/admin" }
    ]
  },
  {
    title: "Company",
    links: [
      { label: "Income disclosure", to: "/#faq" },
      { label: "Product standards", to: "/#trusted" },
      { label: "Contact", to: "/#join" },
      { label: "Privacy Policy", to: "/#footer" },
      { label: "Terms of Service", to: "/#footer" }
    ]
  }
];

const Footer = () => {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer id="footer" className="border-t border-base-800 bg-base-900 py-16 text-white">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1.4fr]">
          <div className="space-y-6">
            <RouteLink to="/" aria-label="Solenne home">
              <Logo variant="dark" />
            </RouteLink>
            <p className="max-w-md text-sm text-base-200">
              A modern direct selling collective for botanical skincare, nutrition, and home
              rituals — built on product sales, not recruitment fees.
            </p>
            <div className="space-y-3 text-sm text-base-200">
              <a
                href={`mailto:${company.email}`}
                className="flex items-center gap-3 transition hover:text-white"
              >
                <Mail className="h-4 w-4" />
                {company.email}
              </a>
              <a
                href="tel:+15035550182"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <Phone className="h-4 w-4" />
                {company.phone}
              </a>
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4" />
                {company.address}
              </div>
            </div>
            <div className="flex items-center gap-4 text-lg text-base-200">
              <a aria-label="Follow on X" href="#footer" className="transition hover:text-white">
                <RiTwitterXLine />
              </a>
              <a
                aria-label="Follow on LinkedIn"
                href="#footer"
                className="transition hover:text-white"
              >
                <RiLinkedinFill />
              </a>
              <a aria-label="Watch on YouTube" href="#footer" className="transition hover:text-white">
                <RiYoutubeFill />
              </a>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {footerColumns.map((column) => (
              <div key={column.title} className="space-y-3 text-sm text-base-200">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-base-400">
                  {column.title}
                </p>
                {column.links.map((link) => (
                  <RouteLink
                    key={link.label}
                    to={link.to}
                    className="block transition hover:text-white"
                  >
                    {link.label}
                  </RouteLink>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 border-t border-base-800 pt-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="flex flex-wrap items-center gap-4 text-sm text-base-400">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              Income disclosure & product compliance
            </div>
            <span>•</span>
            <span>Product-first commissions only</span>
          </div>
          <form
            className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto"
            onSubmit={(event) => {
              event.preventDefault();
              setSubscribed(true);
            }}
          >
            <input
              type="email"
              placeholder="Email for product drops"
              className="h-11 w-full rounded-full border border-base-700 bg-base-800/80 px-4 text-sm text-white placeholder:text-base-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
              aria-label="Email address"
              required
            />
            <Button
              className="h-11 px-6 focus-visible:ring-offset-base-900"
              type="submit"
            >
              {subscribed ? "Subscribed" : "Subscribe"}
            </Button>
          </form>
        </div>

        <p className="mt-6 text-xs leading-relaxed text-base-400" aria-live="polite">
          {subscribed
            ? "Thanks for subscribing — this demo does not send email or store your address. "
            : ""}
          Solenne is a demonstration project. Products, commissions, verification, and
          withdrawals use mock data; no payments or payouts are processed.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-sm text-base-500">
          <p>© 2026 Solenne Wellness Collective. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#footer" className="transition hover:text-white">
              Privacy
            </a>
            <a href="#footer" className="transition hover:text-white">
              Terms
            </a>
            <a href="#footer" className="transition hover:text-white">
              Cookies
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
