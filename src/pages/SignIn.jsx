import { useState } from "react";
import { KeyRound, Lock, Mail, ShoppingBag, Sparkles, Users } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import Notice from "../components/ui/Notice.jsx";
import { Alert, Input } from "../components/ui/Field.jsx";
import { demoCredentials } from "../data/operations.js";
import { RouteLink, useRouter } from "../router/Router.jsx";
import { useDemoStore } from "../state/DemoStore.jsx";

const roles = [
  { key: "customer", label: "Customer", hint: "Orders, points, and profile", icon: ShoppingBag },
  { key: "distributor", label: "Distributor", hint: "Team, sales, and commissions", icon: Users }
];

const portalHome = { customer: "/dashboard", distributor: "/distributor" };

const SignIn = ({ requiredRole = null }) => {
  const { navigate } = useRouter();
  const { signIn, session } = useDemoStore();
  const [role, setRole] = useState(requiredRole || "customer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const activeRole = requiredRole || role;
  const demo = demoCredentials[activeRole];
  const activeConfig = roles.find((entry) => entry.key === activeRole) || roles[0];

  const finish = (user) => {
    if (!requiredRole) {
      navigate(portalHome[user.role] || "/");
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");
    const result = signIn({ role: activeRole, email, password });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    finish(result.user);
  };

  const handleDemo = () => {
    setError("");
    setEmail(demo.email);
    setPassword(demo.password);
    const result = signIn({ role: activeRole, email: demo.email, password: demo.password });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    finish(result.user);
  };

  const switchRole = (nextRole) => {
    setRole(nextRole);
    setError("");
    setEmail("");
    setPassword("");
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-3xl font-semibold text-base-900">
          {requiredRole ? `${activeConfig.label} sign in` : "Sign in"}
        </h2>
        <p className="mt-2 text-sm text-base-600">
          {requiredRole
            ? `Sign in with your ${activeConfig.label.toLowerCase()} account to continue to ${activeConfig.hint.toLowerCase()}.`
            : "Access your customer or distributor workspace."}
        </p>
      </div>

      {session ? (
        <Alert tone="info">
          You&apos;re currently signed in as {session.name}. Signing in below will switch to the
          selected account type.
        </Alert>
      ) : null}

      <Notice title="Demo sign-in">
        No authentication provider is connected yet. Use the demo account for this role, or
        register a new account — sessions reset when you refresh the page.
      </Notice>

      {!requiredRole ? (
        <div className="grid gap-3 sm:grid-cols-2" role="tablist" aria-label="Account type">
          {roles.map((entry) => {
            const Icon = entry.icon;
            const active = activeRole === entry.key;
            return (
              <button
                key={entry.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => switchRole(entry.key)}
                className={`flex items-start gap-3 rounded-2xl border px-4 py-3 text-left text-sm transition ${
                  active
                    ? "border-brand-300 bg-brand-50 text-brand-700 shadow-soft"
                    : "border-base-200 bg-white text-base-600 hover:border-brand-200"
                }`}
              >
                <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${active ? "text-brand-600" : "text-base-400"}`} />
                <span>
                  <span className="block font-semibold">{entry.label}</span>
                  <span className="block text-xs text-base-500">{entry.hint}</span>
                </span>
              </button>
            );
          })}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <Input
          id="signin-email"
          label="Email address"
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setError("");
          }}
          placeholder={demo.email}
          autoComplete="email"
          required
        />
        <div>
          <label htmlFor="signin-password" className="block text-sm font-medium text-base-700">
            Password
          </label>
          <div className="relative mt-2">
            <Lock
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-base-400"
              aria-hidden="true"
            />
            <input
              id="signin-password"
              type="password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setError("");
              }}
              placeholder="Enter your password"
              autoComplete="current-password"
              className="w-full rounded-xl border border-base-200 bg-white py-2.5 pl-9 pr-3 text-sm text-base-900 outline-none transition placeholder:text-base-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-400/30"
              required
            />
          </div>
        </div>

        {error ? <Alert tone="error">{error}</Alert> : null}

        <Button type="submit" className="w-full">
          Sign in as {activeConfig.label.toLowerCase()}
        </Button>
      </form>

      <div className="rounded-2xl border border-base-200 bg-white p-5 shadow-soft">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-base-900">
              <Sparkles className="h-4 w-4 text-brand-500" />
              Demo {activeConfig.label.toLowerCase()} account
            </p>
            <p className="mt-1 text-xs text-base-500">
              One click signs you in with sample data for this role.
            </p>
          </div>
          <Button variant="secondary" size="sm" onClick={handleDemo} type="button">
            <KeyRound className="h-4 w-4" /> Use demo
          </Button>
        </div>
        <dl className="mt-4 grid gap-2 text-xs text-base-600 sm:grid-cols-2">
          <div className="rounded-xl bg-base-50 px-3 py-2">
            <dt className="flex items-center gap-1.5 font-semibold text-base-500">
              <Mail className="h-3.5 w-3.5" /> Email
            </dt>
            <dd className="mt-0.5 break-all font-medium text-base-900">{demo.email}</dd>
          </div>
          <div className="rounded-xl bg-base-50 px-3 py-2">
            <dt className="flex items-center gap-1.5 font-semibold text-base-500">
              <Lock className="h-3.5 w-3.5" /> Password
            </dt>
            <dd className="mt-0.5 font-medium text-base-900">{demo.password}</dd>
          </div>
        </dl>
      </div>

      <p className="text-sm text-base-600">
        New to Solenne?{" "}
        <RouteLink to="/signup" className="font-semibold text-brand-600">
          Create a customer or distributor account
        </RouteLink>
      </p>
    </div>
  );
};

export default SignIn;
