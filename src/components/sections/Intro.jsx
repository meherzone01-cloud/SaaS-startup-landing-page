import { ArrowRight, Leaf, ShieldCheck, Sparkles } from "lucide-react";
import Container from "../ui/Container.jsx";
import Button from "../ui/Button.jsx";
import FadeIn from "../ui/FadeIn.jsx";
import { collections } from "../../data/content.js";
import { RouteLink } from "../../router/Router.jsx";

const introPoints = [
  {
    icon: Leaf,
    title: "Small-batch formulations",
    description: "Three focused ranges designed for repeat customers, not one-off launches."
  },
  {
    icon: ShieldCheck,
    title: "Product-first commissions",
    description: "Every sample ledger entry is tied to eligible product sales volume."
  },
  {
    icon: Sparkles,
    title: "One calm workspace",
    description: "Orders, referral links, teams, and payouts live in one clear portal."
  }
];

const Intro = () => (
  <section id="company" className="bg-white py-20">
    <Container>
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
        <FadeIn>
          <div className="flex flex-col gap-6">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-600">
              About Solenne
            </span>
            <h2 className="font-display text-3xl font-semibold leading-tight text-base-900 text-balance md:text-4xl">
              A modern wellness house, shared person to person.
            </h2>
            <p className="text-base leading-relaxed text-base-600 md:text-lg">
              Solenne brings together considered health, personal care, and home essentials under
              one trusted roof. We believe the best recommendations travel through people —
              friends, family, and the communities they care about — which is why our model is
              built around genuine product use and transparent sales.
            </p>
            <p className="text-base leading-relaxed text-base-600">
              Customers shop directly at retail or through a distributor&apos;s personal link.
              Distributors earn only when products are sold, with every eligible sale visible
              line by line. No enrolment fees, no recruitment bonuses, no mystery numbers.
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              {introPoints.map((point) => {
                const Icon = point.icon;
                return (
                  <div
                    key={point.title}
                    className="rounded-2xl border border-base-200 bg-base-50 p-4"
                  >
                    <Icon className="h-5 w-5 text-brand-600" />
                    <p className="mt-3 text-sm font-semibold text-base-900">{point.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-base-500">
                      {point.description}
                    </p>
                  </div>
                );
              })}
            </div>
            <div className="flex flex-wrap gap-4">
              <Button as={RouteLink} to="/about">
                Our story <ArrowRight className="h-4 w-4" />
              </Button>
              <Button as={RouteLink} to="/business-opportunity" variant="secondary">
                See the opportunity
              </Button>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="relative">
            <div className="surface-card rounded-3xl p-5 shadow-soft">
              <img
                src="/images/showcase-skincare.png"
                alt="Solenne personal care range arranged on a warm neutral surface"
                className="aspect-[4/5] w-full rounded-2xl border border-base-200 object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="absolute -bottom-6 left-4 right-4 rounded-2xl border border-base-200 bg-white/95 p-4 text-sm shadow-soft backdrop-blur sm:left-8 sm:right-8">
              <p className="font-semibold text-base-900">Eight everyday essentials, three ranges</p>
              <p className="mt-1 text-xs text-base-500">
                Health &amp; Wellness · Personal Care · Daily Essentials
              </p>
            </div>
          </div>
        </FadeIn>
      </div>

      <div className="mt-24 grid gap-6 lg:grid-cols-3">
        {collections.map((collection, index) => (
          <FadeIn key={collection.title} delay={index * 0.08}>
            <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-base-200 bg-white shadow-soft">
              <img
                src={collection.image}
                alt={collection.title}
                className="h-48 w-full object-cover"
                loading="lazy"
                decoding="async"
              />
              <div className="flex flex-1 flex-col gap-3 p-6">
                <h3 className="text-lg font-semibold text-base-900">{collection.title}</h3>
                <p className="text-sm leading-relaxed text-base-600">{collection.description}</p>
                <RouteLink
                  to="/products"
                  className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-brand-600"
                >
                  Explore the range <ArrowRight className="h-4 w-4" />
                </RouteLink>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </Container>
  </section>
);

export default Intro;
