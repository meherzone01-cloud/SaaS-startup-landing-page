import { useState } from "react";
import { DollarSign, ShieldCheck } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import Notice from "../components/ui/Notice.jsx";
import Panel from "../components/ui/Panel.jsx";
import StatCard from "../components/ui/StatCard.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import { formatCurrency, formatDate } from "../lib/format.js";
import { RouteLink } from "../router/Router.jsx";
import { useDemoStore } from "../state/DemoStore.jsx";

const methods = ["Bank transfer (demo)", "PayPal (demo)", "Solenne wallet credit"];

const DistributorWithdrawals = () => {
  const { distributorBalance, partnerWithdrawals, partnerVerification, requestWithdrawal } =
    useDemoStore();
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState(methods[0]);
  const [feedback, setFeedback] = useState(null);

  const verificationApproved = partnerVerification.status === "Approved";
  const sortedWithdrawals = [...partnerWithdrawals].sort((a, b) =>
    b.requestedAt.localeCompare(a.requestedAt)
  );
  const pendingWithdrawals = partnerWithdrawals.filter(
    (request) => request.status === "Pending review" || request.status === "Approved"
  );
  const pendingAmount = pendingWithdrawals.reduce((sum, request) => sum + request.amount, 0);
  const paidWithdrawals = partnerWithdrawals.filter(
    (request) => request.status === "Paid (demo)"
  );
  const paidTotal = paidWithdrawals.reduce((sum, request) => sum + request.amount, 0);

  const stats = [
    {
      label: "Available balance",
      value: formatCurrency(distributorBalance),
      change: "Ready to request"
    },
    {
      label: "Pending requests",
      value: String(pendingWithdrawals.length),
      change: formatCurrency(pendingAmount),
      changeClassName: "text-highlight-600"
    },
    {
      label: "Paid out (demo)",
      value: formatCurrency(paidTotal),
      change: `${paidWithdrawals.length} request${paidWithdrawals.length === 1 ? "" : "s"}`
    },
    { label: "Minimum withdrawal", value: "$50", change: "Per request" }
  ];

  const handleSubmit = (event) => {
    event.preventDefault();
    const result = requestWithdrawal({ amount, method });

    if (!result.ok) {
      setFeedback({ type: "error", message: result.error });
      return;
    }

    setFeedback({
      type: "success",
      message: `Request ${result.request.id} for ${formatCurrency(
        result.request.amount
      )} was submitted. Track its status below.`
    });
    setAmount("");
  };

  return (
    <div className="space-y-8">
      <Notice title="Demo withdrawals">
        No money moves and no payment details are collected. Requests are stored in mock data
        and can be reviewed in the demo admin console.
      </Notice>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard key={item.label} {...item} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <Panel title="Request a withdrawal" description="From your earned demo balance">
          {!verificationApproved ? (
            <div className="flex items-start gap-3 rounded-2xl border border-highlight-200 bg-highlight-50 p-4 text-sm text-highlight-800">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" />
              <div>
                <p className="font-semibold">Verification needed</p>
                <p className="mt-1">
                  Your distributor verification is currently{" "}
                  {partnerVerification.status.toLowerCase()}. Withdrawal requests unlock once an
                  admin approves it in the demo console.
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <RouteLink
                    to="/distributor/verification"
                    className="font-semibold text-highlight-900 underline underline-offset-4"
                  >
                    View verification
                  </RouteLink>
                  <RouteLink
                    to="/admin/verification"
                    className="font-semibold text-highlight-900 underline underline-offset-4"
                  >
                    Open admin review
                  </RouteLink>
                </div>
              </div>
            </div>
          ) : null}

          <form
            onSubmit={handleSubmit}
            noValidate
            className={`space-y-4 ${verificationApproved ? "" : "mt-5"}`}
          >
            <div>
              <label
                htmlFor="withdraw-amount"
                className="block text-sm font-medium text-base-700"
              >
                Amount (USD)
              </label>
              <div className="mt-2 flex items-center gap-2 rounded-xl border border-base-200 bg-white px-3 py-2">
                <DollarSign className="h-4 w-4 text-base-400" />
                <input
                  id="withdraw-amount"
                  type="number"
                  min="50"
                  step="0.01"
                  inputMode="decimal"
                  value={amount}
                  onChange={(event) => {
                    setAmount(event.target.value);
                    setFeedback(null);
                  }}
                  placeholder="50.00"
                  disabled={!verificationApproved}
                  className="w-full border-0 bg-transparent text-sm text-base-900 outline-none disabled:cursor-not-allowed"
                  required
                />
              </div>
              <p className="mt-1 text-xs text-base-500">
                Minimum $50.00 · Available {formatCurrency(distributorBalance)}
              </p>
            </div>

            <div>
              <label
                htmlFor="withdraw-method"
                className="block text-sm font-medium text-base-700"
              >
                Withdrawal method
              </label>
              <select
                id="withdraw-method"
                value={method}
                onChange={(event) => setMethod(event.target.value)}
                disabled={!verificationApproved}
                className="mt-2 w-full rounded-xl border border-base-200 bg-white px-3 py-2.5 text-sm text-base-900 outline-none disabled:cursor-not-allowed"
              >
                {methods.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            {feedback ? (
              feedback.type === "error" ? (
                <p
                  role="alert"
                  className="rounded-2xl border border-highlight-200 bg-highlight-50 px-4 py-3 text-sm text-highlight-800"
                >
                  {feedback.message}
                </p>
              ) : (
                <Notice title="Withdrawal request submitted (demo)">
                  {feedback.message}
                </Notice>
              )
            ) : null}

            <Button type="submit" className="w-full" disabled={!verificationApproved}>
              Request withdrawal (demo)
            </Button>
            <p className="text-xs text-base-500">
              No bank or wallet details are collected. Requests appear in the mock admin console
              for review.
            </p>
          </form>
        </Panel>

        <Panel
          title="Request history"
          description={`${partnerWithdrawals.length} demo request${
            partnerWithdrawals.length === 1 ? "" : "s"
          }`}
        >
          {sortedWithdrawals.length ? (
            <div className="space-y-3">
              {sortedWithdrawals.map((request) => (
                <div
                  key={request.id}
                  className="rounded-2xl border border-base-200 bg-base-50 p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-base-900">
                        {request.id} · {formatCurrency(request.amount)}
                      </p>
                      <p className="mt-1 text-xs text-base-500">
                        {formatDate(request.requestedAt)} · {request.method}
                      </p>
                    </div>
                    <StatusBadge>{request.status}</StatusBadge>
                  </div>
                  {request.note ? (
                    <p className="mt-2 text-sm text-base-600">{request.note}</p>
                  ) : null}
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-base-300 bg-base-50 p-6 text-center text-sm text-base-500">
              No withdrawal requests yet.
            </div>
          )}
        </Panel>
      </div>
    </div>
  );
};

export default DistributorWithdrawals;
