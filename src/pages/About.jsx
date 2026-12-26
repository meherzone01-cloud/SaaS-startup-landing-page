import {
  ArrowRight,
  FlaskConical,
  HeartHandshake,
  Leaf,
  Network,
  PackageCheck,
  ReceiptText,
  ShieldCheck,
  Sprout,
  Users
} from "lucide-react";
import Container from "../components/ui/Container.jsx";
import Button from "../components/ui/Button.jsx";
import FadeIn from "../components/ui/FadeIn.jsx";
import PageHero from "../components/ui/PageHero.jsx";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import { companyStats, trustBadges } from "../data/content.js";
import { RouteLink } from "../router/Router.jsx";

const values = [
  {
    icon: HeartHandshake,
    title: "Recommendations with integrity",
    description:
      "Products are shared because they are genuinely used and loved — never with pressure or exaggerated claims."
  },
  {
    icon: ReceiptText,
    title: "Open books",
    description:
      "Commission rates, order volume, and ledger entries are visible to every distributor at any time."
  },
  {
    icon: Network,
    title: "Community over volume-chasing",
    description:
      "Our unilevel structure is built to reward consistent retail sales and steady support, not rapid recruitment."
  },
  {
    icon: Users,
    title: "Education at the centre",
    description:
      "New partners start with product training, sharing guidelines, and one-to-one onboarding."
  },
  {
    icon: ShieldCheck,
    title: "Compliance by design",
    description:
      "Verification, honest claims, and an income disclosure sit at the core of every account and payout."
  },
  {
    icon: Sprout,
    title: "Lighter footprint",
    description:
      "Recyclable packaging, refillable formats, and carbon-neutral shipping are built into how we plan growth."
  }
];

const standards = [
  {
    icon: FlaskConical,
    title: "Formulated with care",
    description:
      "Every batch is made in GMP-certified partner labs with full ingredient traceability and third-party testing."
  },
  {
    icon: Leaf,
    title: "Botanically led",
    description:
      "Plant actives, gentle preservatives, and vegan recipes are chosen for efficacy and everyday tolerance."
  },
  {
    icon: PackageCheck,
    title: "Designed to be reordered",
    description:
      "Refillable formats and recyclable glass and paper packaging keep repeat rituals feeling considered."
  }
];

const About = () => (
  <>
    <PageHero
      eyebrow="About Solenne"
      title="Wellness built on trust, shared person to person."
      description="Solenne is a modern direct selling collective for premium health, personal care, and daily essentials. We pair considered products with an honest, product-first way to share them."
      actions={
        <>
          <Button as={RouteLink} to="/products" size="lg">
            Explore products <ArrowRight className="h-4 w-4" />
          </Button>
          <Button as={RouteLink} to="/business-opportunity" variant="secondary" size="lg">
            Business opportunity
          </Button>
        </>
      }
    />

    <section className="bg-white py-20">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
          <FadeIn>
            <div className="space-y-5">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-600">
                Our story
              </span>
              <h2 className="font-display text-3xl font-semibold text-base-900 text-balance md:text-4xl">
                A small idea, shared across twenty-four neighbourhoods and counting.
              </h2>
              <p className="text-base leading-relaxed text-base-600 md:text-lg">
                Solenne began with three everyday essentials and a simple frustration: wellness
                products were either confusing to trust or hard to share. We set out to build a
                house where every formula is clearly explained, every recommendation is welcome,
                and every distributor can see exactly how their income is calculated.
              </p>
              <p className="text-base leading-relaxed text-base-600">
                Today our partners share products across fourteen countries. Some share with a
                small circle of friends and family; others have built a steady, flexible business.
                What connects them is the same principle: income comes from real product sales,
                never from recruiting.
              </p>
              <p className="text-xs leading-relaxed text-base-500">
                Company figures on this page are illustrative demo content for the Solenne
                demonstration website.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="surface-card rounded-3xl p-5 shadow-soft">
              <img
                src="/images/showcase-aroma.png"
                alt="Solenne home and aroma products arranged on a light textured surface"
                className="aspect-[4/3] w-full rounded-2xl border border-base-200 object-cover"
                loading="lazy"
                decoding="async"
              />
              <div className="mt-5 grid grid-cols-2 gap-4">
                {companyStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-base-200 bg-white p-4 shadow-inner-soft"
                  >
                    <p className="text-sm text-base-500">{stat.label}</p>
                    <p className="mt-1 text-2xl font-semibold text-base-900">{stat.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>

    <section className="bg-base-50 py-20">
      <Container>
        <div className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="What we stand for"
            title="Six values we design every decision around"
            description="From formulations to payout rules, these principles shape how Solenne grows."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <FadeIn key={value.title} delay={index * 0.05}>
                  <div className="flex h-full flex-col gap-4 rounded-2xl border border-base-200 bg-white p-6 shadow-soft">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-lg font-semibold text-base-900">{value.title}</h3>
                    <p className="text-sm leading-relaxed text-base-600">{value.description}</p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </Container>
    </section>

    <section id="standards" className="scroll-mt-24 bg-white py-20">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionHeading
            align="left"
            eyebrow="Product standards"
            title="Clean formulations, verified at every step"
            description="Our standards team reviews every formula, supplier, and batch before a product reaches your shelf."
          />
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
              {standards.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-base-200 bg-base-50 p-5"
                  >
                    <Icon className="h-5 w-5 text-brand-600" />
                    <h3 className="mt-3 text-sm font-semibold text-base-900">{item.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-base-500">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
            <div className="rounded-2xl border border-base-200 bg-white p-6 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-base-400">
                Standards at a glance
              </p>
              <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold text-base-600">
                {trustBadges.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-base-200 bg-base-50 px-4 py-2"
                  >
                    {badge}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-base-500">
                Product claims in this demo are sample content and are not medical advice. A live
                business would publish tested, market-specific product information.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>

    <section className="bg-white pb-20">
      <Container>
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl border border-base-800 bg-base-900 p-10 text-white shadow-soft md:p-12">
            <div
              className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-brand-500/30 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-200">
                  Join the collective
                </p>
                <h2 className="font-display text-3xl font-semibold text-white">
                  Shop the range, or share it with your community.
                </h2>
                <p className="text-base text-base-200">
                  Explore the catalogue as a customer, or learn how product-first commissions
                  work for distributors.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Button as={RouteLink} to="/products" size="lg" className="focus-visible:ring-offset-base-900">
                  Shop products
                </Button>
                <Button
                  as={RouteLink}
                  to="/business-opportunity"
                  variant="ghost"
                  size="lg"
                  className="border border-white/20 text-white hover:bg-white/10 focus-visible:ring-offset-base-900"
                >
                  Become a distributor
                </Button>
              </div>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  </>
);

export default About;
