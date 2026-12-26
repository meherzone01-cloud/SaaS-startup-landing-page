import { useMemo, useState } from "react";
import { Mail, Search, Users } from "lucide-react";
import Notice from "../components/ui/Notice.jsx";
import Panel from "../components/ui/Panel.jsx";
import PillGroup from "../components/ui/PillGroup.jsx";
import StatCard from "../components/ui/StatCard.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import { RankedBars } from "../components/ui/Charts.jsx";
import { inputClass } from "../components/ui/Field.jsx";
import { teamLevels } from "../data/portal.js";
import { formatNumber } from "../lib/format.js";
import { RouteLink } from "../router/Router.jsx";
import { useDemoStore } from "../state/DemoStore.jsx";

const levelFilters = ["All levels", ...teamLevels.map((level) => `Level ${level.level}`)];
const allMembers = teamLevels.flatMap((level) =>
  level.members.map((member) => ({ ...member, level: level.level }))
);

const DistributorTeam = () => {
  const { distributors } = useDemoStore();
  const [levelFilter, setLevelFilter] = useState("All levels");
  const [query, setQuery] = useState("");

  const directReferrals = allMembers.filter((member) => member.level === 1);
  const totalTeam = teamLevels.reduce((sum, level) => sum + level.memberCount, 0);
  const teamVolume = teamLevels.reduce((sum, level) => sum + level.volume, 0);
  const activeCount = allMembers.filter((member) => member.status === "Active").length;
  const activeRate = Math.round((activeCount / allMembers.length) * 100);

  const emailFor = (id) => distributors.find((entry) => entry.id === id)?.email || "";
  const directCountFor = (id) => allMembers.filter((member) => member.sponsorId === id).length;

  const filteredMembers = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return allMembers.filter((member) => {
      const matchesLevel = levelFilter === "All levels" || `Level ${member.level}` === levelFilter;
      const matchesQuery =
        !normalized ||
        member.name.toLowerCase().includes(normalized) ||
        member.id.toLowerCase().includes(normalized) ||
        member.sponsorName.toLowerCase().includes(normalized);
      return matchesLevel && matchesQuery;
    });
  }, [levelFilter, query]);

  const levelChart = teamLevels.map((level) => ({
    label: `Level ${level.level}`,
    value: level.volume
  }));

  const stats = [
    { label: "Direct referrals", value: String(directReferrals.length), change: "Level 1 team" },
    { label: "Total team", value: String(totalTeam), change: "5 unilevel levels" },
    { label: "Team volume", value: `${formatNumber(teamVolume)} PV`, change: "+12.4% (demo)" },
    { label: "Active team rate", value: `${activeRate}%`, change: `${activeCount} of ${allMembers.length}` }
  ];

  return (
    <div className="space-y-8">
      <Notice title="Demo team data">
        Team members, sponsor relationships, and volumes are mock data. Team volume comes from
        product sales to verified customers — enrolling a distributor never generates a
        commission.
      </Notice>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard key={item.label} {...item} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <Panel title="Team overview" description="Volume by unilevel level">
          <RankedBars
            data={levelChart}
            formatValue={(value) => `${formatNumber(value)} PV`}
            ariaLabel="Team volume by level"
          />
          <div className="mt-5 grid gap-2 sm:grid-cols-5">
            {teamLevels.map((level) => (
              <div key={level.level} className="rounded-xl border border-base-200 bg-base-50 p-3 text-center">
                <p className="text-xs font-semibold text-base-500">Level {level.level}</p>
                <p className="mt-1 text-lg font-semibold text-brand-700">{level.rate}</p>
                <p className="text-[11px] text-base-500">{level.memberCount} partners</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-base-500">
            Sample rates shown for illustration. Rates remain configurable until the official
            compensation plan is approved. Team volume shown includes eligible product sales
            only.
          </p>
        </Panel>

        <Panel title="Team summary" description="Your five-level unilevel structure">
          <ul className="space-y-3">
            {teamLevels.map((level) => (
              <li
                key={level.level}
                className="flex items-center justify-between gap-3 rounded-2xl border border-base-200 bg-base-50 px-4 py-3 text-sm"
              >
                <span className="flex items-center gap-2 font-semibold text-base-900">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-600 text-xs font-semibold text-white">
                    {level.level}
                  </span>
                  Level {level.level}
                </span>
                <span className="text-base-600">{level.memberCount} partners</span>
                <span className="font-semibold text-base-900">{formatNumber(level.volume)} PV</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs leading-relaxed text-base-500">
            Direct referrals are the partners listed at Level 1 below. Each deeper level is
            sponsored by a partner at the level above.
          </p>
        </Panel>
      </div>

      <Panel
        title="Direct referrals"
        description="Partners you personally introduced (Level 1)"
        action={
          <RouteLink to="/distributor/referrals" className="text-sm font-semibold text-brand-600">
            Referral links
          </RouteLink>
        }
      >
        <div className="relative overflow-x-auto rounded-2xl border border-base-200">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-base-50">
              <tr className="text-xs uppercase tracking-[0.15em] text-base-500">
                <th scope="col" className="px-4 py-3 font-semibold">Partner</th>
                <th scope="col" className="px-4 py-3 font-semibold">Joined</th>
                <th scope="col" className="px-4 py-3 font-semibold">Rank</th>
                <th scope="col" className="px-4 py-3 text-center font-semibold">Direct team</th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">Personal volume</th>
                <th scope="col" className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {directReferrals.map((member) => (
                <tr key={member.id} className="border-t border-base-100">
                  <td className="px-4 py-3">
                    <p className="font-semibold text-base-900">{member.name}</p>
                    <p className="text-xs text-base-500">{member.id}</p>
                  </td>
                  <td className="px-4 py-3 text-base-600">{member.joined}</td>
                  <td className="px-4 py-3 text-base-600">{member.rank}</td>
                  <td className="px-4 py-3 text-center font-semibold text-base-900">
                    {directCountFor(member.id)}
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-base-900">
                    {formatNumber(member.volume)} PV
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge>{member.status}</StatusBadge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <Panel
        title="Team member list"
        description={`${filteredMembers.length} of ${allMembers.length} partners shown`}
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <PillGroup
              options={levelFilters}
              value={levelFilter}
              onChange={setLevelFilter}
              label="Filter team by level"
            />
            <div className="flex items-center gap-2 rounded-xl border border-base-200 bg-white px-3 py-2 lg:w-72">
              <Search className="h-4 w-4 shrink-0 text-base-400" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search name, ID, or sponsor…"
                aria-label="Search team members"
                className="w-full border-0 bg-transparent text-sm text-base-900 outline-none placeholder:text-base-400"
              />
            </div>
          </div>

          <div className="relative overflow-x-auto rounded-2xl border border-base-200">
            <table className="w-full min-w-[880px] text-left text-sm">
              <thead className="bg-base-50">
                <tr className="text-xs uppercase tracking-[0.15em] text-base-500">
                  <th scope="col" className="px-4 py-3 font-semibold">Member</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Level</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Sponsor</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Rank</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Joined</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Personal volume</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredMembers.map((member) => (
                  <tr key={member.id} className="border-t border-base-100">
                    <td className="px-4 py-3">
                      <p className="font-semibold text-base-900">{member.name}</p>
                      <p className="text-xs text-base-500">{member.id}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className="whitespace-nowrap rounded-full bg-base-100 px-2.5 py-1 text-xs font-semibold text-base-600">
                        Level {member.level}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-base-600">{member.sponsorName}</td>
                    <td className="px-4 py-3 text-base-600">{member.rank}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-base-600">{member.joined}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-right font-semibold text-base-900">
                      {formatNumber(member.volume)} PV
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge>{member.status}</StatusBadge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {!filteredMembers.length ? (
            <div className="rounded-2xl border border-dashed border-base-300 bg-base-50 p-8 text-center">
              <Users className="mx-auto h-6 w-6 text-brand-500" />
              <p className="mt-2 text-sm font-semibold text-base-900">No team members found</p>
              <p className="mt-1 text-sm text-base-500">
                Try another level or clear the search.{" "}
                <span className="inline-flex items-center gap-1 text-brand-600">
                  <Mail className="h-3.5 w-3.5" /> Invite partners with your referral link.
                </span>
              </p>
            </div>
          ) : null}
        </div>
      </Panel>
    </div>
  );
};

export default DistributorTeam;
