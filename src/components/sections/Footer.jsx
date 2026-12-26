import { useState } from "react";
import { Mail, MapPin, Phone, Shield } from "lucide-react";
import { RiLinkedinFill, RiTwitterXLine, RiYoutubeFill } from "react-icons/ri";
import Container from "../ui/Container.jsx";
import Button from "../ui/Button.jsx";
import Logo from "../ui/Logo.jsx";
import { RouteLink } from "../../router/Router.jsx";
import { useDemoStore } from "../../state/DemoStore.jsx";

const footerColumns = [
  {
    title: "Company",
    links: [
      { label: "About Us", to: "/about" },
      { label: "Business Opportunity", to: "/business-opportunity" },
      { label: "How It Works", to: "/how-it-works" },
      { label: "Compensation Plan", to: "/compensation-plan" },
      { label: "Contact Us", to: "/contact" },
      { label: "FAQ", to: "/faq" }
    ]
  },
  {
    title: "Shop",
    links: [
      { label: "Product catalogue", to: "/products" },
      { label: "Health & Wellness", to: "/products#health-wellness" },
      { label: "Personal Care", to: "/products#personal-care" },
      { label: "Daily Essentials", to: "/products#daily-essentials" },
      { label: "Shopping cart", to: "/cart" }
    ]
  },
  {
    title: "Partners",
    links: [
      { label: "Become a distributor", to: "/signup" },
      { label: "Distributor sign in", to: "/signin" },
      { label: "Customer sign in", to: "/signin" },
      { label: "Income disclosure", to: "/compensation-plan#income-disclosure" },
      { label: "Product standards", to: "/about#standards" }
    ]
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", to: "/privacy-policy" },
      { label: "Terms & Conditions", to: "/terms" },
      { label: "Refund & Return Policy", to: "/refund-policy" },
      { label: "Contact Us", to: "/contact" }
    ]
  }
];

const socials = [
  { label: "Follow Solenne on X", href: "https://x.com", icon: RiTwitterXLine },
  { label: "Follow Solenne on LinkedIn", href: "https://www.linkedin.com", icon: RiLinkedinFill },
  { label: "Watch Solenne on YouTube", href: "https://www.youtube.com", icon: RiYoutubeFill }
];

const Footer = () => {
  const [subscribed, setSubscribed] = useState(false);
  const { siteContent } = useDemoStore();

  return (
    <footer id="footer" className="border-t border-base-800 bg-base-900 py-16 text-white">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1.5fr]">
          <div className="space-y-6">
            <RouteLink to="/" aria-label="Solenne home">
              <Logo variant="dark" />
            </RouteLink>
            <p className="max-w-md text-sm leading-relaxed text-base-200">
              {siteContent.footerBlurb}
            </p>
            <div className="space-y-3 text-sm text-base-200">
              <a
                href={`mailto:${siteContent.supportEmail}`}
                className="flex items-center gap-3 transition hover:text-white"
              >
                <Mail className="h-4 w-4" />
                {siteContent.supportEmail}
              </a>
              <a
                href={`tel:${siteContent.supportPhone.replace(/[^+\d]/g, "")}`}
                className="flex items-center gap-3 transition hover:text-white"
              >
                <Phone className="h-4 w-4" />
                {siteContent.supportPhone}
              </a>
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4" />
                {siteContent.address}
              </div>
            </div>
            <div className="flex items-center gap-4 text-lg text-base-200">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    aria-label={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="transition hover:text-white"
                  >
                    <Icon />
                  </a>
                );
              })}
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
            <span aria-hidden="true">•</span>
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
              className="h-11 w-full rounded-full border border-base-700 bg-base-800/80 px-4 text-sm text-white placeholder:text-base-400 focus:outline-none focus:ring-2 focus:ring-brand-500 sm:w-64"
              aria-label="Email address for product updates"
              required
            />
            <Button className="h-11 px-6 focus-visible:ring-offset-base-900" type="submit">
              {subscribed ? "Subscribed" : "Subscribe"}
            </Button>
          </form>
        </div>

        <p className="mt-6 text-xs leading-relaxed text-base-400" aria-live="polite">
          {subscribed
            ? "Thanks for subscribing — this demo does not send email or store your address. "
            : ""}
          Solenne is a demonstration project. Products, commissions, verification, and
          withdrawals use mock data; no payments or payouts are processed, and no income is
          guaranteed.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-sm text-base-500">
          <p>© 2026 Solenne Wellness Collective. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <RouteLink to="/privacy-policy" className="transition hover:text-white">
              Privacy
            </RouteLink>
            <RouteLink to="/terms" className="transition hover:text-white">
              Terms
            </RouteLink>
            <RouteLink to="/refund-policy" className="transition hover:text-white">
              Refund policy
            </RouteLink>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
