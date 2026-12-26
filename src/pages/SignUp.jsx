import { useState } from "react";
import { Lock, Mail, User } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import Notice from "../components/ui/Notice.jsx";
import { RouteLink, useRouter } from "../router/Router.jsx";

const SignUp = () => {
  const { navigate } = useRouter();
  const [accountType, setAccountType] = useState("distributor");

  const handleSubmit = (event) => {
    event.preventDefault();
    navigate(accountType === "customer" ? "/dashboard" : "/distributor");
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-3xl font-semibold text-base-900">Join Solenne</h2>
        <p className="mt-2 text-sm text-base-600">
          Create a demo account as a customer or a distributor — no real onboarding required.
        </p>
      </div>

      <Notice title="Demo sign-up">
        This is a front-end demo with no backend connection. Use dummy details to preview a
        dashboard.
      </Notice>

      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block text-sm font-medium text-base-700">
          Full name
          <div className="mt-2 flex items-center gap-2 rounded-xl border border-base-200 bg-white px-3 py-2">
            <User className="h-4 w-4 text-base-400" />
            <input
              type="text"
              placeholder="Jordan Ellis"
              className="w-full border-0 bg-transparent text-sm text-base-900 outline-none"
              required
            />
          </div>
        </label>
        <label className="block text-sm font-medium text-base-700">
          Email address
          <div className="mt-2 flex items-center gap-2 rounded-xl border border-base-200 bg-white px-3 py-2">
            <Mail className="h-4 w-4 text-base-400" />
            <input
              type="email"
              placeholder="jordan@example.com"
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
              placeholder="Create a password"
              className="w-full border-0 bg-transparent text-sm text-base-900 outline-none"
              required
            />
          </div>
        </label>
        <fieldset>
          <legend className="text-sm font-medium text-base-700">I want to</legend>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            <label
              className={`flex cursor-pointer items-start gap-2 rounded-xl border px-3 py-3 text-sm transition ${
                accountType === "distributor"
                  ? "border-brand-300 bg-brand-50 text-brand-700"
                  : "border-base-200 bg-white text-base-600 hover:border-brand-200"
              }`}
            >
              <input
                type="radio"
                name="accountType"
                value="distributor"
                checked={accountType === "distributor"}
                onChange={(event) => setAccountType(event.target.value)}
                className="mt-0.5 h-4 w-4"
              />
              <span>
                <span className="block font-semibold">Share as a distributor</span>
                <span className="block text-xs text-base-500">Referral links & commissions</span>
              </span>
            </label>
            <label
              className={`flex cursor-pointer items-start gap-2 rounded-xl border px-3 py-3 text-sm transition ${
                accountType === "customer"
                  ? "border-brand-300 bg-brand-50 text-brand-700"
                  : "border-base-200 bg-white text-base-600 hover:border-brand-200"
              }`}
            >
              <input
                type="radio"
                name="accountType"
                value="customer"
                checked={accountType === "customer"}
                onChange={(event) => setAccountType(event.target.value)}
                className="mt-0.5 h-4 w-4"
              />
              <span>
                <span className="block font-semibold">Shop as a customer</span>
                <span className="block text-xs text-base-500">Orders, refills & rewards</span>
              </span>
            </label>
          </div>
        </fieldset>

        <label className="flex items-start gap-2 text-sm text-base-600">
          <input type="checkbox" className="mt-1 h-4 w-4 rounded border-base-300" required />
          I understand this is a demo and agree to the Terms of Service and Privacy Policy.
        </label>

        <Button type="submit" className="w-full">
          Create demo account
        </Button>
      </form>

      <p className="text-sm text-base-600">
        Already have an account?{" "}
        <RouteLink to="/signin" className="font-semibold text-brand-600">
          Sign in
        </RouteLink>
      </p>
    </div>
  );
};

export default SignUp;
