import { useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Leaf,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Truck
} from "lucide-react";
import Container from "../components/ui/Container.jsx";
import Button from "../components/ui/Button.jsx";
import FadeIn from "../components/ui/FadeIn.jsx";
import Panel from "../components/ui/Panel.jsx";
import { Alert } from "../components/ui/Field.jsx";
import { formatCurrency } from "../lib/format.js";
import { RouteLink, useRouter } from "../router/Router.jsx";
import { useDemoStore } from "../state/DemoStore.jsx";

const ProductDetail = ({ productId }) => {
  const { navigate } = useRouter();
  const { activeProducts, addToCart, cartCount } = useDemoStore();
  const product = activeProducts.find((entry) => entry.id === productId);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setQuantity(1);
    setAdded(false);
  }, [productId]);

  if (!product) {
    return (
      <section className="py-20">
        <Container>
          <div className="mx-auto max-w-xl rounded-2xl border border-dashed border-base-300 bg-white p-10 text-center shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-600">
              Product unavailable
            </p>
            <h1 className="mt-3 font-display text-2xl font-semibold text-base-900">
              We couldn&apos;t find that product
            </h1>
            <p className="mt-2 text-sm text-base-600">
              It may have been removed or renamed by the Solenne team. Browse the full catalogue
              to discover the current range.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button as={RouteLink} to="/products">
                Back to catalogue
              </Button>
              <Button as={RouteLink} to="/cart" variant="secondary">
                View cart ({cartCount})
              </Button>
            </div>
          </div>
        </Container>
      </section>
    );
  }

  const related = [
    ...activeProducts.filter(
      (entry) => entry.id !== product.id && entry.category === product.category
    ),
    ...activeProducts.filter(
      (entry) => entry.id !== product.id && entry.category !== product.category
    )
  ].slice(0, 3);

  const handleAdd = (goToCheckout = false) => {
    addToCart(product.id, quantity);
    setAdded(true);
    if (goToCheckout) {
      navigate("/checkout");
    }
  };

  return (
    <>
      <div className="border-b border-base-200/70 bg-white">
        <Container className="flex flex-wrap items-center gap-2 py-4 text-sm text-base-500">
          <RouteLink to="/" className="transition hover:text-base-900">
            Home
          </RouteLink>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <RouteLink to="/products" className="transition hover:text-base-900">
            Products
          </RouteLink>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span aria-current="page" className="font-medium text-base-900">
            {product.name}
          </span>
        </Container>
      </div>

      <section className="bg-gradient-to-b from-white via-base-50 to-white py-12 md:py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <FadeIn>
              <div className="surface-card overflow-hidden rounded-3xl p-4 shadow-soft">
                <img
                  src={product.image}
                  alt={product.name}
                  className="aspect-square w-full rounded-2xl border border-base-200 object-cover"
                  loading="eager"
                  decoding="async"
                />
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {[
                  { icon: Truck, label: "Free shipping over $75" },
                  { icon: ShieldCheck, label: "30-day happiness guarantee" },
                  { icon: Leaf, label: "Traceable botanicals" }
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-2 rounded-2xl border border-base-200 bg-white px-3 py-2.5 text-xs font-medium text-base-600 shadow-soft"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-brand-500" />
                      {item.label}
                    </div>
                  );
                })}
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">
                    {product.category}
                  </span>
                  <span className="rounded-full bg-accent-50 px-3 py-1 text-xs font-semibold text-accent-700">
                    {product.pv} PV per unit
                  </span>
                </div>

                <div>
                  <h1 className="font-display text-3xl font-semibold leading-tight text-base-900 md:text-4xl">
                    {product.name}
                  </h1>
                  <p className="mt-1 text-sm text-base-500">{product.size}</p>
                  <p className="mt-4 text-base leading-relaxed text-base-600 md:text-lg">
                    {product.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-end gap-3">
                  <span className="text-4xl font-semibold text-base-900">
                    {formatCurrency(product.price)}
                  </span>
                  <span className="pb-1 text-sm text-base-500">
                    or {formatCurrency(product.price * quantity)} for {quantity}{" "}
                    {quantity === 1 ? "unit" : "units"}
                  </span>
                </div>

                {product.highlights?.length ? (
                  <ul className="grid gap-2.5 sm:grid-cols-2">
                    {product.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2 text-sm text-base-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                ) : null}

                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-3 rounded-full border border-base-200 bg-white p-1.5">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                      className="rounded-full p-2 text-base-600 transition hover:bg-base-100"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-6 text-center text-sm font-semibold text-base-900" aria-live="polite">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => setQuantity((prev) => Math.min(50, prev + 1))}
                      className="rounded-full p-2 text-base-600 transition hover:bg-base-100"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <Button size="lg" onClick={() => handleAdd(false)}>
                    <Plus className="h-4 w-4" /> Add to cart
                  </Button>
                  <Button variant="secondary" size="lg" onClick={() => handleAdd(true)}>
                    Buy now (demo) <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>

                {added ? (
                  <Alert tone="success">
                    <span className="font-semibold">{quantity} × {product.name} added to your cart.</span>{" "}
                    <RouteLink to="/cart" className="font-semibold underline underline-offset-4">
                      Review cart
                    </RouteLink>
                  </Alert>
                ) : null}

                <p className="text-xs leading-relaxed text-base-500">
                  Demo product page — orders are simulated and no payment is collected. Product
                  Volume (PV) is the only base used to calculate sample commissions.
                </p>
              </div>
            </FadeIn>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            <Panel title="How to use" description="A simple everyday ritual">
              <p className="text-sm leading-relaxed text-base-600">
                {product.howToUse || "Use as directed on the product label."}
              </p>
            </Panel>
            <Panel title="Ingredients" description="Full transparency">
              <p className="text-sm leading-relaxed text-base-600">
                {product.ingredients || "Ingredient details will be published by the Solenne team."}
              </p>
            </Panel>
            <Panel title="Shipping & returns" description="Demo storefront policy">
              <p className="text-sm leading-relaxed text-base-600">
                Free standard shipping on orders over $75, otherwise $6. Our 30-day happiness
                guarantee applies to eligible items.{" "}
                <RouteLink to="/refund-policy" className="font-semibold text-brand-600">
                  Read the policy
                </RouteLink>
                .
              </p>
            </Panel>
          </div>

          {related.length ? (
            <div className="mt-16">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-600">
                    Complete the ritual
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-base-900">
                    You may also like
                  </h2>
                </div>
                <RouteLink
                  to="/products"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600"
                >
                  Full catalogue <ArrowRight className="h-4 w-4" />
                </RouteLink>
              </div>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <article
                    key={item.id}
                    className="flex h-full flex-col overflow-hidden rounded-2xl border border-base-200 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-glow"
                  >
                    <RouteLink to={`/products/${item.id}`} className="block bg-base-100">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="aspect-[4/3] w-full object-cover"
                        loading="lazy"
                        decoding="async"
                      />
                    </RouteLink>
                    <div className="flex flex-1 flex-col gap-2 p-5">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-600">
                        {item.category}
                      </span>
                      <h3 className="text-base font-semibold text-base-900">
                        <RouteLink to={`/products/${item.id}`} className="hover:text-brand-700">
                          {item.name}
                        </RouteLink>
                      </h3>
                      <p className="text-sm text-base-600">{formatCurrency(item.price)} · {item.pv} PV</p>
                      <Button
                        size="sm"
                        variant="secondary"
                        className="mt-3 w-fit"
                        onClick={() => addToCart(item.id)}
                      >
                        <ShoppingCart className="h-4 w-4" /> Add to cart
                      </Button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ) : null}
        </Container>
      </section>
    </>
  );
};

export default ProductDetail;
