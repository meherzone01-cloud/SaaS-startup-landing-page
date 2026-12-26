import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  CreditCard,
  HeartHandshake,
  Link2,
  PackageCheck,
  ReceiptText,
  Repeat,
  ShieldCheck,
  ShoppingBag,
  UserCheck
} from "lucide-react";
import Container from "../components/ui/Container.jsx";
import Button from "../components/ui/Button.jsx";
import FadeIn from "../components/ui/FadeIn.jsx";
import PageHero from "../components/ui/PageHero.jsx";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import { faqs } from "../data/content.js";
import { RouteLink } from "../router/Router.jsx";
import { useDemoStore } from "../state/DemoStore.jsx";

const customerSteps = [
  {
    icon: ShoppingBag,
    title: "Browse the catalogue",
    description: "Explore three focused ranges: Health & Wellness, Personal Care, and Daily Essentials."
  },
  {
    icon: Link2,
    title: "Order direct or via a partner",
    description:
      "Shop the storefront yourself, or use a distributor's referral link so their eligible volume is credited."
  },
  {
    icon: PackageCheck,
    title: "Track delivery",
    description: "Follow each order from Processing to Shipped and Delivered in your customer dashboard."
  },
  {
    icon: Repeat,
    title: "Reorder and collect points",
    description: "Build a simple routine, reorder favourites, and earn loyalty points on every order."
  }
];

const distributorSteps = [
  {
    icon: UserCheck,
    title: "Register and get approved",
    description:
      "Create your partner account, receive a unique distributor ID, and wait for the team to approve your application."
  },
  {
    icon: CreditCard,
    title: "Choose your starter kit",
    description:
      "Pick a one-time product bundle with training and sharing tools. Kits are products, never a recruitment fee."
  },
  {
    icon: HeartHandshake,
    title: "Share your referral link",
    description: "Send customers straight to your personal catalogue, product spotlights, or bundles."
  },
  {
    icon: ReceiptText,
    title: "Track commissions and withdraw",
    description:
      "Every eligible product sale appears in your ledger. Complete verification to request a withdrawal."
  }
];

const orderFlow = [
  { title: "Customer order", detail: "A customer buys products through a referral link." },
  { title: "PV recorded", detail: "Eligible Product Volume is attached to the order — products only." },
  {
    title: "Commission calculated",
    detail: "Sample unilevel rates apply to volume across eligible levels. No joining bonuses."
  },
  { title: "7-day clearance", detail: "Commission lines clear after the customer guarantee window." },
  {
    title: "Ledger & withdrawal",
    detail: "Approved entries count toward the distributor balance for demo withdrawal requests."
  }
];

const quickFaqs = faqs.slice(0, 4);

