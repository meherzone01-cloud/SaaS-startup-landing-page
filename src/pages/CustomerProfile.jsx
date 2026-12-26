import { useState } from "react";
import { BadgeCheck, Gift, Mail, MapPin, Phone, ShieldCheck, UserRound } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import Notice from "../components/ui/Notice.jsx";
import Panel from "../components/ui/Panel.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import { Alert, Input, Select } from "../components/ui/Field.jsx";
import { countries } from "../data/operations.js";
import { formatDate, formatNumber } from "../lib/format.js";
import { RouteLink } from "../router/Router.jsx";
import { useDemoStore } from "../state/DemoStore.jsx";

const CustomerProfile = () => {
  const { session, customers, updateCustomer } = useDemoStore();
  const customer = customers.find((entry) => entry.id === session?.id);
  const [form, setForm] = useState({
    name: customer?.name || "",
    phone: customer?.phone || "",
    address: customer?.address || "",
    city: customer?.city || "",
    postal: customer?.postal || "",
    country: customer?.country || "United States"
  });
  const [feedback, setFeedback] = useState(null);

  const update = (key) => (event) => {
    setForm((prev) => ({ ...prev, [key]: event.target.value }));
    setFeedback(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const result = updateCustomer(session.id, form);
    if (!result.ok) {
      setFeedback({ type: "error", message: result.error });
      return;
    }
    setFeedback({ type: "success", message: "Your profile was updated for this demo session." });
  };

  if (!customer) {
    return (
      <Notice title="Profile unavailable">
        We couldn&apos;t find your customer record. Sign out and sign in again to restore the
        demo session.
      </Notice>
    );
  }

  return (
    <div className="space-y-8">
      <Notice title="Demo profile">
        Changes update mock data in this browser tab only. Nothing is saved to a server and
        everything resets when you refresh.
      </Notice>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
        <Panel title="Personal profile" description="Used for demo orders and delivery details">
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                id="profile-name"
                label="Full name"
                value={form.name}
                onChange={update("name")}
                autoComplete="name"
                required
              />
              <Input
                id="profile-email"
                label="Email address"
                type="email"
                value={customer.email}
                readOnly
                disabled
                hint="Email changes will be supported once authentication is connected."
              />
              <Input
                id="profile-phone"
                label="Phone"
                type="tel"
                value={form.phone}
                onChange={update("phone")}
                autoComplete="tel"
                placeholder="+1 (503) 555-0100"
              />
              <Select
                id="profile-country"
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
                id="profile-address"
                label="Street address"
                className="sm:col-span-2"
                value={form.address}
                onChange={update("address")}
                autoComplete="street-address"
                placeholder="214 Alder Street"
              />
              <Input
                id="profile-city"
                label="City / region"
                value={form.city}
                onChange={update("city")}
                autoComplete="address-level2"
              />
              <Input
                id="profile-postal"
                label="Postal code"
                value={form.postal}
                onChange={update("postal")}
                autoComplete="postal-code"
              />
            </div>

            {feedback ? (
              <Alert tone={feedback.type === "error" ? "error" : "success"}>
                {feedback.message}
              </Alert>
            ) : null}

            <div className="flex flex-wrap items-center gap-3">
              <Button type="submit">Save profile</Button>
              <Button as={RouteLink} to="/dashboard" variant="secondary">
                Back to dashboard
              </Button>
            </div>
          </form>
        </Panel>

        <div className="space-y-6">
          <Panel title="Account" description="Customer membership">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-500/20 text-sm font-semibold text-brand-700">
                {customer.initials}
              </span>
              <div>
                <p className="text-base font-semibold text-base-900">{customer.name}</p>
                <p className="text-xs text-base-500">
                  {customer.id} · Joined {formatDate(customer.joined)}
                </p>
              </div>
              <span className="ml-auto">
                <StatusBadge>{customer.status}</StatusBadge>
              </span>
            </div>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-3">
                <dt className="flex items-center gap-2 text-base-500">
                  <Mail className="h-4 w-4 text-brand-500" /> Email
                </dt>
                <dd className="truncate font-medium text-base-900">{customer.email}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="flex items-center gap-2 text-base-500">
                  <Phone className="h-4 w-4 text-brand-500" /> Phone
                </dt>
                <dd className="font-medium text-base-900">{customer.phone || "Not added"}</dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="flex items-center gap-2 text-base-500">
                  <MapPin className="mt-0.5 h-4 w-4 text-brand-500" /> Address
                </dt>
                <dd className="max-w-[60%] text-right font-medium text-base-900">
                  {[customer.address, customer.city, customer.postal, customer.country]
                    .filter(Boolean)
                    .join(", ") || "Not added"}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="flex items-center gap-2 text-base-500">
                  <Gift className="h-4 w-4 text-accent-500" /> Rewards
                </dt>
                <dd className="font-medium text-base-900">
                  {customer.loyaltyTier} · {formatNumber(customer.points)} pts
                </dd>
              </div>
            </dl>
            <Button as={RouteLink} to="/dashboard/orders" variant="secondary" className="mt-5 w-full">
              View order history
            </Button>
          </Panel>

          <div className="rounded-2xl border border-base-200 bg-base-900 p-6 text-white shadow-soft">
            <div className="flex items-center gap-2 text-sm font-semibold text-base-200">
              <ShieldCheck className="h-4 w-4 text-accent-300" />
              Built for Supabase
            </div>
            <p className="mt-3 text-sm leading-relaxed text-base-200">
              This demo profile is ready to map to a hosted <code>profiles</code> table. When
              Supabase auth is connected, server-side row-level rules would restrict each
              customer to their own record.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-base-300">
              <span className="inline-flex items-center gap-1">
                <BadgeCheck className="h-4 w-4 text-accent-300" /> Role: customer
              </span>
              <span className="inline-flex items-center gap-1">
                <UserRound className="h-4 w-4 text-accent-300" /> {session.initials}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerProfile;
