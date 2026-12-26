import { ArrowUpRight, ShieldCheck } from "lucide-react";
import Notice from "../components/ui/Notice.jsx";
import Panel from "../components/ui/Panel.jsx";
import StatCard from "../components/ui/StatCard.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import { products } from "../data/catalog.js";
import { adminTopProducts } from "../data/portal.js";
import { formatCurrency, formatDate, formatNumber } from "../lib/format.js";
import { RouteLink } from "../router/Router.jsx";
import { useDemoStore } from "../state/DemoStore.jsx";

const initials = (name) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

const AdminDashboard = () => {
  const { verificationRequests, withdrawals } = useDemoStore();

  const pendingVerifications = verificationRequests.filter(
    (request) => request.status === "In review"
  );
  const pendingWithdrawals = withdrawals.filter(
    (request) => request.status === "Pending review"
  );
  const pendingWithdrawalTotal = pendingWithdrawals.reduce(
    (sum, request) => sum + request.amount,
    0
  );
  const reviewedCount = verificationRequests.length - pendingVerifications.length;
  const reviewPercent = Math.round((reviewedCount / verificationRequests.length) * 100);

  const topProductRows = adminTopProducts
    .map((row) => ({
      ...row,
      product: products.find((product) => product.id === row.productId)
    }))
    .filter((row) => row.product);
  const maxVolume = topProductRows[0]?.volume || 1;

  const stats = [
    { label: "Active distributors", value: "1,248", change: "+42 this month" },
    { label: "Product volume (30 days)", value: "$1.24M", change: "+12.6%" },
    {
      label: "Pending verifications",
      value: pendingVerifications.length,
      change: "Awaiting review",
      changeClassName: "text-highlight-600"
    },
    {
      label: "Pending withdrawals",
      value: pendingWithdrawals.length,
      change: formatCurrency(pendingWithdrawalTotal),
      changeClassName: "text-highlight-600"
    }
  ];

  return (
    <div className="space-y-8">
      <Notice title="Admin demo console">
        Actions update mock data in this browser session only. No real payouts, emails, or
        identity checks are performed.
      </Notice>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard key={item.label} {...item} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel
          title="Distributor verification"
          description="Requests waiting for review"
          action={
            <RouteLink
              to="/admin/verification"
              className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600"
            >
              Open queue <ArrowUpRight className="h-4 w-4" />
            </RouteLink>
          }
        >
          {pendingVerifications.length ? (
            <div className="space-y-3">
              {pendingVerifications.slice(0, 3).map((request) => (
                <div
                  key={request.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-base-200 bg-base-50 p-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-500/20 text-xs font-semibold text-brand-700">
                      {initials(request.name)}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-base-900">{request.name}</p>
                      <p className="text-xs text-base-500">
                        {request.country} · Submitted {formatDate(request.submittedAt)}
                      </p>
                    </div>
                  </div>
                  <StatusBadge>{request.status}</StatusBadge>
                </div>
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-dashed border-base-300 bg-base-50 p-6 text-center text-sm text-base-500">
              No verification requests waiting for review.
            </p>
          )}
        </Panel>

        <Panel
          title="Withdrawal requests"
          description="Demo payouts awaiting review"
          action={
            <RouteLink
              to="/admin/withdrawals"
              className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600"
            >
              Review requests <ArrowUpRight className="h-4 w-4" />
            </RouteLink>
          }
        >
          {pendingWithdrawals.length ? (
            <div className="space-y-3">
              {pendingWithdrawals.slice(0, 3).map((request) => (
                <div
                  key={request.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-base-200 bg-base-50 p-4"
                >
                  <div>
                    <p className="text-sm font-semibold text-base-900">
                      {request.partnerName} · {formatCurrency(request.amount)}
                    </p>
                    <p className="text-xs text-base-500">
                      {request.method} · {formatDate(request.requestedAt)}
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
        </Panel>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Panel title="Top products by volume" description="Last 30 days (mock)">
          <div className="space-y-5">
            {topProductRows.map((row) => (
              <div key={row.productId} className="flex items-center gap-4">
                <img
                  src={row.product.image}
                  alt=""
                  className="h-12 w-12 shrink-0 rounded-xl border border-base-200 object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="font-semibold text-base-900">{row.product.name}</span>
                    <span className="text-base-600">{formatCurrency(row.volume)}</span>
                  </div>
                  <div className="mt-2 h-2 w-full rounded-full bg-base-100">
                    <div
                      className="h-2 rounded-full bg-brand-500"
                      style={{ width: `${Math.round((row.volume / maxVolume) * 100)}%` }}
                    />
                  </div>
                  <p className="mt-1 text-xs text-base-500">
                    {formatNumber(row.units)} units sold
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <div className="rounded-2xl border border-base-200 bg-base-900 p-6 text-white shadow-soft">
          <div className="flex items-center gap-2 text-sm font-semibold text-base-200">
            <ShieldCheck className="h-4 w-4 text-accent-300" />
            Compliance snapshot
          </div>
          <p className="mt-3 text-sm text-base-200">
            100% of commissions are volume-based. No recruitment bonuses, sign-up fees, or
            pay-to-join rewards exist in the plan.
          </p>
          <div className="mt-5 flex items-center justify-between text-xs text-base-300">
            <span>Verification queue reviewed</span>
            <span>
              {reviewedCount} of {verificationRequests.length}
            </span>
          </div>
          <div className="mt-2 h-2 w-full rounded-full bg-white/10">
            <div
              className="h-2 rounded-full bg-accent-400"
              style={{ width: `${reviewPercent}%` }}
            />
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-base-300">
            <span>Withdrawals pending review: {pendingWithdrawals.length}</span>
            <RouteLink
              to="/admin/withdrawals"
              className="font-semibold text-white underline-offset-4 hover:underline"
            >
              Open queue
            </RouteLink>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
