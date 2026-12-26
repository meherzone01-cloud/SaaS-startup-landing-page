import { ArrowUpRight, ShieldCheck, UserCheck } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import CopyField from "../components/ui/CopyField.jsx";
import Notice from "../components/ui/Notice.jsx";
import Panel from "../components/ui/Panel.jsx";
import StatCard from "../components/ui/StatCard.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import {
  commissionLedger,
  demoDistributor,
  referralLinks,
  teamLevels
} from "../data/portal.js";
import { formatCurrency, formatDate, formatNumber } from "../lib/format.js";
import { RouteLink } from "../router/Router.jsx";
import { useDemoStore } from "../state/DemoStore.jsx";

const DistributorOverview = () => {
  const { partnerVerification, partnerWithdrawals } = useDemoStore();

  const pendingClearance = commissionLedger
    .filter((entry) => entry.status === "Pending clearance")
    .reduce((sum, entry) => sum + entry.amount, 0);
  const monthTotal = commissionLedger.reduce((sum, entry) => sum + entry.amount, 0);
  const recentEntries = commissionLedger.slice(0, 5);
  const teamSize = teamLevels.reduce((sum, level) => sum + level.memberCount, 0);
  const maxLevelVolume = teamLevels[0].volume;
  const openWithdrawals = partnerWithdrawals.filter(
    (request) => request.status === "Pending review" || request.status === "Approved"
  ).length;
  const primaryLink = referralLinks[0];

  const stats = [
    {
      label: "Personal volume",
      value: `${formatNumber(demoDistributor.personalVolume)} PV`,
      change: "+8.2%"
    },
    {
      label: "Team volume",
      value: `${formatNumber(demoDistributor.teamVolume)} PV`,
      change: "+12.4%"
    },
    {
      label: "Pending clearance",
      value: formatCurrency(pendingClearance),
      change: "7 days",
      changeClassName: "text-highlight-600"
    },
    {
      label: "This month's commissions",
      value: formatCurrency(monthTotal),
      change: "+9.1%"
    }
  ];

  return (
    <div className="space-y-8">
      <Notice title="Demo workspace">
        Volume, commissions, and balances are mock data. No real payments or payouts are
        processed.
      </Notice>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard key={item.label} {...item} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <Panel
            title="Your referral link"
            description="Share this link to send customers straight to your Solenne catalogue"
            action={
              <RouteLink
                to="/distributor/referrals"
                className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600"
              >
                All links <ArrowUpRight className="h-4 w-4" />
              </RouteLink>
            }
          >
            <CopyField
              value={primaryLink.url}
              label="Personal referral link"
              id="overview-referral"
            />
            <div className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
              <div className="rounded-2xl border border-base-200 bg-base-50 p-4">
                <p className="text-xs uppercase text-base-500">Visits</p>
                <p className="mt-1 text-xl font-semibold text-base-900">
                  {formatNumber(primaryLink.visits)}
                </p>
              </div>
              <div className="rounded-2xl border border-base-200 bg-base-50 p-4">
                <p className="text-xs uppercase text-base-500">Customers</p>
                <p className="mt-1 text-xl font-semibold text-base-900">
                  {primaryLink.customers}
                </p>
              </div>
              <div className="rounded-2xl border border-base-200 bg-base-50 p-4">
                <p className="text-xs uppercase text-base-500">Levels paid</p>
                <p className="mt-1 text-xl font-semibold text-base-900">5</p>
              </div>
            </div>
          </Panel>

          <Panel
            title="Volume by level"
            description={`${teamSize} distributors across 5 unilevel levels`}
          >
            <div className="space-y-5">
              {teamLevels.map((level) => (
                <div key={level.level}>
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="font-semibold text-base-900">
                      Level {level.level}
                      <span className="ml-2 rounded-full bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-700">
                        {level.rate} rate
                      </span>
                    </span>
                    <span className="text-base-600">{formatNumber(level.volume)} PV</span>
                  </div>
                  <div className="mt-2 h-2 w-full rounded-full bg-base-100">
                    <div
                      className="h-2 rounded-full bg-brand-500"
                      style={{
                        width: `${Math.round((level.volume / maxLevelVolume) * 100)}%`
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm text-base-500">
              Rates shown are paid on product sales volume generated by verified customers. No
              recruitment or sign-up fees are ever commissioned.
            </p>
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel
            title="Recent commission activity"
            description="Latest entries in your ledger"
            action={
              <RouteLink
                to="/distributor/commissions"
                className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600"
              >
                Full ledger <ArrowUpRight className="h-4 w-4" />
              </RouteLink>
            }
          >
            <div className="space-y-3 text-sm text-base-600">
              {recentEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-base-900">{entry.source}</p>
                    <p className="text-xs text-base-400">
                      {formatDate(entry.date)} · {entry.level}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-base-900">{formatCurrency(entry.amount)}</p>
                    <StatusBadge>{entry.status}</StatusBadge>
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Verification" description="Required before withdrawal requests">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-base-900">
                <UserCheck className="h-4 w-4 text-brand-500" />
                Distributor verification
              </div>
              <StatusBadge>{partnerVerification.status}</StatusBadge>
            </div>
            <p className="mt-3 text-sm text-base-600">
              {partnerVerification.status === "Approved"
                ? "Your identity and tax details are confirmed. Withdrawal requests are unlocked."
                : "Complete identity and tax checks to unlock demo withdrawal requests."}
            </p>
            <Button as={RouteLink} to="/distributor/verification" variant="secondary" className="mt-4 w-full">
              View verification
            </Button>
          </Panel>

          <div className="rounded-2xl border border-base-200 bg-base-900 p-6 text-white shadow-soft">
            <div className="flex items-center gap-2 text-sm font-semibold text-base-200">
              <ShieldCheck className="h-4 w-4 text-accent-300" />
              Product-first guarantee
            </div>
            <p className="mt-3 text-sm text-base-200">
              Every commission this month came from product sales volume. Enrolling a distributor
              never generates a commission.
            </p>
            <div className="mt-4 h-2 w-full rounded-full bg-white/10">
              <div className="h-2 w-full rounded-full bg-accent-400" />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-base-300">
              <span>Open withdrawal requests: {openWithdrawals}</span>
              <RouteLink
                to="/distributor/withdrawals"
                className="font-semibold text-white underline-offset-4 hover:underline"
              >
                Withdrawals
              </RouteLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DistributorOverview;
