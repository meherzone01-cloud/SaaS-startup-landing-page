import { ArrowRight, Minus, Plus, ShoppingBag, ShoppingCart, Trash2, Truck } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import Container from "../components/ui/Container.jsx";
import PageHero from "../components/ui/PageHero.jsx";
import Panel from "../components/ui/Panel.jsx";
import { formatCurrency } from "../lib/format.js";
import { RouteLink } from "../router/Router.jsx";
import { useDemoStore } from "../state/DemoStore.jsx";

const FREE_SHIPPING_FROM = 75;

const Cart = () => {
  const {
    cartItems,
    cartCount,
    cartSubtotal,
    cartPV,
    cartShipping,
    cartTotal,
    setCartQuantity,
    removeFromCart,
    clearCart
  } = useDemoStore();
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_FROM - cartSubtotal);

  return (
    <>
      <PageHero
        eyebrow={
          <>
            <ShoppingCart className="h-3 w-3" />
            Shopping cart
          </>
        }
        title={cartCount ? "Review your cart." : "Your cart is waiting."}
        description={
          cartCount
            ? `${cartCount} item${cartCount === 1 ? "" : "s"} ready for demo checkout. No payment details are ever collected.`
            : "Explore the Solenne catalogue across Health & Wellness, Personal Care, and Daily Essentials."
        }
      />

      <section className="bg-white py-14">
        <Container>
          {cartItems.length ? (
            <div className="grid gap-8 lg:grid-cols-[1.5fr_0.8fr] lg:items-start">
              <div className="space-y-6">
                <Panel
                  title="Items in your cart"
                  description={`${cartCount} item${cartCount === 1 ? "" : "s"} · ${cartPV} PV`}
                  action={
                    <button
                      type="button"
                      onClick={clearCart}
                      className="text-sm font-semibold text-base-500 transition hover:text-base-900"
                    >
                      Clear cart
                    </button>
                  }
                >
                  <ul className="divide-y divide-base-100">
                    {cartItems.map((item) => (
                      <li key={item.id} className="flex flex-col gap-4 py-4 first:pt-0 last:pb-0 sm:flex-row">
                        <RouteLink
                          to={`/products/${item.id}`}
                          className="shrink-0 overflow-hidden rounded-xl border border-base-200 bg-base-50"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-24 w-24 object-cover"
                            loading="lazy"
                            decoding="async"
                          />
                        </RouteLink>
                        <div className="flex min-w-0 flex-1 flex-col gap-2">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <RouteLink
                                to={`/products/${item.id}`}
                                className="text-base font-semibold text-base-900 hover:text-brand-700"
                              >
                                {item.name}
                              </RouteLink>
                              <p className="text-xs text-base-500">
                                {item.category} · {item.size}
                              </p>
                              <p className="mt-1 text-sm text-base-600">
                                {formatCurrency(item.price)} · {item.pv} PV each
                              </p>
                            </div>
                            <button
                              type="button"
                              aria-label={`Remove ${item.name} from cart`}
                              onClick={() => removeFromCart(item.id)}
                              className="rounded-full p-1.5 text-base-400 transition hover:bg-base-100 hover:text-base-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-2 rounded-full border border-base-200 p-1">
                              <button
                                type="button"
                                aria-label={`Decrease ${item.name} quantity`}
                                onClick={() => setCartQuantity(item.id, item.quantity - 1)}
                                className="rounded-full p-1.5 text-base-600 transition hover:bg-base-100"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-6 text-center text-sm font-semibold text-base-900">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                aria-label={`Increase ${item.name} quantity`}
                                onClick={() => setCartQuantity(item.id, item.quantity + 1)}
                                className="rounded-full p-1.5 text-base-600 transition hover:bg-base-100"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <span className="text-base font-semibold text-base-900">
                              {formatCurrency(item.lineTotal)}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </Panel>

                <RouteLink
                  to="/products"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600"
                >
                  ← Continue shopping
                </RouteLink>
              </div>

              <aside className="lg:sticky lg:top-28">
                <Panel title="Order summary" description="Demo pricing and shipping">
                  <div className="space-y-3 text-sm">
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
                    {remainingForFreeShipping > 0 ? (
                      <p className="flex items-start gap-2 rounded-xl bg-base-50 px-3 py-2 text-xs text-base-500">
                        <Truck className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                        Add {formatCurrency(remainingForFreeShipping)} more to unlock free shipping
                        (orders over $75).
                      </p>
                    ) : null}
                    <div className="flex items-center justify-between border-t border-base-200 pt-3">
                      <span className="font-semibold text-base-900">Estimated total</span>
                      <span className="text-xl font-semibold text-base-900">
                        {formatCurrency(cartTotal)}
                      </span>
                    </div>
                  </div>

                  <Button as={RouteLink} to="/checkout" size="lg" className="mt-5 w-full">
                    Proceed to checkout <ArrowRight className="h-4 w-4" />
                  </Button>
                  <p className="mt-3 text-xs leading-relaxed text-base-500">
                    Demo checkout: no card or bank details are requested and no payment is
                    collected. You can add a distributor referral code at checkout.
                  </p>
                  <div className="mt-4 flex items-start gap-2 border-t border-base-200 pt-4 text-xs leading-relaxed text-base-500">
                    <ShoppingBag className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                    Orders through a distributor&apos;s referral code credit that partner&apos;s
                    sample ledger — product volume only, never recruitment.
                  </div>
                </Panel>
              </aside>
            </div>
          ) : (
            <div className="mx-auto max-w-xl rounded-3xl border border-dashed border-base-300 bg-base-50 p-10 text-center shadow-soft">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-brand-600 shadow-inner-soft">
                <ShoppingCart className="h-6 w-6" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-semibold text-base-900">
                Your cart is empty
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-base-600">
                Browse the catalogue to find skincare, nutrition, and home essentials. Everything
                is demo-priced and checkout never collects payment.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button as={RouteLink} to="/products" size="lg">
                  Browse catalogue
                </Button>
                <Button as={RouteLink} to="/dashboard" variant="secondary" size="lg">
                  Customer dashboard
                </Button>
              </div>
            </div>
          )}
        </Container>
      </section>
    </>
  );
};

export default Cart;
