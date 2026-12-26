import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Users
} from "lucide-react";
import Container from "../components/ui/Container.jsx";
import Button from "../components/ui/Button.jsx";
import FadeIn from "../components/ui/FadeIn.jsx";
import PageHero from "../components/ui/PageHero.jsx";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import Pricing from "../components/sections/Pricing.jsx";
import CTA from "../components/sections/CTA.jsx";
import { platformHighlights } from "../data/content.js";
import { RouteLink } from "../router/Router.jsx";
import { useDemoStore } from "../state/DemoStore.jsx";

const audiences = [
  {
    icon: HeartHandshake,
    title: "Wellness advocates",
    description:
      "You already share favourite products with friends and family. Make those recommendations work for you."
  },
  {
    icon: Users,
    title: "Community builders",
    description:
      "You run a studio, salon, or local group and want a trusted range to offer without adding stock headaches."
  },
  {
    icon: BriefcaseBusiness,
    title: "Flexible earners",
    description:
      "You want a calm, part-time income stream alongside study, caring responsibilities, or a full-time role."
  }
];

const earningSteps = [
  {
    title: "Share your personal link",
    description: "Every customer who shops through your link is connected to your partner ID."
  },
  {
    title: "Customers order products",
    description:
      "Eligible product volume is recorded on the order. Joining or enrolment is never commissionable."
  },
  {
    title: "Track and withdraw",
    description:
      "Each commission line appears in your ledger, clears after the guarantee window, and can be requested for withdrawal."
  }
];

const BusinessOpportunity = () => {
  const { commissionPlan } = useDemoStore();

  return (
    <>
      <PageHero
        eyebrow={
          <>
            <Sparkles className="h-3 w-3" />
            Business opportunity
          </>
        }
        title="Turn everyday recommendations into a product-first business."
        description="Share wellness products you genuinely use, earn on eligible product sales volume, and keep every number visible in an open ledger. No recruitment bonuses — ever."
        actions={
          <>
            <Button as={RouteLink} to="/signup" size="lg">
              Register as a distributor <ArrowRight className="h-4 w-4" />
            </Button>
            <Button as={RouteLink} to="/compensation-plan" variant="secondary" size="lg">
              See the compensation plan
            </Button>
          </>
        }
      />

      <section className="bg-white py-20">
        <Container>
          <div className="flex flex-col gap-12">
            <SectionHeading
              eyebrow="Who it's for"
              title="A good fit if you prefer honesty to hard selling"
              description="Solenne partners come from all walks of life. What they share is a belief that the product should do the talking."
            />
            <div className="grid gap-6 lg:grid-cols-3">
              {audiences.map((audience, index) => {
                const Icon = audience.icon;
                return (
                  <FadeIn key={audience.title} delay={index * 0.08}>
                    <div className="flex h-full flex-col gap-4 rounded-2xl border border-base-200 bg-white p-6 shadow-soft">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="text-lg font-semibold text-base-900">{audience.title}</h3>
                      <p className="text-sm leading-relaxed text-base-600">
                        {audience.description}
                      </p>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-base-50 py-20">
        <Container>
          <div className="flex flex-col gap-12">
            <SectionHeading
              eyebrow="What you get"
              title="Everything you need to share with confidence"
              description="Referral links, team view, commission ledger, verification, and withdrawals live in one calm workspace."
            />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {platformHighlights.map((item, index) => {
                const Icon = item.icon;
                return (
                  <FadeIn key={item.title} delay={index * 0.05}>
                    <div className="flex h-full flex-col gap-4 rounded-2xl border border-base-200 bg-white p-6 shadow-soft">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-50 text-accent-600">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-lg font-semibold text-base-900">{item.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-base-600">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-start">
            <div className="space-y-8">
              <SectionHeading
                align="left"
                eyebrow="How you earn"
                title="Three steps, built on real product sales"
                description="A simple path from sharing your link to tracking your first cleared commission."
              />
              <ol className="space-y-4">
                {earningSteps.map((step, index) => (
                  <li
                    key={step.title}
                    className="flex gap-4 rounded-2xl border border-base-200 bg-white p-5 shadow-soft"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="font-semibold text-base-900">{step.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-base-600">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <FadeIn delay={0.1}>
              <div className="rounded-2xl border border-base-200 bg-base-50 p-6 shadow-soft">
                <div className="flex items-center gap-2 text-sm font-semibold text-base-900">
                  <BadgeCheck className="h-4 w-4 text-brand-600" />
                  Sample unilevel rates (demo)
                </div>
                <dl className="mt-4 space-y-2.5 text-sm">
                  {commissionPlan.map((row) => (
                    <div
                      key={row.key}
                      className="flex items-center justify-between gap-3 rounded-xl bg-white px-4 py-2.5"
                    >
                      <dt className="text-base-600">{row.label}</dt>
                      <dd className="font-semibold text-brand-700">{row.rate}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-xs leading-relaxed text-base-500">
                  Rates shown are configuration values for this demo and are not an approved
                  official plan. Overrides are paid only on eligible product sales volume. Joining,
                  registering, or enrolling a distributor never generates a commission.
                </p>
                <Button as={RouteLink} to="/compensation-plan" variant="secondary" className="mt-4 w-full">
                  Read the full demo plan <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      <Pricing />

      <section className="bg-base-50 py-20">
        <Container>
          <FadeIn>
            <div className="grid gap-8 rounded-3xl border border-base-800 bg-base-900 p-8 text-white shadow-soft md:p-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-base-200">
                  <ShieldCheck className="h-4 w-4 text-accent-300" />
                  Honest expectations
                </div>
                <h2 className="font-display text-2xl font-semibold md:text-3xl">
                  We would rather be clear than convincing.
                </h2>
                <ul className="space-y-2 text-sm text-base-200">
                  <li>• No income is guaranteed. Results depend on your own product sales.</li>
                  <li>• No commissions are paid for recruiting, joining, or registration.</li>
                  <li>• Demo figures are illustrative and do not represent typical earnings.</li>
                  <li>• No legal compliance or official program approval is claimed in this demo.</li>
                </ul>
              </div>
              <div className="flex flex-wrap gap-4 lg:justify-end">
                <Button as={RouteLink} to="/signup" size="lg" className="focus-visible:ring-offset-base-900">
                  Become a distributor
                </Button>
                <Button
                  as={RouteLink}
                  to="/compensation-plan#income-disclosure"
                  variant="ghost"
                  size="lg"
                  className="border border-white/20 text-white hover:bg-white/10 focus-visible:ring-offset-base-900"
                >
                  Income disclosure
                </Button>
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>

      <CTA />
    </>
  );
};

export default BusinessOpportunity;
