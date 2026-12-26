import { useState } from "react";
import Notice from "../components/ui/Notice.jsx";
import Panel from "../components/ui/Panel.jsx";
import StatCard from "../components/ui/StatCard.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import { commissionLedger, commissionPlan } from "../data/portal.js";
import { formatCurrency, formatDate, formatNumber } from "../lib/format.js";

const filters = ["All", "Pending clearance", "Approved", "Paid"];

const DistributorCommissions = () => {
  const [filter, setFilter] = useState("All");

  const entries =
    filter === "All"
      ? commissionLedger
      : commissionLedger.filter((entry) => entry.status === filter);

  const monthTotal = commissionLedger.reduce((sum, entry) => sum + entry.amount, 0);
  const pendingClearance = commissionLedger
    .filter((entry) => entry.status === "Pending clearance")
    .reduce((sum, entry) => sum + entry.amount, 0);
  const paidEntries = commissionLedger.filter((entry) => entry.status === "Paid");
  const paidTotal = paidEntries.reduce((sum, entry) => sum + entry.amount, 0);
  const totalVolume = commissionLedger.reduce((sum, entry) => sum + entry.volume, 0);

  return (
    <div className="space-y-8">
      <Notice title="Demo ledger">
        Commission entries are mock data. Rates apply only to product sales volume — never to
        recruitment, enrolment, or sign-up fees.
      </Notice>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Ledger total (Dec 2026)"
          value={formatCurrency(monthTotal)}
          change="+9.1%"
        />
        <StatCard
          label="Pending clearance"
          value={formatCurrency(pendingClearance)}
          change="7-day window"
          changeClassName="text-highlight-600"
        />
        <StatCard
          label="Paid out"
          value={formatCurrency(paidTotal)}
          change={`${paidEntries.length} entries`}
        />
        <StatCard
          label="Volume in ledger"
          value={`${formatNumber(totalVolume)} PV`}
          change={`${commissionLedger.length} orders`}
        />
      </div>

      <Panel
        title="Unilevel sales commission ledger"
        description="Every line item is tied to a customer product order"
      >
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter ledger by status"
        >
          {filters.map((item) => {
            const active = item === filter;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(item)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  active
                    ? "border-brand-600 bg-brand-600 text-white"
                    : "border-base-200 bg-white text-base-600 hover:border-brand-300 hover:text-brand-700"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="mt-5 grid gap-2 rounded-2xl border border-base-200 bg-base-50 p-4 text-xs font-semibold sm:grid-cols-3 lg:grid-cols-6">
          {commissionPlan.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between gap-2 rounded-xl bg-white px-3 py-2"
            >
              <span className="text-base-500">{item.label}</span>
              <span className="text-brand-700">{item.rate}</span>
            </div>
          ))}
        </div>

        <div className="mt-5 overflow-x-auto rounded-2xl border border-base-200">
          <table className="w-full min-w-[960px] text-left text-sm">
            <thead className="bg-base-50">
              <tr className="text-xs uppercase tracking-[0.15em] text-base-500">
                <th scope="col" className="px-4 py-3 font-semibold">
                  Date
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Order
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Source
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Level
                </th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">
                  Volume
                </th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">
                  Rate
                </th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">
                  Commission
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry) => (
                <tr key={entry.id} className="border-t border-base-100">
                  <td className="whitespace-nowrap px-4 py-3 text-base-600">
                    {formatDate(entry.date)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-medium text-base-900">
                    {entry.orderId}
                  </td>
                  <td className="px-4 py-3 text-base-600">{entry.source}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
                        entry.level === "Personal"
                          ? "bg-brand-50 text-brand-700"
                          : "bg-base-100 text-base-600"
                      }`}
                    >
                      {entry.level}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right text-base-900">
                    {formatNumber(entry.volume)} PV
                  </td>
                  <td className="px-4 py-3 text-right text-base-600">{entry.rateLabel}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-right font-semibold text-base-900">
                    {formatCurrency(entry.amount)}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge>{entry.status}</StatusBadge>
                  </td>
                </tr>
              ))}
              {!entries.length ? (
                <tr>
                  <td colSpan={8} className="px-4 py-10 text-center text-sm text-base-500">
                    No ledger entries match this filter.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-sm text-base-500">
          Pending entries clear after the 7-day customer guarantee window. All figures shown are
          mock data.
        </p>
      </Panel>
    </div>
  );
};

export default DistributorCommissions;
