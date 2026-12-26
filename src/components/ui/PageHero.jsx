import Badge from "./Badge.jsx";
import Container from "./Container.jsx";
import FadeIn from "./FadeIn.jsx";

const PageHero = ({ eyebrow, title, description, actions, children }) => (
  <section className="relative overflow-hidden border-b border-base-200/70 bg-gradient-to-b from-white via-base-50 to-base-100 pb-16 pt-16">
    <div className="absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
    <Container className="relative">
      <FadeIn>
        <div className="flex max-w-3xl flex-col items-start gap-5">
          {eyebrow ? <Badge>{eyebrow}</Badge> : null}
          <h1 className="font-display text-4xl font-semibold leading-tight text-base-900 text-balance md:text-5xl">
            {title}
          </h1>
          {description ? (
            <p className="text-lg leading-relaxed text-base-600 text-pretty">{description}</p>
          ) : null}
          {actions ? <div className="flex flex-wrap items-center gap-4">{actions}</div> : null}
        </div>
      </FadeIn>
      {children}
    </Container>
  </section>
);

export default PageHero;
