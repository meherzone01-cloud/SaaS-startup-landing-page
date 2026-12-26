import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  CircleDot,
  Package,
  PackageCheck,
  ShoppingBag,
  Truck,
  XCircle
} from "lucide-react";
import Button from "../components/ui/Button.jsx";
import Notice from "../components/ui/Notice.jsx";
import Panel from "../components/ui/Panel.jsx";
import PillGroup from "../components/ui/PillGroup.jsx";
import StatCard from "../components/ui/StatCard.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import { formatCurrency, formatDate, formatNumber } from "../lib/format.js";
import { RouteLink } from "../router/Router.jsx";
import { useDemoStore } from "../state/DemoStore.jsx";

const filters = ["All", "Processing", "Shipped", "Delivered", "Cancelled"];
const stages = ["Processing", "Shipped", "Delivered"];

const StageTrack = ({ status }) => {
  if (status === "Cancelled") {
    return (
      <div className="flex items-center gap-2 rounded-xl bg-base-100 px-3 py-2 text-xs font-semibold text-base-600">
        <XCircle className="h-4 w-4" /> This order was cancelled. No payment was ever taken.
      </div>
    );
  }
  const currentIndex = stages.indexOf(status);
  return (
    <ol className="flex flex-wrap items-center gap-2 text-xs" aria-label={`Order status: ${status}`}>
      {stages.map((stage, index) => {
        const done = index <= currentIndex;
        const Icon = index === 0 ? Package : index === 1 ? Truck : PackageCheck;
        return (
          <li key={stage} className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold ${
                done ? "bg-brand-50 text-brand-700" : "bg-base-100 text-base-400"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {stage}
            </span>
            {index < stages.length - 1 ? (
              <span
                aria-hidden="true"
                className={`h-px w-5 ${done ? "bg-brand-300" : "bg-base-200"}`}
              />
            ) : null}
          </li>
        );
      })}
    </ol>
  );
};

const CustomerOrders = () => {
  const { session, customers, orders } = useDemoStore();
  const [filter, setFilter] = useState("All");

  const customer = customers.find((entry) => entry.id === session?.id);
  const myOrders = orders
    .filter((order) => order.customerId === customer?.id)
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  const visible = filter === "All" ? myOrders : myOrders.filter((order) => order.status === filter);
  const delivered = myOrders.filter((order) => order.status === "Delivered").length;
  const active = myOrders.filter(
    (order) => order.status === "Processing" || order.status === "Shipped"
  ).length;
  const totalSpend = myOrders
    .filter((order) => order.status !== "Cancelled")
    .reduce((sum, order) => sum + order.total, 0);
  const totalPV = myOrders
    .filter((order) => order.status !== "Cancelled")
    .reduce((sum, order) => sum + order.pv, 0);

  return (
    <div className="space-y-8">
      <Notice title="Demo order history">
        These orders are mock data stored in this browser tab. Placing a new demo order adds it
        here immediately; status changes made in the admin console also appear here.
      </Notice>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total orders" value={String(myOrders.length)} change={`${delivered} delivered`} />
        <StatCard
          label="In progress"
          value={String(active)}
          change="Processing or shipped"
          changeClassName="text-highlight-600"
        />
        <StatCard label="Lifetime spend (demo)" value={formatCurrency(totalSpend)} change="Not charged" />
        <StatCard label="Product volume" value={`${formatNumber(totalPV)} PV`} change="Eligible volume" />
      </div>

      <Panel
        title="Order history & status"
        description={customer ? `${customer.name} · ${customer.id}` : "Your orders"}
        action={
          <Button as={RouteLink} to="/products" size="sm" variant="secondary">
            <ShoppingBag className="h-4 w-4" /> Shop again
          </Button>
        }
      >
        <PillGroup options={filters} value={filter} onChange={setFilter} label="Filter orders by status" />

        <div className="mt-5 space-y-4">
          {visible.map((order) => (
            <article
              key={order.id}
              className="rounded-2xl border border-base-200 bg-white p-5 shadow-soft"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-base font-semibold text-base-900">{order.id}</p>
                  <p className="mt-0.5 text-xs text-base-500">
                    Placed {formatDate(order.date)} · {order.items.length} product
                    {order.items.length === 1 ? "" : "s"} · {order.pv} PV
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-base font-semibold text-base-900">
                    {formatCurrency(order.total)}
                  </span>
                  <StatusBadge>{order.status}</StatusBadge>
                </div>
              </div>

              <div className="mt-4">
                <StageTrack status={order.status} />
              </div>

              <ul className="mt-4 divide-y divide-base-100 rounded-2xl border border-base-200 bg-base-50">
                {order.items.map((item) => (
                  <li key={item.productId} className="flex items-center gap-3 px-3 py-3">
                    <img
                      src={item.image}
                      alt=""
                      className="h-12 w-12 shrink-0 rounded-xl border border-base-200 bg-white object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-base-900">{item.name}</p>
                      <p className="text-xs text-base-500">
                        {item.qty} × {formatCurrency(item.price)} · {item.pv * item.qty} PV
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-base-900">
                      {formatCurrency(item.price * item.qty)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 grid gap-3 text-xs text-base-500 sm:grid-cols-2">
                <div className="flex items-start gap-2">
                  <CircleDot className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                  <div>
                    <p className="font-semibold text-base-700">Delivery</p>
                    {order.delivery ? (
                      <p className="mt-0.5 leading-relaxed">
                        {order.delivery.address}, {order.delivery.city} {order.delivery.postal},{" "}
                        {order.delivery.country}
                      </p>
                    ) : (
                      <p className="mt-0.5">Address on file for this demo account.</p>
                    )}
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" />
                  <div>
                    <p className="font-semibold text-base-700">Payment & shipping</p>
                    <p className="mt-0.5 leading-relaxed">
                      Subtotal {formatCurrency(order.subtotal)} · Shipping{" "}
                      {order.shipping === 0 ? "free" : formatCurrency(order.shipping)} · Demo
                      order, not charged.
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}

          {!visible.length ? (
            <div className="rounded-2xl border border-dashed border-base-300 bg-base-50 p-10 text-center">
              <Package className="mx-auto h-6 w-6 text-brand-500" />
              <p className="mt-3 text-sm font-semibold text-base-900">
                {myOrders.length ? "No orders match this filter" : "You have no orders yet"}
              </p>
              <p className="mt-1 text-sm text-base-500">
                {myOrders.length
                  ? "Try another status or show all orders."
                  : "Place a demo order through the catalogue and it will appear here with its status."}
              </p>
              {myOrders.length ? (
                <Button variant="secondary" className="mt-4" onClick={() => setFilter("All")}>
                  Show all orders
                </Button>
              ) : (
                <Button as={RouteLink} to="/products" className="mt-4">
                  Browse catalogue <ArrowRight className="h-4 w-4" />
                </Button>
              )}
            </div>
          ) : null}
        </div>
      </Panel>
    </div>
  );
};

export default CustomerOrders;