const HowItWorksPage = () => {
  const { commissionPlan } = useDemoStore();

  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="One simple model: great products, shared honestly."
        description="Whether you are here to shop or to build a business, every step is designed to be clear, fair, and easy to follow."
        actions={
          <>
            <Button as={RouteLink} to="/products" size="lg">
              Start shopping <ArrowRight className="h-4 w-4" />
            </Button>
            <Button as={RouteLink} to="/business-opportunity" variant="secondary" size="lg">
              Business opportunity
            </Button>
          </>
        }
      />

      <section className="bg-white py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            <FadeIn>
              <div className="flex h-full flex-col gap-6 rounded-3xl border border-base-200 bg-white p-7 shadow-soft">
                <div className="space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-600">
                    For customers
                  </span>
                  <h2 className="font-display text-2xl font-semibold text-base-900">
                    Shop wellness that fits your routine
                  </h2>
                  <p className="text-sm leading-relaxed text-base-600">
                    No membership needed. Customers shop at retail, collect points, and can see
                    every order status in their dashboard.
                  </p>
                </div>
                <ol className="space-y-4">
                  {customerSteps.map((step, index) => {
                    const Icon = step.icon;
                    return (
                      <li key={step.title} className="flex gap-4">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-base-900">
                            {index + 1}. {step.title}
                          </p>
                          <p className="mt-0.5 text-sm leading-relaxed text-base-600">
                            {step.description}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
                <Button as={RouteLink} to="/signup" variant="secondary" className="mt-auto w-fit">
                  Create a customer account
                </Button>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="flex h-full flex-col gap-6 rounded-3xl border border-base-200 bg-base-50 p-7 shadow-soft">
                <div className="space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-600">
                    For distributors
                  </span>
                  <h2 className="font-display text-2xl font-semibold text-base-900">
                    Build a business around products people repeat
                  </h2>
                  <p className="text-sm leading-relaxed text-base-600">
                    Approval is manual and friendly. You receive a unique distributor ID, a
                    personal referral link, and full access to your workspace.
                  </p>
                </div>
                <ol className="space-y-4">
                  {distributorSteps.map((step, index) => {
                    const Icon = step.icon;
                    return (
                      <li key={step.title} className="flex gap-4">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-600">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-base-900">
                            {index + 1}. {step.title}
                          </p>
                          <p className="mt-0.5 text-sm leading-relaxed text-base-600">
                            {step.description}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
                <Button as={RouteLink} to="/signup" className="mt-auto w-fit">
                  Register as a distributor <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      <section className="bg-base-50 py-20">
        <Container>
          <div className="flex flex-col gap-10">
            <SectionHeading
              eyebrow="The journey of an order"
              title="How a single product sale flows through Solenne"
              description="A fully visible path from checkout to commission ledger — with product sales volume as the only basis for commission."
            />
            <ol className="grid gap-4 md:grid-cols-5">
              {orderFlow.map((step, index) => (
                <FadeIn key={step.title} delay={index * 0.06}>
                  <li className="flex h-full flex-col gap-3 rounded-2xl border border-base-200 bg-white p-5 shadow-soft">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white">
                      {index + 1}
                    </span>
                    <h3 className="text-sm font-semibold text-base-900">{step.title}</h3>
                    <p className="text-xs leading-relaxed text-base-500">{step.detail}</p>
                  </li>
                </FadeIn>
              ))}
            </ol>

            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
              <div className="rounded-2xl border border-base-200 bg-white p-6 shadow-soft">
                <div className="flex items-center gap-2 text-sm font-semibold text-base-900">
                  <BookOpenCheck className="h-4 w-4 text-brand-600" />
                  Sample unilevel rates (demo, configurable)
                </div>
                <dl className="mt-4 grid gap-2 sm:grid-cols-3">
                  {commissionPlan.map((row) => (
                    <div
                      key={row.key}
                      className="flex items-center justify-between gap-2 rounded-xl bg-base-50 px-3 py-2 text-sm"
                    >
                      <dt className="text-base-500">{row.label}</dt>
                      <dd className="font-semibold text-brand-700">{row.rate}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-xs leading-relaxed text-base-500">
                  Rates are demonstration values and remain configurable until the company
                  approves an official plan. Commission is never paid on joining, registration,
                  or recruitment.{" "}
                  <RouteLink to="/compensation-plan" className="font-semibold text-brand-600">
                    Read the full plan
                  </RouteLink>
                  .
                </p>
              </div>

              <div className="rounded-2xl border border-base-200 bg-white p-6 shadow-soft">
                <div className="flex items-center gap-2 text-sm font-semibold text-base-900">
                  <ShieldCheck className="h-4 w-4 text-accent-600" />
                  Quick answers
                </div>
                <div className="mt-4 space-y-3">
                  {quickFaqs.map((faq, index) => (
                    <details
                      key={faq.question}
                      open={index === 0}
                      className="group rounded-xl border border-base-200 bg-base-50 p-4"
                    >
                      <summary className="cursor-pointer list-none text-sm font-semibold text-base-900">
                        {faq.question}
                      </summary>
                      <p className="mt-2 text-sm leading-relaxed text-base-600">{faq.answer}</p>
                    </details>
                  ))}
                </div>
                <RouteLink
                  to="/faq"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600"
                >
                  All frequently asked questions <ArrowRight className="h-4 w-4" />
                </RouteLink>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20">
        <Container>
          <FadeIn>
            <div className="grid gap-6 rounded-3xl border border-base-200 bg-base-50 p-8 md:grid-cols-3 md:items-center md:p-10">
              <div className="md:col-span-2">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-600">
                  Ready when you are
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-base-900 md:text-3xl">
                  Start as a customer today, or register as a distributor in a few minutes.
                </h2>
                <p className="mt-2 flex items-center gap-2 text-sm text-base-600">
                  <CheckCircle2 className="h-4 w-4 text-accent-500" />
                  Demo accounts are listed on the sign-in page so you can preview every workspace.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 md:justify-end">
                <Button as={RouteLink} to="/signup" size="lg">
                  Get started
                </Button>
                <Button as={RouteLink} to="/compensation-plan" variant="secondary" size="lg">
                  Compensation plan
                </Button>
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
};

export default HowItWorksPage;
