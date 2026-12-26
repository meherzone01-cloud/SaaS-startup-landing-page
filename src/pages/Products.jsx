import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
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
import Notice from "../components/ui/Notice.jsx";
import Panel from "../components/ui/Panel.jsx";
import { categories, products } from "../data/catalog.js";
import { formatCurrency } from "../lib/format.js";
import { RouteLink } from "../router/Router.jsx";

const Products = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [bag, setBag] = useState({});
  const [orderPlaced, setOrderPlaced] = useState(false);

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All" || product.category === activeCategory;
      const matchesQuery =
        !normalizedQuery ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.description.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  const bagItems = products
    .filter((product) => bag[product.id])
    .map((product) => ({ ...product, quantity: bag[product.id] }));
  const itemCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = bagItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalPV = bagItems.reduce((sum, item) => sum + item.pv * item.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= 75 ? 0 : 6;
  const totalDue = subtotal + shipping;

  const addToBag = (id) => {
    setOrderPlaced(false);
    setBag((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const updateQuantity = (id, delta) => {
    setOrderPlaced(false);
    setBag((prev) => {
      const nextQuantity = (prev[id] || 0) + delta;
      if (nextQuantity <= 0) {
        const { [id]: _removed, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: nextQuantity };
    });
  };

  const removeFromBag = (id) => {
    setOrderPlaced(false);
    setBag((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const handleCheckout = () => {
    if (itemCount === 0) {
      return;
    }
    setBag({});
    setOrderPlaced(true);
  };

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-base-50 to-base-100 pb-16 pt-16">
        <div className="absolute inset-0 bg-grid opacity-60" />
        <Container className="relative">
          <FadeIn>
            <div className="flex max-w-3xl flex-col items-start gap-6">
              <Badge>
                <ShoppingBag className="h-3 w-3" />
                Product catalogue
              </Badge>
              <h1 className="font-display text-4xl font-semibold leading-tight text-base-900 md:text-5xl">
                Botanical wellness, ready for your shelf.
              </h1>
              <p className="text-lg text-base-600">
                Eight considered products across skincare, nutrition, and home aroma. Every
                order earns Product Volume (PV) for customers and distributors.
              </p>
              <div className="flex flex-wrap items-center gap-6 text-sm text-base-500">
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
            </div>
          </FadeIn>
        </Container>
      </section>

      <section className="pb-20">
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
                <div
                  className="flex flex-wrap gap-2"
                  role="group"
                  aria-label="Filter by category"
                >
                  {categories.map((category) => {
                    const active = category === activeCategory;
                    return (
                      <button
                        key={category}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setActiveCategory(category)}
                        className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                          active
                            ? "border-brand-600 bg-brand-600 text-white"
                            : "border-base-200 bg-white text-base-600 hover:border-brand-300 hover:text-brand-700"
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </div>

              {filtered.length ? (
                <div className="grid gap-6 md:grid-cols-2">
                  {filtered.map((product, index) => (
                    <FadeIn key={product.id} delay={index * 0.04}>
                      <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-base-200 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-glow">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="aspect-[4/3] w-full object-cover"
                          loading="lazy"
                          decoding="async"
                        />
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
                              {product.name}
                            </h2>
                            <p className="mt-1 text-sm text-base-600">{product.description}</p>
                          </div>
                          <p className="text-xs text-base-400">{product.size}</p>
                          <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                            <div>
                              <p className="text-2xl font-semibold text-base-900">
                                {formatCurrency(product.price)}
                              </p>
                              {bag[product.id] ? (
                                <p className="text-xs text-base-500">
                                  {bag[product.id]} in your bag
                                </p>
                              ) : null}
                            </div>
                            <Button
                              onClick={() => addToBag(product.id)}
                              className="shrink-0"
                              aria-label={`Add ${product.name} to bag`}
                            >
                              <Plus className="h-4 w-4" /> Add to bag
                            </Button>
                          </div>
                        </div>
                      </article>
                    </FadeIn>
                  ))}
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
                title="Your bag"
                description={
                  itemCount
                    ? `${itemCount} item${itemCount === 1 ? "" : "s"} · ${totalPV} PV`
                    : "No items yet"
                }
              >
                <div className="space-y-4">
                  {orderPlaced ? (
                    <Notice title="Order request received (demo)">
                      No payment was taken. Browse on, or sign in to preview the customer
                      dashboard.
                    </Notice>
                  ) : null}

                  {bagItems.length ? (
                    <>
                      <ul className="flex flex-col gap-4">
                        {bagItems.map((item) => (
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
                                <p className="text-sm font-semibold text-base-900">
                                  {item.name}
                                </p>
                                <button
                                  type="button"
                                  aria-label={`Remove ${item.name} from bag`}
                                  onClick={() => removeFromBag(item.id)}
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
                                    onClick={() => updateQuantity(item.id, -1)}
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
                                    onClick={() => updateQuantity(item.id, 1)}
                                    className="rounded-full p-1 text-base-600 transition hover:bg-base-100"
                                  >
                                    <Plus className="h-3 w-3" />
                                  </button>
                                </div>
                                <span className="text-sm font-semibold text-base-900">
                                  {formatCurrency(item.price * item.quantity)}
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
                            {formatCurrency(subtotal)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-base-600">
                          <span>Product volume</span>
                          <span className="font-semibold text-base-900">{totalPV} PV</span>
                        </div>
                        <div className="flex items-center justify-between text-base-600">
                          <span>Shipping</span>
                          <span className="font-semibold text-accent-600">
                            {shipping === 0 ? "Free" : formatCurrency(shipping)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between border-t border-base-100 pt-2 text-base-900">
                          <span className="font-semibold">Estimated total</span>
                          <span className="font-semibold">{formatCurrency(totalDue)}</span>
                        </div>
                      </div>

                      <Button className="w-full" onClick={handleCheckout}>
                        Checkout (demo)
                      </Button>
                      <p className="text-xs text-base-500">
                        Demo checkout: no payment details are collected and no order is created.
                      </p>
                    </>
                  ) : (
                    <div className="rounded-2xl border border-dashed border-base-300 bg-base-50 p-6 text-center">
                      <p className="text-sm font-semibold text-base-900">Your bag is empty</p>
                      <p className="mt-1 text-sm text-base-500">
                        Add a product to see how the demo bag works.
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
                      to="/signup"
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
