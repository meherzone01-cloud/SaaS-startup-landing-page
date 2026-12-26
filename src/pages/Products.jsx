import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Eye,
  Leaf,
  Minus,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Trash2
} from "lucide-react";
import Container from "../components/ui/Container.jsx";
import Badge from "../components/ui/Badge.jsx";
import Button from "../components/ui/Button.jsx";
import FadeIn from "../components/ui/FadeIn.jsx";
import PageHero from "../components/ui/PageHero.jsx";
import Panel from "../components/ui/Panel.jsx";
import PillGroup from "../components/ui/PillGroup.jsx";
import { categories } from "../data/catalog.js";
import { formatCurrency } from "../lib/format.js";
import { RouteLink, useRouter } from "../router/Router.jsx";
import { useDemoStore } from "../state/DemoStore.jsx";

const categoryByHash = {
  "health-wellness": "Health & Wellness",
  "personal-care": "Personal Care",
  "daily-essentials": "Daily Essentials"
};

const Products = () => {
  const { navigate, route } = useRouter();
  const {
    activeProducts,
    cartItems,
    cartCount,
    cartSubtotal,
    cartPV,
    cartShipping,
    cartTotal,
    addToCart,
    setCartQuantity,
    removeFromCart
  } = useDemoStore();
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const nextCategory = categoryByHash[window.location.hash.replace("#", "")];
    if (nextCategory) {
      setActiveCategory(nextCategory);
    }
  }, [route]);

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return activeProducts.filter((product) => {
      const matchesCategory = activeCategory === "All" || product.category === activeCategory;
      const matchesQuery =
        !normalizedQuery ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.description.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [activeProducts, activeCategory, query]);

  return (
    <>
      <PageHero
        eyebrow={
          <>
            <ShoppingBag className="h-3 w-3" />
            Product catalogue
          </>
        }
        title="Botanical wellness, ready for your shelf."
        description={`${activeProducts.length} considered products across Health & Wellness, Personal Care, and Daily Essentials. Every order earns Product Volume (PV) for customers and distributors.`}
      >
        <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-base-500">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-accent-500" />
            Free shipping over $75
          </span>
          <span className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-brand-500" />
            30-day happiness guarantee
          </span>
          <span className="flex items-center gap-2">
            <Leaf className="h-4 w-4 text-highlight-500" />
            Traceable botanicals
          </span>
        </div>
      </PageHero>

      <section className="pb-20 pt-12">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.6fr_0.8fr] lg:items-start">
            <div className="space-y-6">
              <div className="flex flex-col gap-4 rounded-2xl border border-base-200 bg-white p-5 shadow-soft">
                <label className="block text-sm font-medium text-base-700">
                  Search the catalogue
                  <div className="mt-2 flex items-center gap-2 rounded-xl border border-base-200 bg-base-50 px-3 py-2">
                    <Search className="h-4 w-4 text-base-400" />
                    <input
                      type="search"
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder="Search serums, greens, candles…"
                      className="w-full border-0 bg-transparent text-sm text-base-900 outline-none placeholder:text-base-400"
                    />
                  </div>
                </label>
                <PillGroup
                  options={categories}
                  value={activeCategory}
                  onChange={setActiveCategory}
                  label="Filter by category"
                />
              </div>

              <p className="text-sm text-base-500" aria-live="polite">
                Showing {filtered.length} of {activeProducts.length} products
                {activeCategory !== "All" ? ` in ${activeCategory}` : ""}
              </p>

              {filtered.length ? (
                <div className="grid gap-6 md:grid-cols-2">
                  {filtered.map((product, index) => {
                    const inCart = cartItems.find((item) => item.id === product.id);
                    return (
                      <FadeIn key={product.id} delay={index * 0.04}>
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
                          <div className="flex flex-1 flex-col gap-3 p-6">
                            <div className="flex items-center justify-between gap-3">
                              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">
                                {product.category}
                              </span>
                              <span className="rounded-full bg-accent-50 px-3 py-1 text-xs font-semibold text-accent-700">
                                {product.pv} PV
                              </span>
                            </div>
                            <div>
                              <h2 className="text-lg font-semibold text-base-900">
                                <RouteLink
                                  to={`/products/${product.id}`}
                                  className="hover:text-brand-700"
                                >
                                  {product.name}
                                </RouteLink>
                              </h2>
                              <p className="mt-1 text-sm leading-relaxed text-base-600">
                                {product.description}
                              </p>
                            </div>
                            <p className="text-xs text-base-400">{product.size}</p>
                            <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                              <div>
                                <p className="text-2xl font-semibold text-base-900">
                                  {formatCurrency(product.price)}
                                </p>
                                {inCart ? (
                                  <p className="text-xs text-base-500">
                                    {inCart.quantity} in your cart
                                  </p>
                                ) : null}
                              </div>
                              <div className="flex shrink-0 flex-wrap justify-end gap-2">
                                <Button
                                  variant="secondary"
                                  size="sm"
                                  onClick={() => navigate(`/products/${product.id}`)}
                                  aria-label={`View details for ${product.name}`}
                                >
                                  <Eye className="h-4 w-4" /> Details
                                </Button>
                                <Button
                                  size="sm"
                                  onClick={() => addToCart(product.id)}
                                  aria-label={`Add ${product.name} to cart`}
                                >
                                  <Plus className="h-4 w-4" /> Add
                                </Button>
                              </div>
                            </div>
                          </div>
                        </article>
                      </FadeIn>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-base-300 bg-white p-10 text-center shadow-soft">
                  <p className="text-base font-semibold text-base-900">
                    No products match your search
                  </p>
                  <p className="mt-1 text-sm text-base-500">
                    Try a different keyword or clear the category filter.
                  </p>
                  <Button
                    variant="secondary"
                    className="mt-5"
                    onClick={() => {
                      setQuery("");
                      setActiveCategory("All");
                    }}
                  >
                    Reset filters
                  </Button>
                </div>
              )}
            </div>

            <aside className="lg:sticky lg:top-28">
              <Panel
                title="Your cart"
                description={
                  cartCount
                    ? `${cartCount} item${cartCount === 1 ? "" : "s"} · ${cartPV} PV`
                    : "No items yet"
                }
              >
                <div className="space-y-4">
                  {cartItems.length ? (
                    <>
                      <ul className="flex flex-col gap-4">
                        {cartItems.map((item) => (
                          <li key={item.id} className="flex gap-3">
                            <img
                              src={item.image}
                              alt=""
                              className="h-16 w-16 shrink-0 rounded-xl border border-base-200 object-cover"
                              loading="lazy"
                              decoding="async"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-start justify-between gap-2">
                                <RouteLink
                                  to={`/products/${item.id}`}
                                  className="text-sm font-semibold text-base-900 hover:text-brand-700"
                                >
                                  {item.name}
                                </RouteLink>
                                <button
                                  type="button"
                                  aria-label={`Remove ${item.name} from cart`}
                                  onClick={() => removeFromCart(item.id)}
                                  className="rounded-full p-1 text-base-400 transition hover:bg-base-100 hover:text-base-700"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                              <p className="text-xs text-base-500">
                                {formatCurrency(item.price)} · {item.pv} PV each
                              </p>
                              <div className="mt-2 flex items-center justify-between">
                                <div className="flex items-center gap-2 rounded-full border border-base-200 p-1">
                                  <button
                                    type="button"
                                    aria-label={`Decrease ${item.name} quantity`}
                                    onClick={() => setCartQuantity(item.id, item.quantity - 1)}
                                    className="rounded-full p-1 text-base-600 transition hover:bg-base-100"
                                  >
                                    <Minus className="h-3 w-3" />
                                  </button>
                                  <span className="w-5 text-center text-sm font-semibold text-base-900">
                                    {item.quantity}
                                  </span>
                                  <button
                                    type="button"
                                    aria-label={`Increase ${item.name} quantity`}
                                    onClick={() => setCartQuantity(item.id, item.quantity + 1)}
                                    className="rounded-full p-1 text-base-600 transition hover:bg-base-100"
                                  >
                                    <Plus className="h-3 w-3" />
                                  </button>
                                </div>
                                <span className="text-sm font-semibold text-base-900">
                                  {formatCurrency(item.lineTotal)}
                                </span>
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>

                      <div className="space-y-2 border-t border-base-200 pt-4 text-sm">
                        <div className="flex items-center justify-between text-base-600">
                          <span>Subtotal</span>
                          <span className="font-semibold text-base-900">
                            {formatCurrency(cartSubtotal)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-base-600">
                          <span>Product volume</span>
                          <span className="font-semibold text-base-900">{cartPV} PV</span>
                        </div>
                        <div className="flex items-center justify-between text-base-600">
                          <span>Shipping</span>
                          <span className="font-semibold text-accent-600">
                            {cartShipping === 0 ? "Free" : formatCurrency(cartShipping)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between border-t border-base-100 pt-2 text-base-900">
                          <span className="font-semibold">Estimated total</span>
                          <span className="font-semibold">{formatCurrency(cartTotal)}</span>
                        </div>
                      </div>

                      <Button as={RouteLink} to="/checkout" className="w-full">
                        Proceed to demo checkout
                      </Button>
                      <Button as={RouteLink} to="/cart" variant="secondary" className="w-full">
                        Review cart
                      </Button>
                    </>
                  ) : (
                    <div className="rounded-2xl border border-dashed border-base-300 bg-base-50 p-6 text-center">
                      <p className="text-sm font-semibold text-base-900">Your cart is empty</p>
                      <p className="mt-1 text-sm text-base-500">
                        Add a product to start a demo order.
                      </p>
                    </div>
                  )}

                  <div className="border-t border-base-200 pt-5 text-sm text-base-600">
                    <p className="font-semibold text-base-900">Have a distributor link?</p>
                    <p className="mt-1">
                      Orders placed through a distributor&apos;s referral link are how
                      sales-volume commissions are earned.
                    </p>
                    <RouteLink
                      to="/business-opportunity"
                      className="mt-3 inline-flex items-center gap-1 font-semibold text-brand-600"
                    >
                      Become a distributor <ArrowUpRight className="h-4 w-4" />
                    </RouteLink>
                  </div>
                </div>
              </Panel>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
};

export default Products;
