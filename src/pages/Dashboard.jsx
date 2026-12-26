import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
  Gift,
  Package,
  Plus,
  Sparkles
} from "lucide-react";
import Button from "../components/ui/Button.jsx";
import Notice from "../components/ui/Notice.jsx";
import Panel from "../components/ui/Panel.jsx";
import StatCard from "../components/ui/StatCard.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import { nextRefill } from "../data/portal.js";
import { formatCurrency, formatDate, formatNumber } from "../lib/format.js";
import { RouteLink } from "../router/Router.jsx";
import { useDemoStore } from "../state/DemoStore.jsx";

const orderSummary = (order) =>
  order.items.map((item) => `${item.name}${item.qty > 1 ? ` ×${item.qty}` : ""}`).join(", ");

const Dashboard = () => {
  const { session, customers, orders, activeProducts, addToCart } = useDemoStore();
  const [refillSkipped, setRefillSkipped] = useState(false);
  const [addedId, setAddedId] = useState(null);

  const customer =
    customers.find((entry) => entry.id === session?.id) || customers.find((entry) => entry.id === "SC-1024");
  const myOrders = orders
    .filter((order) => order.customerId === customer?.id)
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  const inProgress = myOrders.filter(
    (order) => order.status === "Processing" || order.status === "Shipped"
  );
  const lifetimePV = myOrders
    .filter((order) => order.status !== "Cancelled")
    .reduce((sum, order) => sum + order.pv, 0);
  const recentOrders = myOrders.slice(0, 4);
  const reorderProducts = activeProducts.slice(0, 3);
  const hasSampleRefill = customer?.id === "SC-1024";

  const stats = [
    { label: "Orders placed", value: String(myOrders.length), change: `${inProgress.length} in progress` },
    {
      label: "Reward points",
      value: formatNumber(customer?.points || 0),
      change: customer?.loyaltyTier ? `${customer.loyaltyTier} tier` : "Bronze"
    },
    {
      label: "Lifetime product volume",
      value: `${formatNumber(lifetimePV)} PV`,
      change: "Demo orders"
    },
    {
      label: "Loyalty savings estimate",
      value: formatCurrency(Math.round((customer?.points || 0) * 0.05)),
      change: "Sample value"
    }
  ];

  const handleReorder = (product) => {
    addToCart(product.id);
    setAddedId(product.id);
    window.setTimeout(() => setAddedId((current) => (current === product.id ? null : current)), 1800);
  };

  return (
    <div className="space-y-8">
      <Notice title="Demo workspace">
        Orders, points, and refills shown here are mock data held in this browser tab. Placing a
        demo order in the storefront updates this dashboard; no payments or real deliveries are
        connected.
      </Notice>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard key={item.label} {...item} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <Panel
            title="Recent orders"
            description="Tracking and delivery for your latest purchases"
            action={
              <RouteLink
                to="/dashboard/orders"
                className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600"
              >
                All orders <ArrowUpRight className="h-4 w-4" />
              </RouteLink>
            }
          >
            {recentOrders.length ? (
              <div id="orders" className="scroll-mt-28 space-y-3">
                {recentOrders.map((order) => (
                  <div
                    key={order.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-base-200 bg-base-50 p-4"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-base-900">
                        {order.id} · {orderSummary(order)}
                      </p>
                      <p className="mt-0.5 text-xs text-base-500">
                        {formatDate(order.date)} · {order.pv} PV
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold text-base-900">
                        {formatCurrency(order.total)}
                      </span>
                      <StatusBadge>{order.status}</StatusBadge>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-base-300 bg-base-50 p-6 text-center">
                <Package className="mx-auto h-6 w-6 text-brand-500" />
                <p className="mt-2 text-sm font-semibold text-base-900">No orders yet</p>
                <p className="mt-1 text-sm text-base-500">
                  Your first demo order will appear here with its status.
                </p>
                <Button as={RouteLink} to="/products" className="mt-4" size="sm">
                  Browse catalogue
                </Button>
              </div>
            )}
          </Panel>

          <Panel
            title="Reorder your favourites"
            description="Popular products you can add to your cart in one tap"
            action={
              <RouteLink
                to="/products"
                className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600"
              >
                Open catalogue <ArrowUpRight className="h-4 w-4" />
              </RouteLink>
            }
          >
            <div className="grid gap-4 sm:grid-cols-3">
              {reorderProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex flex-col gap-3 rounded-2xl border border-base-200 bg-white p-3"
                >
                  <RouteLink to={`/products/${product.id}`} className="block overflow-hidden rounded-xl border border-base-200 bg-base-50">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="aspect-[4/3] w-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  </RouteLink>
                  <div>
                    <p className="text-sm font-semibold text-base-900">{product.name}</p>
                    <p className="text-xs text-base-500">
                      {formatCurrency(product.price)} · {product.pv} PV
                    </p>
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="mt-auto w-full"
                    onClick={() => handleReorder(product)}
                  >
                    {addedId === product.id ? (
                      "Added to cart"
                    ) : (
                      <>
                        <Plus className="h-4 w-4" /> Add to cart
                      </>
                    )}
                  </Button>
                </div>
              ))}
            </div>
            <p className="sr-only" aria-live="polite">
              {addedId ? "Added to cart" : ""}
            </p>
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel
            title="Next refill"
            description={hasSampleRefill ? `${nextRefill.productName} · ${nextRefill.cadence.toLowerCase()}` : "Refill reminders"}
          >
            {hasSampleRefill ? (
              <>
                <div className="flex gap-4">
                  <img
                    src="/images/products/renewal-serum.png"
                    alt={nextRefill.productName}
                    className="h-24 w-24 shrink-0 rounded-2xl border border-base-200 object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="space-y-1 text-sm text-base-600">
                    <p className="font-semibold text-base-900">
                      {formatCurrency(nextRefill.price)} · {nextRefill.pv} PV
                    </p>
                    <p className="flex items-center gap-2">
                      <CalendarClock className="h-4 w-4 shrink-0 text-brand-500" />
                      {refillSkipped
                        ? "Paused for this cycle (demo)"
                        : `Ships ${formatDate(nextRefill.nextShipDate)}`}
                    </p>
                    <p className="text-xs text-base-500">{nextRefill.paymentLabel}</p>
                  </div>
                </div>
                <Button
                  variant="secondary"
                  className="mt-4"
                  aria-pressed={refillSkipped}
                  onClick={() => setRefillSkipped((prev) => !prev)}
                >
                  {refillSkipped ? "Resume refill" : "Skip next refill"}
                </Button>
              </>
            ) : (
              <div className="rounded-2xl border border-dashed border-base-300 bg-base-50 p-5 text-sm text-base-500">
                <p className="font-semibold text-base-900">No active refill plan yet</p>
                <p className="mt-1">
                  Refill reminders are a demonstration feature. Once subscriptions launch, your
                  schedule and next ship date would appear here.
                </p>
                <Button as={RouteLink} to="/products" variant="secondary" size="sm" className="mt-4">
                  Find a favourite
                </Button>
              </div>
            )}
          </Panel>

          <Panel
            title="Rewards"
            description={`${customer?.loyaltyTier || "Bronze"} tier · ${formatNumber(
              customer?.points || 0
            )} points`}
          >
            <div id="rewards" className="scroll-mt-28 space-y-4">
              <div className="flex items-center gap-3 text-sm text-base-700">
                <Gift className="h-4 w-4 text-accent-500" />
                <span>
                  {formatNumber(customer?.pointsToNextTier || 2500)} points to the next tier
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-base-100">
                <div
                  className="h-2 rounded-full bg-accent-400 transition-all duration-500"
                  style={{ width: `${customer?.tierProgress || 0}%` }}
                />
              </div>
              <p className="text-sm leading-relaxed text-base-600">
                Points are added with every demo order ({myOrders.length} order
                {myOrders.length === 1 ? "" : "s"} so far). Higher tiers would unlock loyalty
                savings and early access in a live storefront.
              </p>
            </div>
          </Panel>

          <div className="rounded-2xl border border-base-200 bg-base-900 p-6 text-white shadow-soft">
            <div className="flex items-center gap-2 text-sm font-semibold text-base-200">
              <Sparkles className="h-4 w-4 text-accent-300" />
              Solenne circle
            </div>
            <p className="mt-3 text-sm leading-relaxed text-base-200">
              Your orders earned {formatNumber(lifetimePV)} PV so far. Every product order supports
              the distributor who shared Solenne with you — product sales only, never recruitment.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <RouteLink
                to="/products"
                className="inline-flex items-center gap-1 text-sm font-semibold text-white underline-offset-4 hover:underline"
              >
                Explore the catalogue <ArrowUpRight className="h-4 w-4" />
              </RouteLink>
              <RouteLink
                to="/dashboard/profile"
                className="inline-flex items-center gap-1 text-sm font-semibold text-base-200 underline-offset-4 hover:text-white hover:underline"
              >
                Edit profile <ArrowRight className="h-4 w-4" />
              </RouteLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
