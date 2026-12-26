import { ArrowUpRight, Lock, Mail } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import Notice from "../components/ui/Notice.jsx";
import { RouteLink, useRouter } from "../router/Router.jsx";

const demoWorkspaces = [
  { label: "Customer dashboard", to: "/dashboard", hint: "Orders, refills, rewards" },
  { label: "Distributor dashboard", to: "/distributor", hint: "Referrals, team, commissions" },
  { label: "Admin dashboard", to: "/admin", hint: "Verification and withdrawals" }
];

const SignIn = () => {
  const { navigate } = useRouter();

  const handleSubmit = (event) => {
    event.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-3xl font-semibold text-base-900">Sign in</h2>
        <p className="mt-2 text-sm text-base-600">
          Use any email and password to preview the demo workspace.
        </p>
      </div>

      <Notice title="Demo sign-in">
        No authentication provider is connected. Submitting opens the customer dashboard.
      </Notice>

      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block text-sm font-medium text-base-700">
          Email address
          <div className="mt-2 flex items-center gap-2 rounded-xl border border-base-200 bg-white px-3 py-2">
            <Mail className="h-4 w-4 text-base-400" />
            <input
              type="email"
              placeholder="maya@example.com"
              className="w-full border-0 bg-transparent text-sm text-base-900 outline-none"
              required
            />
          </div>
        </label>
        <label className="block text-sm font-medium text-base-700">
          Password
          <div className="mt-2 flex items-center gap-2 rounded-xl border border-base-200 bg-white px-3 py-2">
            <Lock className="h-4 w-4 text-base-400" />
            <input
              type="password"
              placeholder="Enter any password"
              className="w-full border-0 bg-transparent text-sm text-base-900 outline-none"
              required
            />
          </div>
        </label>

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-base-600">
            <input type="checkbox" className="h-4 w-4 rounded border-base-300" />
            Remember me
          </label>
          <span className="text-brand-600">Forgot password?</span>
        </div>

        <Button type="submit" className="w-full">
          Sign in to demo
        </Button>
      </form>

      <p className="text-sm text-base-600">
        New to Solenne?{" "}
        <RouteLink to="/signup" className="font-semibold text-brand-600">
          Become a distributor
        </RouteLink>
      </p>

      <div className="rounded-2xl border border-base-200 bg-white p-5 shadow-soft">
        <p className="text-sm font-semibold text-base-900">Explore the demo workspaces</p>
        <p className="mt-1 text-xs text-base-500">
          Jump straight into each role — all data is mock.
        </p>
        <div className="mt-4 flex flex-col gap-2 text-sm">
          {demoWorkspaces.map((item) => (
            <RouteLink
              key={item.to}
              to={item.to}
              className="flex items-center justify-between gap-3 rounded-xl border border-base-200 px-3 py-2 text-base-700 transition hover:border-brand-200 hover:bg-brand-50"
            >
              <span>
                <span className="block font-semibold text-base-900">{item.label}</span>
                <span className="block text-xs text-base-500">{item.hint}</span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-brand-500" />
            </RouteLink>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SignIn;
