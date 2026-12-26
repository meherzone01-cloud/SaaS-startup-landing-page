import { useState } from "react";
import { CheckCircle2, Clock, FileText, MapPin, ShieldCheck, Upload, User } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import Notice from "../components/ui/Notice.jsx";
import Panel from "../components/ui/Panel.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import { formatDate } from "../lib/format.js";
import { RouteLink } from "../router/Router.jsx";
import { useDemoStore } from "../state/DemoStore.jsx";

const countries = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "Portugal",
  "Sweden",
  "Spain"
];

const idTypes = ["Passport", "Driver's licence", "National ID"];

const reviewSteps = [
  { label: "Details submitted", helper: "Identity and tax packet" },
  { label: "Review", helper: "Compliance team check" },
  { label: "Approved", helper: "Withdrawals unlocked" }
];

const DistributorVerification = () => {
  const { partnerVerification, submitVerification } = useDemoStore();
  const [legalName, setLegalName] = useState(partnerVerification.name);
  const [country, setCountry] = useState(partnerVerification.country);
  const [idType, setIdType] = useState(partnerVerification.idType);
  const [confirmed, setConfirmed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const approved = partnerVerification.status === "Approved";
  const rejected = partnerVerification.status === "Rejected";

  const stepState = (index) => {
    if (approved) {
      return "done";
    }
    if (index === 0) {
      return "done";
    }
    if (index === 1) {
      return rejected ? "attention" : "current";
    }
    return "todo";
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!confirmed) {
      return;
    }
    submitVerification({ legalName: legalName.trim(), country, idType });
    setConfirmed(false);
    setSubmitted(true);
  };

  return (
    <div className="space-y-8">
      <Notice title="Demo verification">
        This packet is not sent anywhere. Submitting updates mock data that an admin can approve
        or reject in the demo admin console.
      </Notice>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <Panel title="Verification status" description="Identity and tax checks for payouts">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-sm text-base-500">Current status</p>
              <p className="mt-1 text-2xl font-semibold text-base-900">
                {partnerVerification.status}
              </p>
              <p className="mt-1 text-sm text-base-500">
                Submitted {formatDate(partnerVerification.submittedAt)} · Reference{" "}
                {partnerVerification.id}
              </p>
            </div>
            <StatusBadge>{partnerVerification.status}</StatusBadge>
          </div>

          {partnerVerification.note ? (
            <p className="mt-3 text-sm text-base-600">{partnerVerification.note}</p>
          ) : null}

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {reviewSteps.map((step, index) => {
              const state = stepState(index);
              const tone =
                state === "done"
                  ? "border-accent-200 bg-accent-50 text-accent-700"
                  : state === "current" || state === "attention"
                    ? "border-highlight-200 bg-highlight-50 text-highlight-700"
                    : "border-base-200 bg-base-50 text-base-400";
              const StateIcon =
                state === "done" ? CheckCircle2 : state === "todo" ? ShieldCheck : Clock;
              return (
                <div key={step.label} className={`rounded-2xl border p-4 ${tone}`}>
                  <StateIcon className="h-5 w-5" />
                  <p className="mt-3 text-sm font-semibold">{step.label}</p>
                  <p className="mt-1 text-xs opacity-80">{step.helper}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-base-400">
              Documents in packet
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {partnerVerification.documents.map((document) => (
                <span
                  key={document}
                  className="inline-flex items-center gap-2 rounded-full border border-base-200 bg-base-50 px-3 py-1 text-xs font-medium text-base-600"
                >
                  <FileText className="h-3 w-3 text-brand-500" />
                  {document}
                </span>
              ))}
            </div>
          </div>

          <p className="mt-5 text-sm text-base-500">
            This demo connects to the admin queue.{" "}
            <RouteLink to="/admin/verification" className="font-semibold text-brand-600">
              Open admin review
            </RouteLink>
          </p>
        </Panel>

        {approved ? (
          <Panel title="Your details" description="Verification approved">
            <div className="flex items-start gap-3 rounded-2xl border border-accent-200 bg-accent-50 p-4 text-sm text-accent-700">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" />
              <div>
                <p className="font-semibold">You&apos;re verified.</p>
                <p className="mt-1 text-accent-700/80">
                  Withdrawal requests are unlocked in this demo. Contact support if your legal
                  details change.
                </p>
              </div>
            </div>
            <div className="mt-4 space-y-2 text-sm text-base-600">
              <p>
                <span className="font-semibold text-base-900">Legal name:</span>{" "}
                {partnerVerification.name}
              </p>
              <p>
                <span className="font-semibold text-base-900">Country:</span>{" "}
                {partnerVerification.country}
              </p>
              <p>
                <span className="font-semibold text-base-900">ID type:</span>{" "}
                {partnerVerification.idType}
              </p>
            </div>
            <Button as={RouteLink} to="/distributor/withdrawals" className="mt-5">
              Go to withdrawals
            </Button>
          </Panel>
        ) : (
          <Panel
            title="Update your details"
            description={
              rejected
                ? "Fix the highlighted details and resubmit"
                : "Change any detail and send a fresh packet for review"
            }
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="verify-name" className="block text-sm font-medium text-base-700">
                  Legal name
                </label>
                <div className="mt-2 flex items-center gap-2 rounded-xl border border-base-200 bg-white px-3 py-2">
                  <User className="h-4 w-4 text-base-400" />
                  <input
                    id="verify-name"
                    type="text"
                    value={legalName}
                    onChange={(event) => {
                      setLegalName(event.target.value);
                      setSubmitted(false);
                    }}
                    className="w-full border-0 bg-transparent text-sm text-base-900 outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="verify-country"
                  className="block text-sm font-medium text-base-700"
                >
                  Country of residence
                </label>
                <div className="mt-2 flex items-center gap-2 rounded-xl border border-base-200 bg-white px-3 py-2">
                  <MapPin className="h-4 w-4 shrink-0 text-base-400" />
                  <select
                    id="verify-country"
                    value={country}
                    onChange={(event) => {
                      setCountry(event.target.value);
                      setSubmitted(false);
                    }}
                    className="w-full border-0 bg-transparent text-sm text-base-900 outline-none"
                  >
                    {countries.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="verify-id-type" className="block text-sm font-medium text-base-700">
                  ID document type
                </label>
                <div className="mt-2 flex items-center gap-2 rounded-xl border border-base-200 bg-white px-3 py-2">
                  <FileText className="h-4 w-4 shrink-0 text-base-400" />
                  <select
                    id="verify-id-type"
                    value={idType}
                    onChange={(event) => {
                      setIdType(event.target.value);
                      setSubmitted(false);
                    }}
                    className="w-full border-0 bg-transparent text-sm text-base-900 outline-none"
                  >
                    {idTypes.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-dashed border-base-300 bg-base-50 px-4 py-3 text-sm text-base-500">
                <Upload className="h-4 w-4 shrink-0 text-brand-500" />
                <span>Document upload is mocked — the details above are used for review.</span>
              </div>

              <label className="flex items-start gap-2 text-sm text-base-600">
                <input
                  type="checkbox"
                  checked={confirmed}
                  onChange={(event) => setConfirmed(event.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-base-300"
                  required
                />
                I confirm these details are accurate (demo).
              </label>

              {submitted ? (
                <Notice title="Verification packet submitted (demo)">
                  An admin can now approve or reject it from the demo admin console.
                </Notice>
              ) : null}

              <Button type="submit" className="w-full">
                {rejected ? "Resubmit for review" : "Submit for review"}
              </Button>
            </form>
          </Panel>
        )}
      </div>
    </div>
  );
};

export default DistributorVerification;
