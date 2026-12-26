import { ChevronDown } from "lucide-react";
import CopyField from "../components/ui/CopyField.jsx";
import Notice from "../components/ui/Notice.jsx";
import Panel from "../components/ui/Panel.jsx";
import StatCard from "../components/ui/StatCard.jsx";
import { referralLinks, teamLevels } from "../data/portal.js";
import { formatNumber } from "../lib/format.js";

const teamStats = [
  { label: "Direct team (Level 1)", value: "6", change: "+2 this quarter" },
  { label: "Total team", value: "24", change: "5 levels" },
  { label: "Team volume", value: "8,460 PV", change: "+12.4%" },
  { label: "Active team rate", value: "83%", change: "20 of 24" }
];

const DistributorReferrals = () => (
  <div className="space-y-8">
    <Notice title="Demo workspace">
      Referral links point to an example domain and audience numbers are mock data. No
      customer is tracked and no commission is generated from these links.
    </Notice>

    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {teamStats.map((item) => (
        <StatCard key={item.label} {...item} />
      ))}
    </div>

    <Panel
      title="Referral links"
      description="Track which links bring customers to your catalogue"
    >
      <div className="space-y-4">
        {referralLinks.map((link) => (
          <div key={link.id} className="rounded-2xl border border-base-200 bg-base-50 p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold text-base-900">{link.label}</h3>
                <p className="mt-1 text-sm text-base-600">{link.description}</p>
              </div>
              <div className="flex flex-wrap gap-2 text-xs font-semibold text-base-600">
                <span className="rounded-full border border-base-200 bg-white px-3 py-1">
                  {formatNumber(link.visits)} visits
                </span>
                <span className="rounded-full border border-base-200 bg-white px-3 py-1">
                  {link.customers} customers
                </span>
              </div>
            </div>
            <div className="mt-4">
              <CopyField
                value={link.url}
                label={`${link.label} referral link`}
                id={`referral-${link.id}`}
              />
            </div>
          </div>
        ))}
      </div>
    </Panel>

    <Panel title="Team overview" description="Your unilevel structure, level by level">
      <div className="space-y-4">
        {teamLevels.map((level, index) => (
          <details
            key={level.level}
            open={index === 0}
            className="group rounded-2xl border border-base-200 bg-white p-5 shadow-soft"
          >
            <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3">
              <span className="flex flex-wrap items-center gap-3 text-sm font-semibold text-base-900">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-xs font-semibold text-white">
                  {level.level}
                </span>
                Level {level.level}
                <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                  {level.rate} commission
                </span>
              </span>
              <span className="flex items-center gap-3 text-sm text-base-600">
                {level.memberCount} distributors · {formatNumber(level.volume)} PV
                <ChevronDown className="h-4 w-4 shrink-0 text-brand-500 transition group-open:rotate-180" />
              </span>
            </summary>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead>
                  <tr className="border-b border-base-200 text-xs uppercase tracking-[0.15em] text-base-500">
                    <th scope="col" className="pb-2 font-semibold">
                      Top contributors
                    </th>
                    <th scope="col" className="pb-2 font-semibold">
                      Rank
                    </th>
                    <th scope="col" className="pb-2 font-semibold">
                      Joined
                    </th>
                    <th scope="col" className="pb-2 text-right font-semibold">
                      Personal volume
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {level.members.map((member) => (
                    <tr key={member.name} className="border-b border-base-100 last:border-0">
                      <td className="py-3 font-medium text-base-900">{member.name}</td>
                      <td className="py-3 text-base-600">{member.rank}</td>
                      <td className="py-3 text-base-600">{member.joined}</td>
                      <td className="py-3 text-right text-base-900">
                        {formatNumber(member.volume)} PV
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        ))}
      </div>
      <p className="mt-5 text-sm text-base-500">
        Team volume comes from product sales to verified customers. Enrolling a distributor
        never generates a commission.
      </p>
    </Panel>
  </div>
);

export default DistributorReferrals;
