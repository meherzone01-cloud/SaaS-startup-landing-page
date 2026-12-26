import { useState } from "react";
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  Send
} from "lucide-react";
import Button from "../components/ui/Button.jsx";
import Container from "../components/ui/Container.jsx";
import FadeIn from "../components/ui/FadeIn.jsx";
import PageHero from "../components/ui/PageHero.jsx";
import Panel from "../components/ui/Panel.jsx";
import { Alert, Input, Select, Textarea, inputClass } from "../components/ui/Field.jsx";
import { RouteLink } from "../router/Router.jsx";
import { useDemoStore } from "../state/DemoStore.jsx";
import { contactSubjects } from "../data/operations.js";

const Contact = () => {
  const { siteContent, submitContactMessage } = useDemoStore();
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: contactSubjects[0],
    message: ""
  });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(null);

  const update = (key) => (event) => {
    setForm((prev) => ({ ...prev, [key]: event.target.value }));
    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const result = submitContactMessage(form);
    if (!result.ok) {
      setError(result.error);
      setSent(null);
      return;
    }
    setSent(result.message);
    setForm({ name: "", email: "", subject: contactSubjects[0], message: "" });
  };

  const contactCards = [
    {
      icon: Mail,
      label: "Email us",
      value: siteContent.supportEmail,
      href: `mailto:${siteContent.supportEmail}`,
      helper: "We reply within one business day."
    },
    {
      icon: Phone,
      label: "Call us",
      value: siteContent.supportPhone,
      href: `tel:${siteContent.supportPhone.replace(/[^+\d]/g, "")}`,
      helper: "Product advice, orders, and partner support."
    },
    {
      icon: MapPin,
      label: "Visit or write",
      value: siteContent.address,
      helper: "By appointment for demo visitors."
    },
    {
      icon: Clock,
      label: "Office hours",
      value: siteContent.hours,
      helper: "Closed on public holidays."
    }
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="We're here to help."
        description="Questions about a product, an order, or becoming a Solenne distributor? Send us a message and our team will get back to you within one business day."
      />

      <section className="bg-white py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <FadeIn>
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-600">
                  Get in touch
                </p>
                <h2 className="font-display text-2xl font-semibold text-base-900 md:text-3xl">
                  Talk to the Solenne team
                </h2>
                <p className="text-sm leading-relaxed text-base-600">
                  Whether you want product guidance, help with a demo order, or a conversation
                  about the business opportunity, we are happy to help.
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  {contactCards.map((card) => {
                    const Icon = card.icon;
                    return (
                      <div
                        key={card.label}
                        className="rounded-2xl border border-base-200 bg-base-50 p-5"
                      >
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-brand-600 shadow-inner-soft">
                          <Icon className="h-5 w-5" />
                        </span>
                        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.15em] text-base-500">
                          {card.label}
                        </p>
                        <p className="mt-1 text-sm font-semibold text-base-900">
                          {card.href ? (
                            <a href={card.href} className="transition hover:text-brand-700">
                              {card.value}
                            </a>
                          ) : (
                            card.value
                          )}
                        </p>
                        <p className="mt-1 text-xs text-base-500">{card.helper}</p>
                      </div>
                    );
                  })}
                </div>

                <div className="rounded-2xl border border-base-200 bg-white p-5 shadow-soft">
                  <p className="text-sm font-semibold text-base-900">Quick links</p>
                  <div className="mt-3 flex flex-col gap-2 text-sm">
                    <RouteLink
                      to="/faq"
                      className="inline-flex items-center gap-1 font-semibold text-brand-600"
                    >
                      Read the FAQ <ArrowRight className="h-4 w-4" />
                    </RouteLink>
                    <RouteLink
                      to="/refund-policy"
                      className="inline-flex items-center gap-1 font-semibold text-brand-600"
                    >
                      Refund &amp; return policy <ArrowRight className="h-4 w-4" />
                    </RouteLink>
                    <RouteLink
                      to="/compensation-plan"
                      className="inline-flex items-center gap-1 font-semibold text-brand-600"
                    >
                      Compensation plan <ArrowRight className="h-4 w-4" />
                    </RouteLink>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <Panel
                title="Send us a message"
                description="Fields marked by your browser as required must be completed"
              >
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input
                      id="contact-name"
                      label="Full name"
                      value={form.name}
                      onChange={update("name")}
                      placeholder="Your name"
                      autoComplete="name"
                      required
                    />
                    <Input
                      id="contact-email"
                      label="Email address"
                      type="email"
                      value={form.email}
                      onChange={update("email")}
                      placeholder="you@example.com"
                      autoComplete="email"
                      required
                    />
                  </div>
                  <Select
                    id="contact-subject"
                    label="What is this about?"
                    value={form.subject}
                    onChange={update("subject")}
                  >
                    {contactSubjects.map((subject) => (
                      <option key={subject} value={subject}>
                        {subject}
                      </option>
                    ))}
                  </Select>
                  <Textarea
                    id="contact-message"
                    label="Message"
                    rows={6}
                    value={form.message}
                    onChange={update("message")}
                    placeholder="Tell us a little about how we can help…"
                    required
                  />

                  {error ? <Alert tone="error">{error}</Alert> : null}
                  {sent ? (
                    <Alert tone="success">
                      <p className="font-semibold">Message received — reference {sent.id} (demo).</p>
                      <p className="mt-1">
                        Thanks, {sent.name.split(" ")[0]}. Your message has been saved to the demo
                        inbox and the Solenne team would reply within one business day in a live
                        deployment. Nothing was emailed.
                      </p>
                    </Alert>
                  ) : null}

                  <Button type="submit" className="w-full sm:w-auto">
                    <Send className="h-4 w-4" /> Send message
                  </Button>
                  <p className="flex items-start gap-2 text-xs leading-relaxed text-base-500">
                    <MessageSquareText className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                    This is a demo form. Your message is held only in this browser tab and is not
                    sent over the internet. Don&apos;t include passwords, payment details, or
                    other sensitive information.
                  </p>
                </form>
              </Panel>
            </FadeIn>
          </div>
        </Container>
      </section>
    </>
  );
};

export default Contact;
