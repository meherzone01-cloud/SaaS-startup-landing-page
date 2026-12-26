import { ArrowUpRight, Mail, ShieldCheck, UserPlus } from "lucide-react";
import { ColumnChart, RankedBars } from "../components/ui/Charts.jsx";
import Notice from "../components/ui/Notice.jsx";
import Panel from "../components/ui/Panel.jsx";
import StatCard from "../components/ui/StatCard.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import { formatCurrency, formatDate, formatNumber } from "../lib/format.js";
import {
  getMonthlySales,
  getOrderTotals,
  getTopProducts
} from "../lib/reports.js";
import { RouteLink } from "../router/Router.jsx";
import { useDemoStore } from "../state/DemoStore.jsx";

const linkClass = "inline-flex items-center gap-1 text-sm font-semibold text-brand-600";
const compactCurrency = (value) =>
  value >= 1000 ? `$${(value / 1000).toFixed(1)}k` : `$${Math.round(value)}`;

const AdminDashboard = () => {
  const {
    orders,
    distributors,
    customers,
    withdrawals,
    verificationRequests,
    contactMessages,
    unreadMessages,
    commissionLedger,
    siteContent
  } = useDemoStore();

  const totals = getOrderTotals(orders);
  const approvedDistributors = distributors.filter((entry) => entry.status === "Approved");
  const pendingRegistrations = distributors.filter((entry) => entry.status === "Pending approval");
  const pendingWithdrawals = withdrawals.filter((entry) => entry.status === "Pending review");
  const pendingVerifications = verificationRequests.filter((entry) => entry.status === "In review");
  const liveCommissions = commissionLedger.filter((entry) => entry.status !== "Void");
  const commissionTotal = liveCommissions.reduce((sum, entry) => sum + entry.amount, 0);
  const monthly = getMonthlySales(orders, 6).map((bucket) => ({
    label: bucket.label,
    value: Math.round(bucket.revenue)
  }));
  const topProducts = getTopProducts(orders, 4).map((item) => ({
    label: item.name,
    value: item.revenue,
    units: item.units
  }));
  const recentOrders = [...orders]
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
    .slice(0, 5);
  const activeCustomers = customers.filter((customer) => customer.status === "Active").length;

  const stats = [
    {
      label: "Demo sales (all time)",
      value: formatCurrency(totals.revenue),
      change: `${totals.orderCount} orders`
    },
    {
      label: "Approved distributors",
      value: String(approvedDistributors.length),
      change: `${pendingRegistrations.length} pending`,
      changeClassName: pendingRegistrations.length ? "text-highlight-600" : "text-accent-600"
    },
    {
      label: "Customers",
      value: String(customers.length),
      change: `${activeCustomers} active`
    },
    {
      label: "Pending withdrawals",
      value: String(pendingWithdrawals.length),
      change: formatCurrency(pendingWithdrawals.reduce((sum, request) => sum + request.amount, 0)),
      changeClassName: pendingWithdrawals.length ? "text-highlight-600" : "text-accent-600"
    }
  ];

  return (
    <div className="space-y-8">
      <Notice title="Admin demo console">
        Actions update mock data in this browser session only. No real payouts, emails, shipping,
        or identity checks are performed. Admin access requires a staff sign-in.
      </Notice>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard key={item.label} {...item} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <Panel
          title="Monthly sales"
          description="Last 6 months of demo order value (excludes cancelled)"
          action={
            <RouteLink to="/admin/reports" className={linkClass}>
              Sales report <ArrowUpRight className="h-4 w-4" />
            </RouteLink>
          }
        >
          <ColumnChart
            data={monthly}
            formatValue={compactCurrency}
            ariaLabel="Monthly demo sales for the last six months"
          />
        </Panel>

        <Panel
          title="Recent orders"
          description="Latest activity across the demo storefront"
          action={
            <RouteLink to="/admin/orders" className={linkClass}>
              All orders <ArrowUpRight className="h-4 w-4" />
            </RouteLink>
          }
        >
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div
                key={order.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-base-200 bg-base-50 p-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-base-900">
                    {order.id} · {order.customerName}
                  </p>
                  <p className="text-xs text-base-500">
                    {formatDate(order.date)} · {order.pv} PV ·{" "}
                    {order.distributorName ? `via ${order.distributorName}` : "Storefront"}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-base-900">
                    {formatCurrency(order.total)}
                  </span>
                  <StatusBadge>{order.status}</StatusBadge>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel
          title="Distributor registrations"
          description="Applications waiting for approval or rejection"
          action={
            <RouteLink to="/admin/distributors" className={linkClass}>
              Manage <ArrowUpRight className="h-4 w-4" />
            </RouteLink>
          }
        >
          {pendingRegistrations.length ? (
            <div className="space-y-3">
              {pendingRegistrations.map((entry) => (
                <div
                  key={entry.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-base-200 bg-base-50 p-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-500/20 text-xs font-semibold text-brand-700">
                      {entry.initials}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-base-900">{entry.name}</p>
                      <p className="text-xs text-base-500">
                        {entry.id} · Sponsor: {entry.sponsorName}
                      </p>
                    </div>
                  </div>
                  <StatusBadge>{entry.status}</StatusBadge>
                </div>
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-dashed border-base-300 bg-base-50 p-6 text-center text-sm text-base-500">
              No distributor registrations are waiting for review.
            </p>
          )}
          <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-base-200 pt-4 text-xs text-base-500">
            <span className="inline-flex items-center gap-1.5">
              <UserPlus className="h-4 w-4 text-brand-500" />
              {pendingRegistrations.length} awaiting decision
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-accent-500" />
              {pendingVerifications.length} verification packet
              {pendingVerifications.length === 1 ? "" : "s"} in review
            </span>
          </div>
        </Panel>

        <Panel
          title="Withdrawal requests"
          description="Demo payouts awaiting review"
          action={
            <RouteLink to="/admin/withdrawals" className={linkClass}>
              Review requests <ArrowUpRight className="h-4 w-4" />
            </RouteLink>
          }
        >
          {pendingWithdrawals.length ? (
            <div className="space-y-3">
              {pendingWithdrawals.slice(0, 4).map((request) => (
                <div
                  key={request.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-base-200 bg-base-50 p-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-base-900">
                      {request.partnerName} · {formatCurrency(request.amount)}
                    </p>
                    <p className="text-xs text-base-500">
                      {request.id} · {request.method} · {formatDate(request.requestedAt)}
                    </p>
                  </div>
                  <StatusBadge>{request.status}</StatusBadge>
                </div>
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-dashed border-base-300 bg-base-50 p-6 text-center text-sm text-base-500">
              No withdrawal requests waiting for review.
            </p>
          )}
          <p className="mt-4 border-t border-base-200 pt-4 text-xs leading-relaxed text-base-500">
            Pending total:{" "}
            <span className="font-semibold text-base-700">
              {formatCurrency(pendingWithdrawals.reduce((sum, request) => sum + request.amount, 0))}
            </span>{" "}
            · Approving or rejecting updates mock data only.
          </p>
        </Panel>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Panel
          title="Top products by sales value"
          description="All demo orders, excluding cancelled"
          action={
            <RouteLink to="/admin/products" className={linkClass}>
              Products <ArrowUpRight className="h-4 w-4" />
            </RouteLink>
          }
        >
          <RankedBars
            data={topProducts}
            formatValue={formatCurrency}
            formatMeta={(item) => `${formatNumber(item.units)} units`}
          />
        </Panel>

        <div className="flex flex-col justify-between rounded-2xl border border-base-200 bg-base-900 p-6 text-white shadow-soft">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-base-200">
              <ShieldCheck className="h-4 w-4 text-accent-300" />
              Compliance snapshot
            </div>
            <p className="mt-3 text-sm leading-relaxed text-base-200">
              100% of sample commissions are volume-based. No recruitment bonuses, sign-up fees,
              or pay-to-join rewards exist in the plan. Sample commission entries:{" "}
              {liveCommissions.length} ({formatCurrency(Number(commissionTotal.toFixed(2)))}).
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3 text-xs text-base-300">
              <RouteLink
                to="/admin/verification"
                className="rounded-xl border border-white/10 bg-white/5 p-3 transition hover:bg-white/10"
              >
                <p className="font-semibold text-white">Verification queue</p>
                <p className="mt-1">{pendingVerifications.length} in review</p>
              </RouteLink>
              <RouteLink
                to="/admin/content"
                className="rounded-xl border border-white/10 bg-white/5 p-3 transition hover:bg-white/10"
              >
                <p className="flex items-center gap-1.5 font-semibold text-white">
                  <Mail className="h-3.5 w-3.5" /> Contact inbox
                </p>
                <p className="mt-1">{unreadMessages} unread of {contactMessages.length}</p>
              </RouteLink>
            </div>
          </div>
          <div className="mt-5 border-t border-white/10 pt-4 text-xs text-base-300">
            Announcement bar:{" "}
            <span className="font-medium text-white">
              {siteContent.announcement ? "Published" : "Hidden"}
            </span>{" "}
            ·{" "}
            <RouteLink to="/admin/content" className="font-semibold text-white underline-offset-4 hover:underline">
              Edit website content
            </RouteLink>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
