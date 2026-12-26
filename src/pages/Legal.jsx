import { ArrowRight, FileText, Info } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import Container from "../components/ui/Container.jsx";
import FadeIn from "../components/ui/FadeIn.jsx";
import PageHero from "../components/ui/PageHero.jsx";
import { legalDocs } from "../data/legal.js";
import { RouteLink } from "../router/Router.jsx";

const Legal = ({ docKey = "privacy" }) => {
  const doc = legalDocs[docKey];

  if (!doc) {
    return null;
  }

  return (
    <>
      <PageHero
        eyebrow={doc.eyebrow}
        title={doc.title}
        description={doc.intro}
      >
        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-base-200 bg-white px-4 py-1.5 text-xs font-semibold text-base-500">
          <FileText className="h-3.5 w-3.5 text-brand-500" />
          Last updated {doc.updated}
        </div>
      </PageHero>

      <section className="bg-white py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[240px_1fr] lg:items-start">
            <aside className="lg:sticky lg:top-28">
              <div className="rounded-2xl border border-base-200 bg-base-50 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-base-400">
                  On this page
                </p>
                <nav aria-label={`${doc.title} sections`} className="mt-3 space-y-2 text-sm">
                  {doc.sections.map((section, index) => (
                    <a
                      key={section.heading}
                      href={`#section-${index + 1}`}
                      className="block text-base-600 transition hover:text-brand-700"
                    >
                      {section.heading}
                    </a>
                  ))}
                </nav>
                <div className="mt-5 border-t border-base-200 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-base-400">
                    Other policies
                  </p>
                  <div className="mt-3 flex flex-col gap-2 text-sm">
                    {Object.entries(legalDocs)
                      .filter(([key]) => key !== docKey)
                      .map(([key, item]) => (
                        <RouteLink
                          key={key}
                          to={
                            key === "privacy"
                              ? "/privacy-policy"
                              : key === "terms"
                                ? "/terms"
                                : "/refund-policy"
                          }
                          className="font-medium text-brand-600 transition hover:text-brand-700"
                        >
                          {item.title}
                        </RouteLink>
                      ))}
                  </div>
                </div>
              </div>
            </aside>

            <div className="min-w-0 space-y-8">
              <div className="flex items-start gap-3 rounded-2xl border border-brand-200 bg-brand-50 px-4 py-3 text-sm text-brand-700">
                <Info className="mt-0.5 h-4 w-4 shrink-0" />
                <p>{doc.notice}</p>
              </div>

              {doc.sections.map((section, index) => (
                <FadeIn key={section.heading}>
                  <section
                    id={`section-${index + 1}`}
                    className="scroll-mt-28 rounded-2xl border border-base-200 bg-white p-6 shadow-soft md:p-8"
                  >
                    <h2 className="font-display text-xl font-semibold text-base-900">
                      {section.heading}
                    </h2>
                    {section.paragraphs?.map((paragraph) => (
                      <p key={paragraph} className="mt-3 text-sm leading-relaxed text-base-600">
                        {paragraph}
                      </p>
                    ))}
                    {section.bullets?.length ? (
                      <ul className="mt-4 space-y-2">
                        {section.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-base-600"
                          >
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500"
                              aria-hidden="true"
                            />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </section>
                </FadeIn>
              ))}

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-base-200 pt-6">
                <p className="text-xs text-base-500">
                  Questions about this policy? Email hello@solenne.example.
                </p>
                <Button as={RouteLink} to="/contact" variant="secondary">
                  Contact us <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default Legal;
