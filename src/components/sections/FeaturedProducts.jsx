import { useState } from "react";
import { ArrowRight, Plus, ShoppingCart } from "lucide-react";
import Container from "../ui/Container.jsx";
import Button from "../ui/Button.jsx";
import FadeIn from "../ui/FadeIn.jsx";
import SectionHeading from "../ui/SectionHeading.jsx";
import { featuredProductIds } from "../../data/catalog.js";
import { formatCurrency } from "../../lib/format.js";
import { RouteLink } from "../../router/Router.jsx";
import { useDemoStore } from "../../state/DemoStore.jsx";

const FeaturedProducts = () => {
  const { activeProducts, addToCart } = useDemoStore();
  const [addedId, setAddedId] = useState(null);

  const featured = featuredProductIds
    .map((id) => activeProducts.find((product) => product.id === id))
    .filter(Boolean)
    .slice(0, 4);
  const fallback = activeProducts.slice(0, 4);
  const list = featured.length ? featured : fallback;

  const handleAdd = (product) => {
    addToCart(product.id);
    setAddedId(product.id);
    window.setTimeout(() => setAddedId((current) => (current === product.id ? null : current)), 1800);
  };

  return (
    <section id="featured-products" className="bg-base-50 py-20">
      <Container>
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              align="left"
              eyebrow="Featured products"
              title="Bestsellers for everyday rituals"
              description="Considered formulas across Health & Wellness, Personal Care, and Daily Essentials — each with clear Product Volume."
            />
            <Button as={RouteLink} to="/products" variant="secondary" className="shrink-0">
              View full catalogue <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          {list.length ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {list.map((product, index) => (
                <FadeIn key={product.id} delay={index * 0.05}>
                  <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-base-200 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-glow">
                    <RouteLink
                      to={`/products/${product.id}`}
                      className="block overflow-hidden bg-base-100"
                      aria-label={`View ${product.name} details`}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="aspect-[4/3] w-full object-cover transition duration-500 hover:scale-[1.03]"
                        loading="lazy"
                        decoding="async"
                      />
                    </RouteLink>
                    <div className="flex flex-1 flex-col gap-3 p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-600">
                          {product.category}
                        </span>
                        <span className="rounded-full bg-accent-50 px-2.5 py-1 text-xs font-semibold text-accent-700">
                          {product.pv} PV
                        </span>
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-base-900">
                          <RouteLink to={`/products/${product.id}`} className="hover:text-brand-700">
                            {product.name}
                          </RouteLink>
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-base-600">
                          {product.description}
                        </p>
                      </div>
                      <div className="mt-auto flex items-center justify-between gap-3 pt-2">
                        <span className="text-xl font-semibold text-base-900">
                          {formatCurrency(product.price)}
                        </span>
                        <Button
                          size="sm"
                          onClick={() => handleAdd(product)}
                          aria-label={`Add ${product.name} to cart`}
                        >
                          {addedId === product.id ? (
                            <>
                              <ShoppingCart className="h-4 w-4" /> Added
                            </>
                          ) : (
                            <>
                              <Plus className="h-4 w-4" /> Add
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </article>
                </FadeIn>
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-dashed border-base-300 bg-white p-10 text-center text-sm text-base-500">
              Products added by the Solenne team will appear here.
            </p>
          )}
          <p className="sr-only" aria-live="polite">
            {addedId ? "Added to cart" : ""}
          </p>
        </div>
      </Container>
    </section>
  );
};

export default FeaturedProducts;
