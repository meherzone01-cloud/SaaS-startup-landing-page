import { ArrowRight, BadgeCheck, Check } from "lucide-react";
import Container from "../ui/Container.jsx";
import Button from "../ui/Button.jsx";
import FadeIn from "../ui/FadeIn.jsx";
import { RouteLink } from "../../router/Router.jsx";
import { useDemoStore } from "../../state/DemoStore.jsx";

const benefits = [
  {
    title: "Earn on personal customer sales",
    description:
      "When customers order through your referral link, eligible product volume earns a personal commission."
  },
  {
    title: "Grow with a five-level unilevel",
    description:
      "Team volume from up to five levels contributes a sample override rate, down to 0.5%."
  },
  {
    title: "No recruitment commissions — ever",
    description:
      "Joining, registering, or enrolling a distributor never generates a commission. Products do."
  }
];

const Opportunity = () => {
  const { commissionPlan } = useDemoStore();

  return (
    <section
      id="opportunity"
      className="bg-gradient-to-b from-base-50 via-white to-base-50 py-20"
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <FadeIn>
            <div className="relative">
              <div className="surface-card rounded-3xl p-5 shadow-soft">
                <img
                  src="/images/showcase-nutrition.png"
                  alt="Solenne wellness products styled on a light surface"
                  className="aspect-[4/3] w-full rounded-2xl border border-base-200 object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="mt-4 rounded-2xl border border-base-200 bg-white p-5 shadow-soft sm:absolute sm:-bottom-10 sm:right-6 sm:mt-0 sm:w-64">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-base-500">
                  Sample plan (demo)
                </p>
                <dl className="mt-3 space-y-2 text-sm">
                  {commissionPlan.map((row) => (
                    <div key={row.key} className="flex items-center justify-between gap-3">
                      <dt className="text-base-600">{row.label}</dt>
                      <dd className="font-semibold text-base-900">{row.rate}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="flex flex-col gap-6">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-600">
                Business opportunity
              </span>
              <h2 className="font-display text-3xl font-semibold leading-tight text-base-900 text-balance md:text-4xl">
                A calm, product-first way to build income.
              </h2>
              <p className="text-base leading-relaxed text-base-600 md:text-lg">
                Solenne is designed for people who prefer honest recommendations to hard selling.
                Share products you believe in, let customers reorder at their own pace, and track
                every eligible sale in an open ledger.
              </p>
              <ul className="space-y-4">
                {benefits.map((benefit) => (
                  <li key={benefit.title} className="flex gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-50 text-accent-600">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <p className="font-semibold text-base-900">{benefit.title}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-base-600">
                        {benefit.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-4">
                <Button as={RouteLink} to="/business-opportunity" size="lg">
                  Explore the opportunity <ArrowRight className="h-4 w-4" />
                </Button>
                <Button as={RouteLink} to="/compensation-plan" variant="secondary" size="lg">
                  <BadgeCheck className="h-4 w-4" /> Compensation plan
                </Button>
              </div>
              <p className="text-xs leading-relaxed text-base-500">
                Rates shown are illustrative demo values pending company approval. No income is
                guaranteed — commissions depend on eligible product sales volume.
              </p>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
};

export default Opportunity;
