import { useState } from "react";
import { BadgeCheck, Copy, IdCard, MapPin, Sparkles } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import CopyField from "../components/ui/CopyField.jsx";
import Notice from "../components/ui/Notice.jsx";
import Panel from "../components/ui/Panel.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import { Alert, Input, Select, Textarea } from "../components/ui/Field.jsx";
import { countries } from "../data/operations.js";
import { RouteLink } from "../router/Router.jsx";
import { useDemoStore } from "../state/DemoStore.jsx";

const DistributorProfile = () => {
  const { activePartner, updateDistributor } = useDemoStore();
  const [form, setForm] = useState({
    name: activePartner.name || "",
    phone: activePartner.phone || "",
    address: activePartner.address || "",
    city: activePartner.city || "",
    postal: activePartner.postal || "",
    country: activePartner.country || "United States",
    bio: activePartner.bio || ""
  });
  const [feedback, setFeedback] = useState(null);

  const update = (key) => (event) => {
    setForm((prev) => ({ ...prev, [key]: event.target.value }));
    setFeedback(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const result = updateDistributor(activePartner.id, form);
    if (!result.ok) {
      setFeedback({ type: "error", message: result.error });
      return;
    }
    setFeedback({ type: "success", message: "Your distributor profile was updated for this demo session." });
  };

  return (
    <div className="space-y-8">
      <Notice title="Demo profile">
        Changes update mock data in this browser tab only. Distributor IDs are permanent and
        assigned by the company; email changes will be available once authentication is
        connected.
      </Notice>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
        <Panel title="Personal profile" description="Shown on referral pages and team records">
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                id="dist-name"
                label="Full name"
                value={form.name}
                onChange={update("name")}
                autoComplete="name"
                required
              />
              <Input
                id="dist-email"
                label="Email address"
                type="email"
                value={activePartner.email}
                readOnly
                disabled
                hint="Email is tied to the demo sign-in account."
              />
              <Input
                id="dist-phone"
                label="Phone"
                type="tel"
                value={form.phone}
                onChange={update("phone")}
                autoComplete="tel"
                placeholder="+1 (503) 555-0119"
              />
              <Select
                id="dist-country"
                label="Country"
                value={form.country}
                onChange={update("country")}
              >
                {countries.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </Select>
              <Input
                id="dist-address"
                label="Street address"
                className="sm:col-span-2"
                value={form.address}
                onChange={update("address")}
                autoComplete="street-address"
              />
              <Input
                id="dist-city"
                label="City / region"
                value={form.city}
                onChange={update("city")}
                autoComplete="address-level2"
              />
              <Input
                id="dist-postal"
                label="Postal code"
                value={form.postal}
                onChange={update("postal")}
                autoComplete="postal-code"
              />
              <Textarea
                id="dist-bio"
                label="Short bio"
                rows={3}
                className="sm:col-span-2"
                value={form.bio}
                onChange={update("bio")}
                placeholder="Tell customers a little about what you share and why."
                hint="A sentence or two for your partner profile."
              />
            </div>

            {feedback ? (
              <Alert tone={feedback.type === "error" ? "error" : "success"}>
                {feedback.message}
              </Alert>
            ) : null}

            <div className="flex flex-wrap items-center gap-3">
              <Button type="submit">Save profile</Button>
              <Button as={RouteLink} to="/distributor" variant="secondary">
                Back to overview
              </Button>
            </div>
          </form>
        </Panel>

        <div className="space-y-6">
          <Panel title="Distributor identity" description="Permanent partner record">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-500/20 text-sm font-semibold text-brand-700">
                {activePartner.initials}
              </span>
              <div>
                <p className="text-base font-semibold text-base-900">{activePartner.name}</p>
                <p className="text-xs text-base-500">{activePartner.rank}</p>
              </div>
              <span className="ml-auto">
                <StatusBadge>{activePartner.status}</StatusBadge>
              </span>
            </div>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-3">
                <dt className="flex items-center gap-2 text-base-500">
                  <IdCard className="h-4 w-4 text-brand-500" /> Distributor ID
                </dt>
                <dd className="font-semibold text-base-900">{activePartner.id}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="flex items-center gap-2 text-base-500">
                  <Sparkles className="h-4 w-4 text-brand-500" /> Sponsor
                </dt>
                <dd className="font-medium text-base-900">{activePartner.sponsorName}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="flex items-center gap-2 text-base-500">
                  <BadgeCheck className="h-4 w-4 text-accent-500" /> Joined
                </dt>
                <dd className="font-medium text-base-900">{activePartner.joined}</dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="flex items-center gap-2 text-base-500">
                  <MapPin className="mt-0.5 h-4 w-4 text-brand-500" /> Location
                </dt>
                <dd className="max-w-[60%] text-right font-medium text-base-900">
                  {[activePartner.city, activePartner.country].filter(Boolean).join(", ") || "Not added"}
                </dd>
              </div>
            </dl>
          </Panel>

          <Panel title="Referral identity" description="Share these details with customers">
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-base-200 bg-base-50 px-4 py-3 text-sm">
              <span className="flex items-center gap-2 text-base-600">
                <Copy className="h-4 w-4 text-brand-500" /> Referral code
              </span>
              <span className="font-semibold text-base-900">{activePartner.referralCode}</span>
            </div>
            <div className="mt-4">
              <CopyField
                value={activePartner.referralLink}
                label="Personal referral link"
                id="profile-referral-link"
              />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-base-500">
              Customers who order in the demo with your referral code credit your sample ledger on
              eligible product volume only.
            </p>
            <Button as={RouteLink} to="/distributor/referrals" variant="secondary" className="mt-4 w-full">
              Manage referral links
            </Button>
          </Panel>
        </div>
      </div>
    </div>
  );
};

export default DistributorProfile;
