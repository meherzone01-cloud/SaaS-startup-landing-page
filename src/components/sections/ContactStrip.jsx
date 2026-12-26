import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import Container from "../ui/Container.jsx";
import Button from "../ui/Button.jsx";
import FadeIn from "../ui/FadeIn.jsx";
import { RouteLink } from "../../router/Router.jsx";
import { useDemoStore } from "../../state/DemoStore.jsx";

const ContactStrip = () => {
  const { siteContent } = useDemoStore();

  const items = [
    { icon: Mail, label: "Email us", value: siteContent.supportEmail, href: `mailto:${siteContent.supportEmail}` },
    {
      icon: Phone,
      label: "Call us",
      value: siteContent.supportPhone,
      href: `tel:${siteContent.supportPhone.replace(/[^+\d]/g, "")}`
    },
    { icon: MapPin, label: "Visit us", value: siteContent.address },
    { icon: Clock, label: "Office hours", value: siteContent.hours }
  ];

  return (
    <section id="contact-strip" className="bg-base-50 py-20">
      <Container>
        <FadeIn>
          <div className="rounded-3xl border border-base-200 bg-white p-8 shadow-soft md:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl space-y-3">
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-600">
                  Contact
                </span>
                <h2 className="font-display text-3xl font-semibold text-base-900 md:text-4xl">
                  Questions? Our team is here to help.
                </h2>
                <p className="text-base text-base-600">
                  Reach out about products, an order, or becoming a distributor. We reply within
                  one business day (demo).
                </p>
              </div>
              <Button as={RouteLink} to="/contact" className="shrink-0">
                Contact us <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

            <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {items.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-base-200 bg-base-50 p-4"
                  >
                    <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-base-500">
                      <Icon className="h-4 w-4 text-brand-500" />
                      {item.label}
                    </dt>
                    <dd className="mt-2 text-sm font-medium text-base-900">
                      {item.href ? (
                        <a href={item.href} className="transition hover:text-brand-700">
                          {item.value}
                        </a>
                      ) : (
                        item.value
                      )}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
};

export default ContactStrip;
