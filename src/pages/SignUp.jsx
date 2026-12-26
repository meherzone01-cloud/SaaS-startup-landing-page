import { useState } from "react";
import { BadgeCheck, HeartHandshake, ShoppingBag } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import Notice from "../components/ui/Notice.jsx";
import { Alert, Input, Select, checkClass } from "../components/ui/Field.jsx";
import { countries } from "../data/operations.js";
import { RouteLink, useRouter } from "../router/Router.jsx";
import { useDemoStore } from "../state/DemoStore.jsx";

const accountTypes = [
  {
    key: "customer",
    label: "Shop as a customer",
    hint: "Orders, rewards & profile",
    icon: ShoppingBag
  },
  {
    key: "distributor",
    label: "Share as a distributor",
    hint: "Referral link, team & commissions",
    icon: HeartHandshake
  }
];

const SignUp = () => {
  const { navigate } = useRouter();
  const { registerCustomer, registerDistributor } = useDemoStore();
  const [accountType, setAccountType] = useState("distributor");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    country: "United States",
    sponsorCode: ""
  });
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");
  const isDistributor = accountType === "distributor";

  const update = (key) => (event) => {
    setForm((prev) => ({ ...prev, [key]: event.target.value }));
    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");
    if (!agreed) {
      setError("Please confirm you understand this is a demo and accept the Terms and Privacy Policy.");
      return;
    }
    const result = isDistributor
      ? registerDistributor({
          name: form.name,
          email: form.email,
          password: form.password,
          country: form.country,
          sponsorCode: form.sponsorCode
        })
      : registerCustomer({
          name: form.name,
          email: form.email,
          password: form.password
        });

    if (!result.ok) {
      setError(result.error);
      return;
    }
    navigate(isDistributor ? "/distributor" : "/dashboard");
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-3xl font-semibold text-base-900">
          {isDistributor ? "Become a distributor" : "Create a customer account"}
        </h2>
        <p className="mt-2 text-sm text-base-600">
          {isDistributor
            ? "Register as a Solenne partner. You'll receive a unique distributor ID and referral link straight away; the team reviews every application before your workspace unlocks."
            : "Create a free customer account to place demo orders, track deliveries, and collect loyalty points."}
        </p>
      </div>

      <Notice title="Demo registration">
        This is a front-end demo with no backend connection. Use sample details — data lives only
        in this browser tab and resets on refresh.
      </Notice>

      <div className="grid gap-3 sm:grid-cols-2" role="group" aria-label="Account type">
        {accountTypes.map((entry) => {
          const Icon = entry.icon;
          const active = accountType === entry.key;
          return (
            <button
              key={entry.key}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setAccountType(entry.key);
                setError("");
              }}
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

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Input
          id="signup-name"
          label="Full name"
          value={form.name}
          onChange={update("name")}
          placeholder={isDistributor ? "Liam Carter" : "Alex Morgan"}
          autoComplete="name"
          required
        />
        <Input
          id="signup-email"
          label="Email address"
          type="email"
          value={form.email}
          onChange={update("email")}
          placeholder={isDistributor ? "liam@example.com" : "alex@example.com"}
          autoComplete="email"
          required
        />
        <Input
          id="signup-password"
          label="Password"
          type="password"
          value={form.password}
          onChange={update("password")}
          placeholder="At least 8 characters"
          autoComplete="new-password"
          hint="Minimum 8 characters. Stored only in this browser tab for the demo."
          required
        />

        {isDistributor ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <Select id="signup-country" label="Country of residence" value={form.country} onChange={update("country")}>
              {countries.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </Select>
            <Input
              id="signup-sponsor"
              label="Sponsor referral code (optional)"
              value={form.sponsorCode}
              onChange={update("sponsorCode")}
              placeholder="JORDAN-WELLNESS"
              hint="Try the demo partner code JORDAN-WELLNESS, or leave blank."
            />
          </div>
        ) : null}

        {isDistributor ? (
          <ul className="space-y-2 rounded-2xl border border-base-200 bg-base-50 p-4 text-xs leading-relaxed text-base-600">
            <li className="flex items-start gap-2">
              <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
              You&apos;ll get a unique distributor ID, personal referral link, and a pending
              application status.
            </li>
            <li className="flex items-start gap-2">
              <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
              An administrator approves or rejects each registration. Once approved, sign in to
              your full dashboard.
            </li>
            <li className="flex items-start gap-2">
              <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
              Commissions are paid only on eligible product sales — never for registering or
              recruiting. No income is guaranteed.
            </li>
          </ul>
        ) : null}

        <label className="flex items-start gap-2 text-sm text-base-600">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(event) => {
              setAgreed(event.target.checked);
              setError("");
            }}
            className={`mt-1 ${checkClass}`}
          />
          <span>
            I understand this is a demonstration site and agree to the{" "}
            <RouteLink to="/terms" className="font-semibold text-brand-600">
              Terms &amp; Conditions
            </RouteLink>{" "}
            and{" "}
            <RouteLink to="/privacy-policy" className="font-semibold text-brand-600">
              Privacy Policy
            </RouteLink>
            .
          </span>
        </label>

        {error ? <Alert tone="error">{error}</Alert> : null}

        <Button type="submit" className="w-full">
          {isDistributor ? "Submit distributor application" : "Create customer account"}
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
