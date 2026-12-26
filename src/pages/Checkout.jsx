import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Lock,
  PackageCheck,
  ShieldCheck,
  ShoppingCart
} from "lucide-react";
import Button from "../components/ui/Button.jsx";
import Container from "../components/ui/Container.jsx";
import Notice from "../components/ui/Notice.jsx";
import PageHero from "../components/ui/PageHero.jsx";
import Panel from "../components/ui/Panel.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import { Alert, Input, Select } from "../components/ui/Field.jsx";
import { countries } from "../data/operations.js";
import { formatCurrency, formatNumber } from "../lib/format.js";
import { RouteLink, useRouter } from "../router/Router.jsx";
import { useDemoStore } from "../state/DemoStore.jsx";

const emptyOrder = null;

const Checkout = () => {
  const { navigate } = useRouter();
  const {
    cartItems,
    cartCount,
    cartSubtotal,
    cartPV,
    cartShipping,
    cartTotal,
    placeOrder,
    session,
    customers
  } = useDemoStore();

  const account =
    session?.role === "customer" ? customers.find((entry) => entry.id === session.id) : null;

  const [delivery, setDelivery] = useState({
    name: account?.name || "",
    email: account?.email || "",
    phone: account?.phone || "",
    address: account?.address || "",
    city: account?.city || "",
    postal: account?.postal || "",
    country: account?.country || "United States"
  });
  const [referralCode, setReferralCode] = useState("JORDAN-WELLNESS");
  const [error, setError] = useState("");
  const [placed, setPlaced] = useState(emptyOrder);

  const update = (key) => (event) => {
    setDelivery((prev) => ({ ...prev, [key]: event.target.value }));
    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const result = placeOrder({ delivery, referralCode });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setError("");
    setPlaced(result);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (placed) {
    const { order, commission } = placed;
    return (
      <>
        <PageHero
          eyebrow="Order confirmed (demo)"
          title={`Thank you — order ${order.id} is in.`}
          description="This is a simulated order. No payment was collected, no email was sent, and no products will be shipped."
        />
        <section className="bg-white py-14">
          <Container>
            <div className="grid gap-8 lg:grid-cols-[1.3fr_0.9fr] lg:items-start">
              <div className="space-y-6">
                <Panel title="Order summary" description={`${order.id} · placed in demo`}>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-50 text-accent-600">
                      <CheckCircle2 className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-base-900">
                        Order status: <StatusBadge>{order.status}</StatusBadge>
                      </p>
                      <p className="mt-1 text-xs text-base-500">
                        Demo orders move from Processing to Shipped and Delivered in the admin
                        console; you can follow the status in your order history.
                      </p>
                    </div>
                  </div>

                  <ul className="mt-6 divide-y divide-base-100">
                    {order.items.map((item) => (
                      <li key={item.productId} className="flex items-center gap-4 py-3 first:pt-0">
                        <img
                          src={item.image}
                          alt=""
                          className="h-16 w-16 shrink-0 rounded-xl border border-base-200 object-cover"
                          loading="lazy"
                          decoding="async"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-base-900">{item.name}</p>
                          <p className="text-xs text-base-500">
                            {item.category} · {item.qty} × {formatCurrency(item.price)} ·{" "}
                            {item.pv * item.qty} PV
                          </p>
                        </div>
                        <span className="text-sm font-semibold text-base-900">
                          {formatCurrency(item.price * item.qty)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 space-y-2 border-t border-base-200 pt-4 text-sm">
                    <div className="flex justify-between text-base-600">
                      <span>Subtotal</span>
                      <span className="font-semibold text-base-900">
                        {formatCurrency(order.subtotal)}
                      </span>
                    </div>
                    <div className="flex justify-between text-base-600">
                      <span>Shipping</span>
                      <span className="font-semibold text-base-900">
                        {order.shipping === 0 ? "Free" : formatCurrency(order.shipping)}
                      </span>
                    </div>
                    <div className="flex justify-between text-base-600">
                      <span>Product volume</span>
                      <span className="font-semibold text-base-900">{order.pv} PV</span>
                    </div>
                    <div className="flex justify-between border-t border-base-100 pt-2 text-base-900">
                      <span className="font-semibold">Total (not charged)</span>
                      <span className="font-semibold">{formatCurrency(order.total)}</span>
                    </div>
                  </div>
                </Panel>

                {commission ? (
                  <Panel
                    title="Sample commission generated"
                    description="Only because this order carried a distributor referral code"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-base-200 bg-base-50 p-4 text-sm">
                      <div>
                        <p className="font-semibold text-base-900">
                          {commission.id} · {commission.source}
                        </p>
                        <p className="mt-1 text-xs text-base-500">
                          {commission.level} · {formatNumber(commission.volume)} PV ×{" "}
                          {commission.rateLabel} · tied to order {commission.orderId}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-base-900">
                          {formatCurrency(commission.amount)}
                        </p>
                        <StatusBadge>{commission.status}</StatusBadge>
                      </div>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-base-500">
                      This line was calculated on eligible product volume only. Sign in as the
                      demo distributor to see it in the commission ledger and sales history.
                    </p>
                  </Panel>
                ) : (
                  <Notice title="Order placed without a distributor">
                    No referral code was attached to this demo order, so no sample commission was
                    generated. Product orders placed with a partner code credit that partner.
                  </Notice>
                )}
              </div>

              <div className="space-y-6">
                <Panel title="Delivery details (demo)" description="Not shared with any carrier">
                  <div className="space-y-1.5 text-sm text-base-600">
                    <p className="font-semibold text-base-900">{order.delivery.name}</p>
                    <p>{order.delivery.address}</p>
                    <p>
                      {order.delivery.city} {order.delivery.postal}
                    </p>
                    <p>{order.delivery.country}</p>
                    <p className="pt-2 text-xs text-base-500">{order.delivery.email}</p>
                  </div>
                  <div className="mt-4 space-y-3 border-t border-base-200 pt-4">
                    {account ? (
                      <Button
                        as={RouteLink}
                        to="/dashboard/orders"
                        className="w-full"
                      >
                        View order history <ArrowRight className="h-4 w-4" />
                      </Button>
                    ) : (
                      <Button
                        as="button"
                        onClick={() => navigate("/signin")}
                        className="w-full"
                      >
                        Sign in to track orders
                      </Button>
                    )}
                    <Button as={RouteLink} to="/products" variant="secondary" className="w-full">
                      Continue shopping
                    </Button>
                  </div>
                </Panel>
                <div className="rounded-2xl border border-base-200 bg-base-50 p-5 text-xs leading-relaxed text-base-500">
                  <p className="flex items-center gap-2 font-semibold text-base-700">
                    <ShieldCheck className="h-4 w-4 text-brand-500" />
                    Demo payment policy
                  </p>
                  <p className="mt-2">
                    No payment gateway, bank transfer, or payout was activated. No card, bank, or
                    wallet details were collected. A live checkout would connect a PCI-compliant
                    payment processor here.
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </>
    );
  }

  if (!cartItems.length) {
    return (
      <>
        <PageHero
          eyebrow="Checkout (demo)"
          title="Your cart is empty."
          description="Add a product to the cart and return here to complete a demo order."
        />
        <section className="bg-white py-14">
          <Container>
            <div className="mx-auto max-w-xl rounded-3xl border border-dashed border-base-300 bg-base-50 p-10 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-brand-600 shadow-inner-soft">
                <ShoppingCart className="h-6 w-6" />
              </span>
              <h2 className="mt-4 font-display text-2xl font-semibold text-base-900">
                Nothing to check out yet
              </h2>
              <p className="mt-2 text-sm text-base-600">
                Browse the catalogue to add products to your cart.
              </p>
              <Button as={RouteLink} to="/products" className="mt-6">
                Browse catalogue
              </Button>
            </div>
          </Container>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        eyebrow={
          <>
            <CreditCard className="h-3 w-3" />
            Checkout (demo)
          </>
        }
        title="Review and place your demo order."
        description="This checkout is a front-end simulation. It collects delivery details for the demo order record only and never requests payment information."
      />

      <section className="bg-white py-14">
        <Container>
          <form onSubmit={handleSubmit} noValidate className="grid gap-8 lg:grid-cols-[1.4fr_0.9fr] lg:items-start">
            <div className="space-y-6">
              <Notice title="Demo checkout — no payment collected">
                Do not enter real card or bank details. Placing this order creates a mock order in
                this browser tab and, when a valid partner code is attached, a sample commission
                line based on eligible product volume.
              </Notice>

              <Panel title="Delivery details" description="All fields are required for the demo order record">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    id="checkout-name"
                    label="Full name"
                    value={delivery.name}
                    onChange={update("name")}
                    autoComplete="name"
                    placeholder="Maya Thompson"
                    required
                  />
                  <Input
                    id="checkout-email"
                    label="Email address"
                    type="email"
                    value={delivery.email}
                    onChange={update("email")}
                    autoComplete="email"
                    placeholder="you@example.com"
                    required
                  />
                  <Input
                    id="checkout-phone"
                    label="Phone (optional)"
                    type="tel"
                    value={delivery.phone}
                    onChange={update("phone")}
                    autoComplete="tel"
                    placeholder="+1 (503) 555-0100"
                  />
                  <Select
                    id="checkout-country"
                    label="Country"
                    value={delivery.country}
                    onChange={update("country")}
                    required
                  >
                    {countries.map((country) => (
                      <option key={country} value={country}>
                        {country}
                      </option>
                    ))}
                  </Select>
                  <Input
                    id="checkout-address"
                    label="Street address"
                    className="sm:col-span-2"
                    value={delivery.address}
                    onChange={update("address")}
                    autoComplete="street-address"
                    placeholder="214 Alder Street"
                    required
                  />
                  <Input
                    id="checkout-city"
                    label="City / region"
                    value={delivery.city}
                    onChange={update("city")}
                    autoComplete="address-level2"
                    placeholder="Portland, OR"
                    required
                  />
                  <Input
                    id="checkout-postal"
                    label="Postal code"
                    value={delivery.postal}
                    onChange={update("postal")}
                    autoComplete="postal-code"
                    placeholder="97205"
                    required
                  />
                </div>
              </Panel>

              <Panel title="Referral & payment" description="Both are simulated for the demo">
                <div className="space-y-4">
                  <Input
                    id="checkout-referral"
                    label="Distributor referral code (optional)"
                    value={referralCode}
                    onChange={(event) => {
                      setReferralCode(event.target.value);
                      setError("");
                    }}
                    placeholder="JORDAN-WELLNESS"
                    hint="Demo code JORDAN-WELLNESS credits Jordan Ellis (PT-1042). Clear the field to place an unattributed order."
                  />
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-base-200 bg-base-50 px-4 py-3">
                    <div className="flex items-center gap-2 text-sm text-base-700">
                      <Lock className="h-4 w-4 text-base-400" />
                      Payment method
                    </div>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-base-600 shadow-inner-soft">
                      Demo order — no charge
                    </span>
                  </div>
                  <p className="flex items-start gap-2 text-xs leading-relaxed text-base-500">
                    <PackageCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                    No payment gateway, bank transfer, or payout is connected. No real order or
                    delivery is created.
                  </p>
                  {error ? <Alert tone="error">{error}</Alert> : null}
                </div>
              </Panel>
            </div>

            <aside className="lg:sticky lg:top-28">
              <Panel
                title="Order summary"
                description={`${cartCount} item${cartCount === 1 ? "" : "s"} · ${cartPV} PV`}
              >
                <ul className="divide-y divide-base-100">
                  {cartItems.map((item) => (
                    <li key={item.id} className="flex gap-3 py-3 first:pt-0">
                      <img
                        src={item.image}
                        alt=""
                        className="h-14 w-14 shrink-0 rounded-xl border border-base-200 object-cover"
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-base-900">{item.name}</p>
                        <p className="text-xs text-base-500">
                          {item.quantity} × {formatCurrency(item.price)} · {item.linePV} PV
                        </p>
                      </div>
                      <span className="text-sm font-semibold text-base-900">
                        {formatCurrency(item.lineTotal)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 space-y-2 border-t border-base-200 pt-4 text-sm">
                  <div className="flex justify-between text-base-600">
                    <span>Subtotal</span>
                    <span className="font-semibold text-base-900">
                      {formatCurrency(cartSubtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between text-base-600">
                    <span>Shipping</span>
                    <span className="font-semibold text-base-900">
                      {cartShipping === 0 ? "Free" : formatCurrency(cartShipping)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-base-100 pt-2 text-base-900">
                    <span className="font-semibold">Estimated total</span>
                    <span className="text-xl font-semibold">{formatCurrency(cartTotal)}</span>
                  </div>
                </div>
                <Button type="submit" size="lg" className="mt-5 w-full">
                  Place demo order <ArrowRight className="h-4 w-4" />
                </Button>
                <Button as={RouteLink} to="/cart" variant="secondary" className="mt-3 w-full">
                  Back to cart
                </Button>
              </Panel>
            </aside>
          </form>
        </Container>
      </section>
    </>
  );
};

export default Checkout;
