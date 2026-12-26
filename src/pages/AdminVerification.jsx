import { useState } from "react";
import { Check, FileText, X } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import Notice from "../components/ui/Notice.jsx";
import Panel from "../components/ui/Panel.jsx";
import StatCard from "../components/ui/StatCard.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import { formatDate } from "../lib/format.js";
import { useDemoStore } from "../state/DemoStore.jsx";

const filters = ["All", "Not submitted", "In review", "Approved", "Rejected"];

const initials = (name) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

const AdminVerification = () => {
  const { verificationRequests, updateVerificationStatus } = useDemoStore();
  const [filter, setFilter] = useState("All");

  const inReview = verificationRequests.filter((request) => request.status === "In review");
  const approved = verificationRequests.filter((request) => request.status === "Approved");
  const rejected = verificationRequests.filter((request) => request.status === "Rejected");
  const visible =
    filter === "All"
      ? verificationRequests
      : verificationRequests.filter((request) => request.status === filter);

  const stats = [
    {
      label: "In review",
      value: inReview.length,
      change: "Needs action",
      changeClassName: "text-highlight-600"
    },
    { label: "Approved", value: approved.length, change: "Verified" },
    { label: "Rejected", value: rejected.length, change: "Awaiting resubmission" },
    { label: "Total requests", value: verificationRequests.length, change: "Demo queue" }
  ];

  return (
    <div className="space-y-8">
      <Notice title="Demo verification queue">
        Approving or rejecting updates mock data only. Approving the demo distributor unlocks
        withdrawal requests in their workspace for this browser session.
      </Notice>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard key={item.label} {...item} />
        ))}
      </div>

      <Panel
        title="Distributor verification queue"
        description="Review identity and tax packets submitted by distributors"
      >
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter verification requests by status"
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

        <div className="mt-5 space-y-4">
          {visible.map((request) => (
            <div
              key={request.id}
              className="rounded-2xl border border-base-200 bg-white p-5 shadow-soft"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-500/20 text-sm font-semibold text-brand-700">
                    {initials(request.name)}
                  </span>
                  <div>
                    <p className="text-base font-semibold text-base-900">{request.name}</p>
                    <p className="text-sm text-base-500">
                      {request.partnerId} · {request.country} · {request.idType}
                    </p>
                    <p className="mt-1 text-xs text-base-400">
                      Submitted {formatDate(request.submittedAt)}
                    </p>
                  </div>
                </div>
                <StatusBadge>{request.status}</StatusBadge>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                {request.documents.map((document) => (
                  <span
                    key={document}
                    className="inline-flex items-center gap-1 rounded-full border border-base-200 bg-base-50 px-3 py-1 text-xs font-medium text-base-600"
                  >
                    <FileText className="h-3 w-3 text-brand-500" />
                    {document}
                  </span>
                ))}
              </div>

              {request.note ? (
                <p className="mt-3 text-sm text-base-600">{request.note}</p>
              ) : null}

              {request.status === "In review" ? (
                <div className="mt-4 flex flex-wrap gap-3">
                  <Button
                    size="sm"
                    onClick={() => updateVerificationStatus(request.id, "Approved")}
                    aria-label={`Approve verification for ${request.name}`}
                  >
                    <Check className="h-4 w-4" /> Approve
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => updateVerificationStatus(request.id, "Rejected")}
                    aria-label={`Reject verification for ${request.name}`}
                  >
                    <X className="h-4 w-4" /> Reject
                  </Button>
                </div>
              ) : null}
            </div>
          ))}

          {!visible.length ? (
            <p className="rounded-2xl border border-dashed border-base-300 bg-base-50 p-6 text-center text-sm text-base-500">
              No verification requests match this filter.
            </p>
          ) : null}
        </div>
      </Panel>
    </div>
  );
};

export default AdminVerification;
