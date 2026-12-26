import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import Notice from "../components/ui/Notice.jsx";
import Panel from "../components/ui/Panel.jsx";
import PillGroup from "../components/ui/PillGroup.jsx";
import StatCard from "../components/ui/StatCard.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import { formatCurrency, formatDate, formatNumber } from "../lib/format.js";
import { RouteLink } from "../router/Router.jsx";
import { useDemoStore } from "../state/DemoStore.jsx";

const filters = ["All", "Pending clearance", "Approved", "Paid", "Void"];

const DistributorCommissions = () => {
  const { commissionLedger, commissionPlan, activePartner } = useDemoStore();
  const [filter, setFilter] = useState("All");

  const entries =
    filter === "All"
      ? commissionLedger
      : commissionLedger.filter((entry) => entry.status === filter);

  const liveEntries = commissionLedger.filter((entry) => entry.status !== "Void");
  const total = liveEntries.reduce((sum, entry) => sum + entry.amount, 0);
  const pendingClearance = liveEntries
    .filter((entry) => entry.status === "Pending clearance")
    .reduce((sum, entry) => sum + entry.amount, 0);
  const paidEntries = liveEntries.filter((entry) => entry.status === "Paid");
  const paidTotal = paidEntries.reduce((sum, entry) => sum + entry.amount, 0);
  const totalVolume = liveEntries.reduce((sum, entry) => sum + entry.volume, 0);

  return (
    <div className="space-y-8">
      <Notice title="Demo ledger">
        Commission entries are mock data. Rates apply only to eligible product sales volume — never
        to recruitment, enrolment, or registration fees. New demo orders placed with your referral
        code appear at the top of this ledger.
      </Notice>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Commission overview"
          value={formatCurrency(total)}
          change={`${liveEntries.length} live entries`}
        />
        <StatCard
          label="Pending clearance"
          value={formatCurrency(Number(pendingClearance.toFixed(2)))}
          change="7-day window"
          changeClassName="text-highlight-600"
        />
        <StatCard
          label="Paid out (demo)"
          value={formatCurrency(Number(paidTotal.toFixed(2)))}
          change={`${paidEntries.length} entries`}
        />
        <StatCard
          label="Volume in ledger"
          value={`${formatNumber(totalVolume)} PV`}
          change={`${activePartner.id} · sample`}
        />
      </div>

      <Panel
        title="Commission overview & history"
        description="Every line item is tied to a customer product order"
        action={
          <Button as={RouteLink} to="/distributor/sales" variant="secondary" size="sm">
            Sales history <ArrowUpRight className="h-4 w-4" />
          </Button>
        }
      >
        <PillGroup options={filters} value={filter} onChange={setFilter} label="Filter ledger by status" />

        <div className="mt-5 grid gap-2 rounded-2xl border border-base-200 bg-base-50 p-4 text-xs font-semibold sm:grid-cols-3 lg:grid-cols-6">
          {commissionPlan.map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between gap-2 rounded-xl bg-white px-3 py-2"
            >
              <span className="text-base-500">{item.label}</span>
              <span className="text-brand-700">{item.rate}</span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs leading-relaxed text-base-500">
          Rates shown are configurable demo values and may change until the official compensation
          plan is approved. Historic ledger entries keep the rate label applied at the time.
        </p>

        <div className="relative mt-5 overflow-x-auto rounded-2xl border border-base-200">
          <table className="w-full min-w-[980px] text-left text-sm">
            <thead className="bg-base-50">
              <tr className="text-xs uppercase tracking-[0.15em] text-base-500">
                <th scope="col" className="px-4 py-3 font-semibold">Date</th>
                <th scope="col" className="px-4 py-3 font-semibold">Order</th>
                <th scope="col" className="px-4 py-3 font-semibold">Source</th>
                <th scope="col" className="px-4 py-3 font-semibold">Level</th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">Volume</th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">Rate</th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">Commission</th>
                <th scope="col" className="px-4 py-3 font-semibold">Status</th>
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
          Pending entries clear after the 7-day customer guarantee window. Entries tied to a
          cancelled order are marked Void. All figures shown are mock data.
        </p>
      </Panel>
    </div>
  );
};

export default DistributorCommissions;
