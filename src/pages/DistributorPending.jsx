import { ArrowRight, CheckCircle2, Clock, Link2, LogOut, ShieldCheck, Sparkles } from "lucide-react";
import Badge from "../components/ui/Badge.jsx";
import Button from "../components/ui/Button.jsx";
import Container from "../components/ui/Container.jsx";
import CopyField from "../components/ui/CopyField.jsx";
import Logo from "../components/ui/Logo.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import { formatDate } from "../lib/format.js";
import { RouteLink, useRouter } from "../router/Router.jsx";
import { useDemoStore } from "../state/DemoStore.jsx";

const timeline = [
  { title: "Application received", helper: "Your details are saved and your distributor ID is reserved." },
  { title: "Team review", helper: "A Solenne reviewer approves or rejects new partner registrations." },
  { title: "Workspace unlocked", helper: "Sign in again once approved to open your full dashboard." }
];

const DistributorPending = () => {
  const { session, distributors, signOut } = useDemoStore();
  const { navigate } = useRouter();
  const distributor =
    distributors.find((entry) => entry.id === session?.id) || distributors.find((entry) => entry.name === session?.name);

  if (!distributor) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-base-50 px-6">
        <div className="max-w-md rounded-2xl border border-base-200 bg-white p-8 text-center shadow-soft">
          <p className="font-semibold text-base-900">Application not found</p>
          <p className="mt-1 text-sm text-base-600">
            Sign out and sign in again to reload your distributor record.
          </p>
          <Button
            className="mt-5"
            onClick={() => {
              signOut();
              navigate("/");
            }}
          >
            Return to homepage
          </Button>
        </div>
      </div>
    );
  }

  const isRejected = distributor.status === "Rejected";
  const stageIndex = isRejected ? -1 : 1;

  return (
    <div className="min-h-screen bg-base-50 text-base-900">
      <header className="border-b border-base-200 bg-white">
        <Container className="flex h-20 items-center justify-between gap-4">
          <RouteLink to="/" aria-label="Solenne home">
            <Logo subtitle="Partner onboarding" />
          </RouteLink>
          <Button
            variant="ghost"
            onClick={() => {
              signOut();
              navigate("/");
            }}
          >
            <LogOut className="h-4 w-4" /> Sign out
          </Button>
        </Container>
      </header>

      <main className="py-12 md:py-16">
        <Container>
          <div className="mx-auto max-w-3xl space-y-6">
            {isRejected ? (
              <div className="rounded-3xl border border-base-200 bg-white p-8 shadow-soft md:p-10">
                <Badge>Application update</Badge>
                <h1 className="mt-4 font-display text-3xl font-semibold text-base-900">
                  Your application wasn&apos;t approved
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-base-600">
                  Thank you for your interest in Solenne. Our team wasn&apos;t able to approve this
                  application at this time. In a live program, partner support would follow up
                  with the reason and any next steps.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button as={RouteLink} to="/contact">
                    Contact partner support
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => {
                      signOut();
                      navigate("/signup");
                    }}
                  >
                    Start a new application
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <div>
                  <Badge>
                    <Sparkles className="h-3 w-3" />
                    Application received
                  </Badge>
                  <h1 className="mt-4 font-display text-3xl font-semibold leading-tight text-base-900 text-balance md:text-4xl">
                    Thanks, {distributor.name.split(" ")[0]}. Your partner application is in review.
                  </h1>
                  <p className="mt-3 text-base leading-relaxed text-base-600">
                    Your unique distributor ID and personal referral link are ready. A Solenne
                    reviewer approves every new registration before the workspace unlocks — in
                    this demo, an administrator can approve you from the admin console.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl border border-base-200 bg-white p-5 shadow-soft">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-base-500">
                      Distributor ID
                    </p>
                    <p className="mt-2 font-display text-2xl font-semibold text-base-900">
                      {distributor.id}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-base-200 bg-white p-5 shadow-soft">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-base-500">
                      Application status
                    </p>
                    <p className="mt-2">
                      <StatusBadge>{distributor.status}</StatusBadge>
                    </p>
                    <p className="mt-2 text-xs text-base-500">
                      Applied {formatDate(distributor.appliedAt || new Date().toISOString().slice(0, 10))}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-base-200 bg-white p-5 shadow-soft">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-base-500">
                      Sponsor
                    </p>
                    <p className="mt-2 font-semibold text-base-900">{distributor.sponsorName}</p>
                    <p className="mt-1 text-xs text-base-500">Referral code {distributor.referralCode}</p>
                  </div>
                </div>

                <div className="rounded-2xl border border-base-200 bg-white p-6 shadow-soft">
                  <div className="flex items-center gap-2 text-sm font-semibold text-base-900">
                    <Link2 className="h-4 w-4 text-brand-600" />
                    Your personal referral link
                  </div>
                  <p className="mt-1 text-sm text-base-600">
                    You can start sharing your link right away. Customer orders placed with your
                    code will be attributed to you once your account is approved.
                  </p>
                  <div className="mt-4">
                    <CopyField
                      value={distributor.referralLink}
                      label="Personal referral link"
                      id="pending-referral-link"
                    />
                  </div>
                </div>

                <div className="rounded-2xl border border-base-200 bg-white p-6 shadow-soft">
                  <p className="text-sm font-semibold text-base-900">What happens next</p>
                  <ol className="mt-4 space-y-4">
                    {timeline.map((step, index) => {
                      const done = index === 0;
                      const current = index === stageIndex;
                      const Icon = done ? CheckCircle2 : current ? Clock : ShieldCheck;
                      return (
                        <li key={step.title} className="flex gap-4">
                          <span
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                              done
                                ? "bg-accent-50 text-accent-600"
                                : current
                                  ? "bg-highlight-50 text-highlight-600"
                                  : "bg-base-100 text-base-400"
                            }`}
                          >
                            <Icon className="h-5 w-5" />
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-base-900">{step.title}</p>
                            <p className="mt-0.5 text-sm text-base-600">{step.helper}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                  <div className="mt-6 rounded-2xl bg-base-50 p-4 text-xs leading-relaxed text-base-500">
                    Sign out, sign in as the demo administrator to approve this application, then
                    sign back in with your distributor email and password. This demo keeps all
                    data in the current browser tab.
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Button as={RouteLink} to="/products" variant="secondary">
                    Browse the catalogue <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button as={RouteLink} to="/compensation-plan" variant="secondary">
                    Read the compensation plan
                  </Button>
                </div>
              </>
            )}
          </div>
        </Container>
      </main>
    </div>
  );
};

export default DistributorPending;
