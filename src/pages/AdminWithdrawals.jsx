import { useState } from "react";
import Button from "../components/ui/Button.jsx";
import Notice from "../components/ui/Notice.jsx";
import Panel from "../components/ui/Panel.jsx";
import StatCard from "../components/ui/StatCard.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import { formatCurrency, formatDate } from "../lib/format.js";
import { useDemoStore } from "../state/DemoStore.jsx";

const filters = ["All", "Pending review", "Approved", "Paid (demo)", "Rejected"];

const AdminWithdrawals = () => {
  const { withdrawals, updateWithdrawalStatus } = useDemoStore();
  const [filter, setFilter] = useState("All");

  const pending = withdrawals.filter((request) => request.status === "Pending review");
  const approved = withdrawals.filter((request) => request.status === "Approved");
  const paid = withdrawals.filter((request) => request.status === "Paid (demo)");
  const rejected = withdrawals.filter((request) => request.status === "Rejected");

  const pendingTotal = pending.reduce((sum, request) => sum + request.amount, 0);
  const approvedTotal = approved.reduce((sum, request) => sum + request.amount, 0);
  const paidTotal = paid.reduce((sum, request) => sum + request.amount, 0);

  const visible = (
    filter === "All"
      ? [...withdrawals]
      : withdrawals.filter((request) => request.status === filter)
  ).sort((a, b) => b.requestedAt.localeCompare(a.requestedAt));

  const stats = [
    {
      label: "Pending review",
      value: pending.length,
      change: formatCurrency(pendingTotal),
      changeClassName: "text-highlight-600"
    },
    {
      label: "Approved, awaiting payout",
      value: approved.length,
      change: formatCurrency(approvedTotal)
    },
    {
      label: "Paid (demo)",
      value: formatCurrency(paidTotal),
      change: `${paid.length} request${paid.length === 1 ? "" : "s"}`
    },
    {
      label: "Rejected",
      value: rejected.length,
      change: "Balance returned",
      changeClassName: "text-base-500"
    }
  ];

  const renderActions = (request) => {
    if (request.status === "Pending review") {
      return (
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            onClick={() => updateWithdrawalStatus(request.id, "Approved")}
            aria-label={`Approve withdrawal ${request.id} for ${request.partnerName}`}
          >
            Approve
          </Button>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => updateWithdrawalStatus(request.id, "Rejected")}
            aria-label={`Reject withdrawal ${request.id} for ${request.partnerName}`}
          >
            Reject
          </Button>
        </div>
      );
    }

    if (request.status === "Approved") {
      return (
        <Button
          size="sm"
          onClick={() => updateWithdrawalStatus(request.id, "Paid (demo)")}
          aria-label={`Mark withdrawal ${request.id} as paid in demo`}
        >
          Mark paid (demo)
        </Button>
      );
    }

    return <span className="text-xs text-base-400">No action needed</span>;
  };

  return (
    <div className="space-y-8">
      <Notice title="Demo withdrawal queue">
        Requests and status changes are mock data. Approving or marking a request as paid does
        not move money.
      </Notice>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard key={item.label} {...item} />
        ))}
      </div>

      <Panel
        title="Withdrawal requests"
        description="Review demo payout requests from verified distributors"
      >
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter withdrawal requests by status"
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

        <div className="relative mt-5 overflow-x-auto rounded-2xl border border-base-200">
          <table className="w-full min-w-[920px] text-left text-sm">
            <thead className="bg-base-50">
              <tr className="text-xs uppercase tracking-[0.15em] text-base-500">
                <th scope="col" className="px-4 py-3 font-semibold">
                  Request
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Distributor
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Requested
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Method
                </th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">
                  Amount
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Status
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {visible.map((request) => (
                <tr key={request.id} className="border-t border-base-100 align-top">
                  <td className="whitespace-nowrap px-4 py-3 font-medium text-base-900">
                    {request.id}
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-base-900">{request.partnerName}</p>
                    <p className="text-xs text-base-500">{request.partnerId}</p>
                    {request.note ? (
                      <p className="mt-1 max-w-xs text-xs text-base-500">{request.note}</p>
                    ) : null}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-base-600">
                    {formatDate(request.requestedAt)}
                  </td>
                  <td className="px-4 py-3 text-base-600">{request.method}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-right font-semibold text-base-900">
                    {formatCurrency(request.amount)}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge>{request.status}</StatusBadge>
                  </td>
                  <td className="px-4 py-3">{renderActions(request)}</td>
                </tr>
              ))}
              {!visible.length ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-sm text-base-500">
                    No withdrawal requests match this filter.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-sm text-base-500">
          Rejecting a request returns the amount to the demo distributor&apos;s available
          balance.
        </p>
      </Panel>
    </div>
  );
};

export default AdminWithdrawals;
