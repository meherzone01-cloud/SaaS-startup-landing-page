import { useState } from "react";
import { RotateCcw, Save, Settings2 } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import { RankedBars } from "../components/ui/Charts.jsx";
import Notice from "../components/ui/Notice.jsx";
import Panel from "../components/ui/Panel.jsx";
import PillGroup from "../components/ui/PillGroup.jsx";
import StatCard from "../components/ui/StatCard.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import { Alert, Input } from "../components/ui/Field.jsx";
import { defaultCommissionRates } from "../data/operations.js";
import { formatCurrency, formatDate, formatNumber } from "../lib/format.js";
import { getCommissionByLevel } from "../lib/reports.js";
import { useDemoStore } from "../state/DemoStore.jsx";

const ledgerFilters = ["All", "Pending clearance", "Approved", "Paid", "Void"];
const levelLabels = ["Level 1", "Level 2", "Level 3", "Level 4", "Level 5"];

const AdminCommissions = () => {
  const {
    commissionLedger,
    commissionRates,
    commissionPlan,
    updateCommissionRates,
    resetCommissionRates
  } = useDemoStore();
  const [draft, setDraft] = useState({
    personal: String(commissionRates.personal),
    levels: commissionRates.levels.map(String)
  });
  const [rateFeedback, setRateFeedback] = useState(null);
  const [filter, setFilter] = useState("All");

  const liveEntries = commissionLedger.filter((entry) => entry.status !== "Void");
  const total = liveEntries.reduce((sum, entry) => sum + entry.amount, 0);
  const pending = liveEntries
    .filter((entry) => entry.status === "Pending clearance")
    .reduce((sum, entry) => sum + entry.amount, 0);
  const paid = liveEntries
    .filter((entry) => entry.status === "Paid" || entry.status === "Approved")
    .reduce((sum, entry) => sum + entry.amount, 0);
  const totalVolume = liveEntries.reduce((sum, entry) => sum + entry.volume, 0);
  const byLevel = getCommissionByLevel(commissionLedger).map((item) => ({
    label: item.label,
    value: item.amount,
    count: item.count
  }));
  const visibleEntries =
    filter === "All"
      ? commissionLedger
      : commissionLedger.filter((entry) => entry.status === filter);

  const updateDraft = (key, index) => (event) => {
    const value = event.target.value;
    setDraft((prev) =>
      index === undefined
        ? { ...prev, personal: value }
        : { ...prev, levels: prev.levels.map((item, i) => (i === index ? value : item)) }
    );
    setRateFeedback(null);
  };

  const handleSaveRates = (event) => {
    event.preventDefault();
    const result = updateCommissionRates({
      personal: Number(draft.personal),
      levels: draft.levels.map(Number)
    });
    if (!result.ok) {
      setRateFeedback({ type: "error", message: result.error });
      return;
    }
    setRateFeedback({
      type: "success",
      message:
        "Commission rates saved. New demo orders will use these percentages; existing ledger entries keep the rate applied when they were created."
    });
  };

  const handleResetRates = () => {
    resetCommissionRates();
    setDraft({
      personal: String(defaultCommissionRates.personal),
      levels: defaultCommissionRates.levels.map(String)
    });
    setRateFeedback({
      type: "success",
      message: "Commission rates restored to the default demo values."
    });
  };

  return (
    <div className="space-y-8">
      <Notice title="Commission reports & plan settings (demo)">
        All figures are calculated from the sample ledger. Rates are configurable demonstration
        values and do not represent an approved official compensation plan. Commissions are paid
        on eligible product sales volume only — never on registration, joining, or recruitment.
      </Notice>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Sample commissions" value={formatCurrency(Number(total.toFixed(2)))} change={`${liveEntries.length} live entries`} />
        <StatCard
          label="Pending clearance"
          value={formatCurrency(Number(pending.toFixed(2)))}
          change="7-day window"
          changeClassName="text-highlight-600"
        />
        <StatCard label="Approved & paid (demo)" value={formatCurrency(Number(paid.toFixed(2)))} change="No money moved" />
        <StatCard label="Volume in ledger" value={`${formatNumber(totalVolume)} PV`} change="Products only" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <Panel title="Commission settings" description="Keep rates configurable until the plan is approved">
          <form onSubmit={handleSaveRates} className="space-y-4" noValidate>
            <div className="rounded-2xl border border-base-200 bg-base-50 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-base-900">
                <Settings2 className="h-4 w-4 text-brand-600" /> Basic unilevel percentages
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Input
                  id="rate-personal"
                  label="Personal sales (%)"
                  type="number"
                  min="0"
                  max="100"
                  step="0.1"
                  value={draft.personal}
                  onChange={updateDraft("personal")}
                  required
                />
                {levelLabels.map((label, index) => (
                  <Input
                    key={label}
                    id={`rate-level-${index + 1}`}
                    label={`${label} (%)`}
                    type="number"
                    min="0"
                    max="100"
                    step="0.1"
                    value={draft.levels[index]}
                    onChange={updateDraft(`level-${index + 1}`, index)}
                    required
                  />
                ))}
              </div>
            </div>

            {rateFeedback ? (
              <Alert tone={rateFeedback.type === "error" ? "error" : "success"}>
                {rateFeedback.message}
              </Alert>
            ) : null}

            <div className="flex flex-wrap gap-3">
              <Button type="submit">
                <Save className="h-4 w-4" /> Save rates
              </Button>
              <Button type="button" variant="secondary" onClick={handleResetRates}>
                <RotateCcw className="h-4 w-4" /> Reset defaults
              </Button>
            </div>

            <div className="border-t border-base-200 pt-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-base-400">
                Currently applied plan
              </p>
              <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
                {commissionPlan.map((item) => (
                  <span
                    key={item.key}
                    className="rounded-full border border-base-200 bg-white px-3 py-1.5 text-base-600"
                  >
                    {item.label} <span className="text-brand-700">{item.rate}</span>
                  </span>
                ))}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-base-500">
                No commission is ever paid for joining, registration, or enrolling a distributor.
                Rates should be locked only once the official plan has been approved and reviewed
                for each market.
              </p>
            </div>
          </form>
        </Panel>

        <Panel title="Commission report by level" description="Sample ledger totals by unilevel level">
          <RankedBars
            data={byLevel}
            formatValue={(value) => formatCurrency(Number(value.toFixed(2)))}
            formatMeta={(item) => `${item.count} entries`}
            barClass="bg-accent-500"
            emptyLabel="No commission entries recorded yet."
          />
          <div className="mt-5 grid gap-3 text-xs text-base-500 sm:grid-cols-3">
            <div className="rounded-xl border border-base-200 bg-base-50 p-3">
              <p className="font-semibold text-base-700">Personal</p>
              <p className="mt-1">Orders through a distributor&apos;s own referral code.</p>
            </div>
            <div className="rounded-xl border border-base-200 bg-base-50 p-3">
              <p className="font-semibold text-base-700">Levels 1–5</p>
              <p className="mt-1">Overrides on eligible volume from team orders.</p>
            </div>
            <div className="rounded-xl border border-base-200 bg-base-50 p-3">
              <p className="font-semibold text-base-700">Void</p>
              <p className="mt-1">Entries linked to cancelled orders are excluded.</p>
            </div>
          </div>
        </Panel>
      </div>

      <Panel title="Sample commission ledger" description={`${visibleEntries.length} of ${commissionLedger.length} entries shown`}>
        <div className="flex flex-col gap-4">
          <PillGroup options={ledgerFilters} value={filter} onChange={setFilter} label="Filter commission entries by status" />
          <div className="relative overflow-x-auto rounded-2xl border border-base-200">
            <table className="w-full min-w-[980px] text-left text-sm">
              <thead className="bg-base-50">
                <tr className="text-xs uppercase tracking-[0.15em] text-base-500">
                  <th scope="col" className="px-4 py-3 font-semibold">Entry</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Date</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Order</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Source</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Level</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Volume</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Rate</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Amount</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {visibleEntries.map((entry) => (
                  <tr key={entry.id} className="border-t border-base-100">
                    <td className="whitespace-nowrap px-4 py-3 font-medium text-base-900">{entry.id}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-base-600">{formatDate(entry.date)}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-base-600">{entry.orderId}</td>
                    <td className="px-4 py-3 text-base-600">{entry.source}</td>
                    <td className="px-4 py-3 text-base-600">{entry.level}</td>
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
                {!visibleEntries.length ? (
                  <tr>
                    <td colSpan={9} className="px-4 py-10 text-center text-sm text-base-500">
                      No commission entries match this filter.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
          <p className="text-xs leading-relaxed text-base-500">
            Ledger entries are mock data and illustrations only. A live deployment would post
            commission lines through server-side jobs tied to paid, eligible orders and would keep
            an immutable audit trail.
          </p>
        </div>
      </Panel>
    </div>
  );
};

export default AdminCommissions;
