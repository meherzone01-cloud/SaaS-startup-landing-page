import { ArrowRight, MessageCircleQuestion } from "lucide-react";
import Container from "../components/ui/Container.jsx";
import Button from "../components/ui/Button.jsx";
import FadeIn from "../components/ui/FadeIn.jsx";
import PageHero from "../components/ui/PageHero.jsx";
import FAQ from "../components/sections/FAQ.jsx";
import { RouteLink } from "../router/Router.jsx";

const FaqPage = () => (
  <>
    <PageHero
      eyebrow="Frequently asked questions"
      title="Answers to common questions."
      description="Everything you need to know about ordering products, how the demo compensation plan works, and how distributor accounts and withdrawals operate."
    />
    <FAQ />
    <section className="bg-base-50 pb-20">
      <Container>
        <FadeIn>
          <div className="flex flex-col gap-6 rounded-3xl border border-base-200 bg-white p-8 shadow-soft md:flex-row md:items-center md:justify-between md:p-10">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                <MessageCircleQuestion className="h-6 w-6" />
              </span>
              <div>
                <h2 className="font-display text-2xl font-semibold text-base-900">
                  Still have a question?
                </h2>
                <p className="mt-1 text-sm text-base-600">
                  Our team is happy to help with products, orders, or the distributor opportunity.
                </p>
              </div>
            </div>
            <Button as={RouteLink} to="/contact" size="lg" className="shrink-0">
              Contact us <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </FadeIn>
      </Container>
    </section>
  </>
);

export default FaqPage;
