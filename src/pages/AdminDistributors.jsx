import { useMemo, useState } from "react";
import { Check, Search, X } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import Notice from "../components/ui/Notice.jsx";
import Panel from "../components/ui/Panel.jsx";
import PillGroup from "../components/ui/PillGroup.jsx";
import StatCard from "../components/ui/StatCard.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import { formatDate, formatNumber } from "../lib/format.js";
import { useDemoStore } from "../state/DemoStore.jsx";

const statusFilters = ["All", "Approved", "Pending approval", "Rejected"];

const AdminDistributors = () => {
  const { distributors, updateDistributorStatus } = useDemoStore();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [feedback, setFeedback] = useState("");

  const pending = distributors.filter((entry) => entry.status === "Pending approval");
  const approved = distributors.filter((entry) => entry.status === "Approved");
  const rejected = distributors.filter((entry) => entry.status === "Rejected");
  const totalVolume = distributors.reduce(
    (sum, entry) => sum + (entry.personalVolume || 0) + (entry.teamVolume || 0),
    0
  );

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return distributors.filter((entry) => {
      const matchesStatus = statusFilter === "All" || entry.status === statusFilter;
      const matchesQuery =
        !normalized ||
        entry.name.toLowerCase().includes(normalized) ||
        entry.email.toLowerCase().includes(normalized) ||
        entry.id.toLowerCase().includes(normalized) ||
        (entry.sponsorName || "").toLowerCase().includes(normalized);
      return matchesStatus && matchesQuery;
    });
  }, [distributors, query, statusFilter]);

  const decide = (entry, status) => {
    updateDistributorStatus(entry.id, status);
    setFeedback(
      `${entry.name} (${entry.id}) was ${status === "Approved" ? "approved" : "rejected"}. ${
        status === "Approved"
          ? "They can now sign in to the distributor workspace."
          : "They will not be able to sign in with this account."
      }`
    );
  };

  return (
    <div className="space-y-8">
      <Notice title="Distributor management (demo)">
        Approving or rejecting updates mock data in this browser tab. New distributor
        registrations appear in the approval queue below immediately. Rejected applicants cannot
        sign in; approved applicants receive full workspace access (with sample PT-1042 data
        clearly labelled).
      </Notice>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Pending registrations"
          value={String(pending.length)}
          change="Needs decision"
          changeClassName={pending.length ? "text-highlight-600" : "text-accent-600"}
        />
        <StatCard label="Approved partners" value={String(approved.length)} change="Active network" />
        <StatCard label="Rejected applications" value={String(rejected.length)} change="Access blocked" />
        <StatCard label="Network volume" value={`${formatNumber(totalVolume)} PV`} change="Sample data" />
      </div>

      <Panel
        title="Registration approvals"
        description="Review new distributor applications and approve or reject them"
      >
        {feedback ? (
          <div
            role="status"
            className="mb-5 rounded-2xl border border-accent-200 bg-accent-50 px-4 py-3 text-sm text-accent-700"
          >
            {feedback}
          </div>
        ) : null}

        {pending.length ? (
          <div className="space-y-4">
            {pending.map((entry) => (
              <article
                key={entry.id}
                className="rounded-2xl border border-base-200 bg-white p-5 shadow-soft"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-500/20 text-sm font-semibold text-brand-700">
                      {entry.initials}
                    </span>
                    <div>
                      <p className="text-base font-semibold text-base-900">{entry.name}</p>
                      <p className="text-sm text-base-500">
                        {entry.id} · {entry.country} · Sponsor: {entry.sponsorName}
                      </p>
                      <p className="text-xs text-base-400">
                        {entry.email} · Applied{" "}
                        {entry.appliedAt ? formatDate(entry.appliedAt) : entry.joined} · Referral
                        code {entry.referralCode}
                      </p>
                    </div>
                  </div>
                  <StatusBadge>{entry.status}</StatusBadge>
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Button
                    size="sm"
                    onClick={() => decide(entry, "Approved")}
                    aria-label={`Approve distributor application for ${entry.name}`}
                  >
                    <Check className="h-4 w-4" /> Approve
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => decide(entry, "Rejected")}
                    aria-label={`Reject distributor application for ${entry.name}`}
                  >
                    <X className="h-4 w-4" /> Reject
                  </Button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-dashed border-base-300 bg-base-50 p-8 text-center text-sm text-base-500">
            No distributor applications are waiting for review. New sign-ups from the public
            registration page will appear here.
          </p>
        )}
      </Panel>

      <Panel
        title="Distributor directory"
        description={`${filtered.length} of ${distributors.length} partner accounts shown`}
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <PillGroup
              options={statusFilters}
              value={statusFilter}
              onChange={setStatusFilter}
              label="Filter distributors by status"
            />
            <div className="flex items-center gap-2 rounded-xl border border-base-200 bg-white px-3 py-2 lg:w-80">
              <Search className="h-4 w-4 shrink-0 text-base-400" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search name, email, ID, sponsor…"
                aria-label="Search distributors"
                className="w-full border-0 bg-transparent text-sm text-base-900 outline-none placeholder:text-base-400"
              />
            </div>
          </div>

          <div className="relative overflow-x-auto rounded-2xl border border-base-200">
            <table className="w-full min-w-[1080px] text-left text-sm">
              <thead className="bg-base-50">
                <tr className="text-xs uppercase tracking-[0.15em] text-base-500">
                  <th scope="col" className="px-4 py-3 font-semibold">Partner</th>
                  <th scope="col" className="px-4 py-3 font-semibold">ID</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Sponsor</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Rank</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Country</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Joined</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Volume</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Status</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((entry) => (
                  <tr key={entry.id} className="border-t border-base-100 align-top">
                    <td className="px-4 py-3">
                      <p className="font-semibold text-base-900">{entry.name}</p>
                      <p className="text-xs text-base-500">{entry.email}</p>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-base-600">{entry.id}</td>
                    <td className="px-4 py-3 text-base-600">{entry.sponsorName}</td>
                    <td className="px-4 py-3 text-base-600">{entry.rank}</td>
                    <td className="px-4 py-3 text-base-600">{entry.country || "—"}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-base-600">{entry.joined}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-right font-semibold text-base-900">
                      {formatNumber((entry.personalVolume || 0) + (entry.teamVolume || 0))} PV
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge>{entry.status}</StatusBadge>
                    </td>
                    <td className="px-4 py-3">
                      {entry.status === "Pending approval" ? (
                        <div className="flex flex-wrap gap-2">
                          <Button
                            size="sm"
                            onClick={() => decide(entry, "Approved")}
                            aria-label={`Approve ${entry.name}`}
                          >
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => decide(entry, "Rejected")}
                            aria-label={`Reject ${entry.name}`}
                          >
                            Reject
                          </Button>
                        </div>
                      ) : entry.status === "Rejected" ? (
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => decide(entry, "Approved")}
                          aria-label={`Reinstate ${entry.name}`}
                        >
                          Reinstate
                        </Button>
                      ) : (
                        <span className="text-xs text-base-400">No action needed</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {!filtered.length ? (
            <p className="rounded-2xl border border-dashed border-base-300 bg-base-50 p-8 text-center text-sm text-base-500">
              No distributors match your search or status filter.
            </p>
          ) : null}
        </div>
      </Panel>
    </div>
  );
};

export default AdminDistributors;
