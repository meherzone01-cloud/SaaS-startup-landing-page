import { useState } from "react";
import { ArrowUpRight, CalendarClock, Gift, Sparkles } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import Notice from "../components/ui/Notice.jsx";
import Panel from "../components/ui/Panel.jsx";
import StatCard from "../components/ui/StatCard.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import { products } from "../data/catalog.js";
import { customerOrders, demoCustomer, nextRefill } from "../data/portal.js";
import { formatCurrency, formatDate, formatNumber } from "../lib/format.js";
import { RouteLink } from "../router/Router.jsx";

const reorderIds = ["renewal-serum", "daily-greens", "hydra-creme"];

const stats = [
  { label: "Orders this year", value: "12", change: "+3 this quarter" },
  {
    label: "Reward points",
    value: formatNumber(demoCustomer.points),
    change: "+210"
  },
  { label: "Active refills", value: "2", change: "On schedule" },
  { label: "Loyalty savings", value: "$126", change: `${demoCustomer.loyaltyTier} tier` }
];

const Dashboard = () => {
  const [refillSkipped, setRefillSkipped] = useState(false);
  const reorderProducts = products.filter((product) => reorderIds.includes(product.id));
  const yearVolume = customerOrders.reduce((sum, order) => sum + order.pv, 0);

  return (
    <div className="space-y-8">
      <Notice title="Demo workspace">
        Orders, points, and refills shown here are mock data. No payments or real orders are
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
          >
            <div id="orders" className="scroll-mt-28 space-y-3">
              {customerOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-base-200 bg-base-50 p-4"
                >
                  <div>
                    <p className="text-sm font-semibold text-base-900">
                      {order.id} · {order.items}
                    </p>
                    <p className="text-xs text-base-500">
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
          </Panel>

          <Panel
            title="Reorder your favourites"
            description="Browse your most-ordered products in the catalogue"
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
                  <img
                    src={product.image}
                    alt={product.name}
                    className="aspect-[4/3] w-full rounded-xl border border-base-200 object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <div>
                    <p className="text-sm font-semibold text-base-900">{product.name}</p>
                    <p className="text-xs text-base-500">
                      {formatCurrency(product.price)} · {product.pv} PV
                    </p>
                  </div>
                  <Button
                    as={RouteLink}
                    to="/products"
                    variant="secondary"
                    size="sm"
                    className="mt-auto w-full"
                  >
                    View in catalogue
                  </Button>
                </div>
              ))}
            </div>
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel
            title="Next refill"
            description={`${nextRefill.productName} · ${nextRefill.cadence.toLowerCase()}`}
          >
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
                <p>{nextRefill.paymentLabel}</p>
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
          </Panel>

          <Panel
            title="Rewards"
            description={`${demoCustomer.loyaltyTier} tier · ${formatNumber(
              demoCustomer.points
            )} points`}
          >
            <div id="rewards" className="scroll-mt-28 space-y-4">
              <div className="flex items-center gap-3 text-sm text-base-700">
                <Gift className="h-4 w-4 text-accent-500" />
                <span>{formatNumber(demoCustomer.pointsToNextTier)} points to Gold tier</span>
              </div>
              <div className="h-2 w-full rounded-full bg-base-100">
                <div
                  className="h-2 rounded-full bg-accent-400"
                  style={{ width: `${demoCustomer.tierProgress}%` }}
                />
              </div>
              <p className="text-sm text-base-600">
                Gold unlocks 15% off every order and early access to seasonal collections.
              </p>
            </div>
          </Panel>

          <div className="rounded-2xl border border-base-200 bg-base-900 p-6 text-white shadow-soft">
            <div className="flex items-center gap-2 text-sm font-semibold text-base-200">
              <Sparkles className="h-4 w-4 text-accent-300" />
              Solenne circle
            </div>
            <p className="mt-3 text-sm text-base-200">
              Your orders earned {formatNumber(yearVolume)} PV so far this year. Every product
              order supports the distributor who shared Solenne with you.
            </p>
            <RouteLink
              to="/products"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-white underline-offset-4 hover:underline"
            >
              Explore the catalogue <ArrowUpRight className="h-4 w-4" />
            </RouteLink>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
