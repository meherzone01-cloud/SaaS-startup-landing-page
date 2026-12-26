import { collections } from "../../data/content.js";
import Container from "../ui/Container.jsx";
import FadeIn from "../ui/FadeIn.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";

const Showcase = () => (
  <section id="collections" className="bg-gradient-to-b from-white via-base-50 to-white py-20">
    <Container>
      <div className="flex flex-col gap-12">
        <SectionHeading
          eyebrow="Collections"
          title="Three ranges, one considered ritual"
          description="Botanical skincare, daily nutrition, and home aroma — each product designed for repeat customers."
        />
        <div className="grid gap-8 lg:grid-cols-3">
          {collections.map((item, index) => (
            <FadeIn key={item.title} delay={index * 0.1}>
              <div className="flex h-full flex-col gap-5 rounded-2xl border border-base-200 bg-white p-6 shadow-soft">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-44 w-full rounded-xl border border-base-200 object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div>
                  <h3 className="text-lg font-semibold text-base-900">{item.title}</h3>
                  <p className="text-sm text-base-600">{item.description}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </Container>
  </section>
);

export default Showcase;
