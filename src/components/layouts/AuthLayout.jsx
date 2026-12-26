import Logo from "../ui/Logo.jsx";
import { RouteLink } from "../../router/Router.jsx";

const AuthLayout = ({ children }) => (
  <div className="min-h-screen bg-base-50">
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-base-900 px-12 py-12 text-white lg:flex">
        <RouteLink to="/" aria-label="Solenne home" className="flex items-center gap-3">
          <Logo variant="dark" subtitle="Distributor & customer portal" />
        </RouteLink>
        <div className="space-y-6">
          <h1 className="font-display text-4xl font-semibold">Share wellness. Track every sale.</h1>
          <p className="text-base text-base-200">
            Sign in to shop the catalogue, manage your refills, or run your distributor
            business — all from one calm workspace.
          </p>
          <ul className="space-y-3 text-sm text-base-200">
            <li>• Customer dashboard for orders, refills, and rewards</li>
            <li>• Distributor tools for referral links, team, and commissions</li>
            <li>• Demo data only — no real payments or payouts</li>
          </ul>
        </div>
        <p className="text-xs text-base-400">
          Solenne demo · Product-first direct selling, never recruitment fees.
        </p>
      </div>

      <div className="flex min-h-screen items-center justify-center px-6 py-12">
        <div className="w-full max-w-md space-y-8">
          <RouteLink to="/" className="text-sm font-semibold text-brand-600">
            ← Back to homepage
          </RouteLink>
          {children}
        </div>
      </div>
    </div>
  </div>
);

export default AuthLayout;
