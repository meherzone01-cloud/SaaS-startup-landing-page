import { ArrowUpRight, ShieldCheck, UserCheck } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import CopyField from "../components/ui/CopyField.jsx";
import Notice from "../components/ui/Notice.jsx";
import Panel from "../components/ui/Panel.jsx";
import StatCard from "../components/ui/StatCard.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import { teamLevels } from "../data/portal.js";
import { formatCurrency, formatDate, formatNumber } from "../lib/format.js";
import { RouteLink } from "../router/Router.jsx";
import { useDemoStore } from "../state/DemoStore.jsx";

const DistributorOverview = () => {
  const { activePartner, commissionLedger, partnerVerification, partnerWithdrawals } =
    useDemoStore();

  const liveEntries = commissionLedger.filter((entry) => entry.status !== "Void");
  const pendingClearance = liveEntries
    .filter((entry) => entry.status === "Pending clearance")
    .reduce((sum, entry) => sum + entry.amount, 0);
  const monthTotal = liveEntries.reduce((sum, entry) => sum + entry.amount, 0);
  const recentEntries = commissionLedger.slice(0, 5);
  const teamSize = teamLevels.reduce((sum, level) => sum + level.memberCount, 0);
  const maxLevelVolume = teamLevels[0].volume;
  const openWithdrawals = partnerWithdrawals.filter(
    (request) => request.status === "Pending review" || request.status === "Approved"
  ).length;
  const isPrimaryDemoPartner = activePartner.id === "PT-1042";
  const primaryLink = {
    url: activePartner.referralLink,
    code: activePartner.referralCode,
    visits: isPrimaryDemoPartner ? 482 : 0,
    customers: isPrimaryDemoPartner ? 37 : 0
  };

  const stats = [
    {
      label: "Personal volume",
      value: `${formatNumber(activePartner.personalVolume || 0)} PV`,
      change: activePartner.rank || "Partner"
    },
    {
      label: "Team volume",
      value: `${formatNumber(activePartner.teamVolume || 0)} PV`,
      change: `${teamSize} partners`
    },
    {
      label: "Pending clearance",
      value: formatCurrency(pendingClearance),
      change: "7 days",
      changeClassName: "text-highlight-600"
    },
    {
      label: "Sample commissions to date",
      value: formatCurrency(monthTotal),
      change: `${liveEntries.length} entries`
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
                <p className="text-xs uppercase text-base-500">Referral code</p>
                <p className="mt-1 text-lg font-semibold text-base-900">{primaryLink.code}</p>
              </div>
              <div className="rounded-2xl border border-base-200 bg-base-50 p-4">
                <p className="text-xs uppercase text-base-500">Link visits (demo)</p>
                <p className="mt-1 text-xl font-semibold text-base-900">
                  {formatNumber(primaryLink.visits)}
                </p>
              </div>
              <div className="rounded-2xl border border-base-200 bg-base-50 p-4">
                <p className="text-xs uppercase text-base-500">Referred customers</p>
                <p className="mt-1 text-xl font-semibold text-base-900">
                  {primaryLink.customers}
                </p>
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
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-base-500">
                Rates shown are paid on product sales volume generated by verified customers. No
                recruitment or sign-up fees are ever commissioned.
              </p>
              <RouteLink
                to="/distributor/team"
                className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600"
              >
                Open team <ArrowUpRight className="h-4 w-4" />
              </RouteLink>
            </div>
          </Panel>

          <Panel
            title="Product sales history"
            description="Orders attributed to your distributor ID"
            action={
              <RouteLink
                to="/distributor/sales"
                className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600"
              >
                View sales <ArrowUpRight className="h-4 w-4" />
              </RouteLink>
            }
          >
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-base-200 bg-base-50 p-4 text-sm">
                <p className="text-xs uppercase text-base-500">Sales volume</p>
                <p className="mt-1 text-xl font-semibold text-base-900">
                  {formatNumber(activePartner.personalVolume || 0)} PV
                </p>
              </div>
              <div className="rounded-2xl border border-base-200 bg-base-50 p-4 text-sm">
                <p className="text-xs uppercase text-base-500">Rank</p>
                <p className="mt-1 text-xl font-semibold text-base-900">
                  {activePartner.rank || "Partner"}
                </p>
              </div>
              <div className="rounded-2xl border border-base-200 bg-base-50 p-4 text-sm">
                <p className="text-xs uppercase text-base-500">Partner ID</p>
                <p className="mt-1 text-xl font-semibold text-base-900">{activePartner.id}</p>
              </div>
            </div>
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
                  <div className="min-w-0">
                    <p className="truncate text-base-900">{entry.source}</p>
                    <p className="text-xs text-base-400">
                      {formatDate(entry.date)} · {entry.level}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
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
            <Button
              as={RouteLink}
              to="/distributor/verification"
              variant="secondary"
              className="mt-4 w-full"
            >
              View verification
            </Button>
          </Panel>

          <Panel title="Partner profile" description="Your public-facing partner details">
            <p className="text-sm font-semibold text-base-900">{activePartner.name}</p>
            <p className="mt-0.5 text-xs text-base-500">
              {activePartner.id} · Sponsor: {activePartner.sponsorName}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button as={RouteLink} to="/distributor/profile" variant="secondary" size="sm">
                Edit profile
              </Button>
              <Button as={RouteLink} to="/distributor/withdrawals" variant="secondary" size="sm">
                Withdrawals ({openWithdrawals} open)
              </Button>
            </div>
          </Panel>

          <div className="rounded-2xl border border-base-200 bg-base-900 p-6 text-white shadow-soft">
            <div className="flex items-center gap-2 text-sm font-semibold text-base-200">
              <ShieldCheck className="h-4 w-4 text-accent-300" />
              Product-first guarantee
            </div>
            <p className="mt-3 text-sm text-base-200">
              Every commission shown this month came from product sales volume. Enrolling a
              distributor never generates a commission.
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
