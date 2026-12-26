import { useState } from "react";
import { KeyRound, Lock, ShieldCheck } from "lucide-react";
import AuthLayout from "../components/layouts/AuthLayout.jsx";
import Button from "../components/ui/Button.jsx";
import Notice from "../components/ui/Notice.jsx";
import { Alert, Input } from "../components/ui/Field.jsx";
import { demoCredentials } from "../data/operations.js";
import { RouteLink, useRouter } from "../router/Router.jsx";
import { useDemoStore } from "../state/DemoStore.jsx";

const AdminLogin = () => {
  const { navigate, route } = useRouter();
  const { signIn, session } = useDemoStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const demo = demoCredentials.admin;

  const handleSuccess = () => {
    if (route === "/admin/login") {
      navigate("/admin");
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");
    const result = signIn({ role: "admin", email, password });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    handleSuccess();
  };

  const handleDemo = () => {
    setError("");
    setEmail(demo.email);
    setPassword(demo.password);
    const result = signIn({ role: "admin", email: demo.email, password: demo.password });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    handleSuccess();
  };

  return (
    <AuthLayout>
      <div className="space-y-6">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-base-900 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white">
            <ShieldCheck className="h-3.5 w-3.5" /> Staff access only
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold text-base-900">
            Admin sign in
          </h2>
          <p className="mt-2 text-sm text-base-600">
            This console is for Solenne operations staff. Administrator accounts are not listed
            or linked anywhere on the public website, and all admin routes require an admin
            session.
          </p>
        </div>

        {session ? (
          <Alert tone="info">
            You&apos;re currently signed in as {session.name}. Signing in with a staff account
            will replace this session.
          </Alert>
        ) : null}

        <Notice title="Demo staff sign-in">
          No real authentication provider is connected yet. Use the demo staff account below; the
          session is held only in this browser tab.
        </Notice>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <Input
            id="admin-email"
            label="Staff email"
            type="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setError("");
            }}
            placeholder={demo.email}
            autoComplete="username"
            required
          />
          <div>
            <label htmlFor="admin-password" className="block text-sm font-medium text-base-700">
              Password
            </label>
            <div className="relative mt-2">
              <Lock
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-base-400"
                aria-hidden="true"
              />
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setError("");
                }}
                placeholder="Enter your staff password"
                autoComplete="current-password"
                className="w-full rounded-xl border border-base-200 bg-white py-2.5 pl-9 pr-3 text-sm text-base-900 outline-none transition placeholder:text-base-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-400/30"
                required
              />
            </div>
          </div>

          {error ? <Alert tone="error">{error}</Alert> : null}

          <Button type="submit" className="w-full">
            Sign in to admin console
          </Button>
        </form>

        <div className="rounded-2xl border border-base-200 bg-white p-5 shadow-soft">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-base-900">Demo staff account</p>
              <p className="mt-1 text-xs text-base-500">
                Full access to every admin module with mock data.
              </p>
            </div>
            <Button variant="secondary" size="sm" type="button" onClick={handleDemo}>
              <KeyRound className="h-4 w-4" /> Use demo
            </Button>
          </div>
          <dl className="mt-4 grid gap-2 text-xs text-base-600 sm:grid-cols-2">
            <div className="rounded-xl bg-base-50 px-3 py-2">
              <dt className="font-semibold text-base-500">Email</dt>
              <dd className="mt-0.5 break-all font-medium text-base-900">{demo.email}</dd>
            </div>
            <div className="rounded-xl bg-base-50 px-3 py-2">
              <dt className="font-semibold text-base-500">Password</dt>
              <dd className="mt-0.5 font-medium text-base-900">{demo.password}</dd>
            </div>
          </dl>
        </div>

        <p className="text-sm text-base-600">
          Not a staff member?{" "}
          <RouteLink to="/signin" className="font-semibold text-brand-600">
            Customer &amp; distributor sign in
          </RouteLink>
        </p>
      </div>
    </AuthLayout>
  );
};

export default AdminLogin;
