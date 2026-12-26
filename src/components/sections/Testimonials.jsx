import { Star } from "lucide-react";
import { testimonials } from "../../data/content.js";
import Container from "../ui/Container.jsx";
import FadeIn from "../ui/FadeIn.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";

const Testimonials = () => (
  <section id="testimonials" className="bg-base-50 py-20">
    <Container>
      <div className="flex flex-col gap-10">
        <div className="flex flex-col items-center gap-4">
          <SectionHeading
            eyebrow="Demo stories"
            title="Illustrative routines, clearly labelled demo content"
            description="The stories below are fictional demonstration content for layout purposes only. They are not real customers, and they are not typical results or income claims."
          />
          <span className="inline-flex items-center gap-2 rounded-full border border-base-200 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-base-500">
            Clearly labelled demo content
          </span>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <FadeIn key={testimonial.name} delay={index * 0.1}>
              <article className="flex h-full flex-col gap-6 rounded-2xl border border-base-200 bg-white p-6 shadow-soft">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex gap-1 text-highlight-500" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star
                        key={`${testimonial.name}-${starIndex}`}
                        className="h-4 w-4 fill-current"
                      />
                    ))}
                  </div>
                  <span className="rounded-full bg-base-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-base-500">
                    Demo story
                  </span>
                </div>
                <p className="text-base leading-relaxed text-base-700">“{testimonial.quote}”</p>
                <div className="mt-auto flex items-center gap-4">
                  <img
                    src={testimonial.avatar}
                    alt=""
                    className="h-12 w-12 rounded-full border border-base-200"
                    loading="lazy"
                    decoding="async"
                  />
                  <div>
                    <p className="text-sm font-semibold text-base-900">{testimonial.name}</p>
                    <p className="text-xs text-base-500">{testimonial.role}</p>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </Container>
  </section>
);

export default Testimonials;
