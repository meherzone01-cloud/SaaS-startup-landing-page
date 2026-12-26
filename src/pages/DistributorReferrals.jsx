import { ArrowUpRight, Link2, Share2 } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import CopyField from "../components/ui/CopyField.jsx";
import Notice from "../components/ui/Notice.jsx";
import Panel from "../components/ui/Panel.jsx";
import StatCard from "../components/ui/StatCard.jsx";
import { formatNumber } from "../lib/format.js";
import { RouteLink } from "../router/Router.jsx";
import { useDemoStore } from "../state/DemoStore.jsx";

const DistributorReferrals = () => {
  const { activePartner } = useDemoStore();
  const isPrimaryDemoPartner = activePartner.id === "PT-1042";
  const baseUrl = activePartner.referralLink;

  const links = [
    {
      id: "RL-01",
      label: "Personal catalogue",
      description: "Your main storefront link — share it in bio, chats, or printed cards.",
      url: baseUrl,
      visits: isPrimaryDemoPartner ? 482 : 0,
      customers: isPrimaryDemoPartner ? 37 : 0
    },
    {
      id: "RL-02",
      label: "Renewal Serum spotlight",
      description: "A landing page for the skincare product you share most often.",
      url: `${baseUrl}/renewal-serum`,
      visits: isPrimaryDemoPartner ? 216 : 0,
      customers: isPrimaryDemoPartner ? 19 : 0
    },
    {
      id: "RL-03",
      label: "Evening calm bundle",
      description: "A curated bundle link for Calm Blend and Lavender Home Mist.",
      url: `${baseUrl}/evening-calm`,
      visits: isPrimaryDemoPartner ? 128 : 0,
      customers: isPrimaryDemoPartner ? 9 : 0
    }
  ];

  const totalVisits = links.reduce((sum, link) => sum + link.visits, 0);
  const totalCustomers = links.reduce((sum, link) => sum + link.customers, 0);

  const stats = [
    { label: "Link visits (demo)", value: formatNumber(totalVisits), change: "All links" },
    { label: "Referred customers", value: String(totalCustomers), change: "Sample audience" },
    { label: "Levels paid", value: "5", change: "Unilevel plan" },
    { label: "Referral code", value: activePartner.referralCode, change: "Approved partners only" }
  ];

  return (
    <div className="space-y-8">
      <Notice title="Demo referral links">
        Links point to an example domain and audience numbers are mock data. In this demo
        storefront, the checkout uses referral <strong>codes</strong> (try {activePartner.referralCode}) to attribute
        sample orders and commission entries.
      </Notice>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard key={item.label} {...item} />
        ))}
      </div>

      <Panel
        title="Referral links"
        description="Share these links to send customers to your catalogue"
        action={
          <Button as={RouteLink} to="/distributor/team" variant="secondary" size="sm">
            View my team <ArrowUpRight className="h-4 w-4" />
          </Button>
        }
      >
        <div className="space-y-4">
          {links.map((link) => (
            <div key={link.id} className="rounded-2xl border border-base-200 bg-base-50 p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="flex items-center gap-2 text-base font-semibold text-base-900">
                    <Link2 className="h-4 w-4 text-brand-500" />
                    {link.label}
                  </h2>
                  <p className="mt-1 text-sm text-base-600">{link.description}</p>
                </div>
                <div className="flex flex-wrap gap-2 text-xs font-semibold text-base-600">
                  <span className="rounded-full border border-base-200 bg-white px-3 py-1">
                    {formatNumber(link.visits)} visits
                  </span>
                  <span className="rounded-full border border-base-200 bg-white px-3 py-1">
                    {link.customers} customers
                  </span>
                </div>
              </div>
              <div className="mt-4">
                <CopyField
                  value={link.url}
                  label={`${link.label} referral link`}
                  id={`referral-${link.id}`}
                />
              </div>
            </div>
          ))}
        </div>
      </Panel>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <Panel title="How referral attribution works" description="Product volume only">
          <ol className="space-y-4 text-sm text-base-600">
            <li className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-semibold text-white">
                1
              </span>
              <span>
                A customer orders in the storefront and enters your referral code at checkout.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-semibold text-white">
                2
              </span>
              <span>
                The order is attributed to your distributor ID. Only eligible product volume (PV)
                counts.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-semibold text-white">
                3
              </span>
              <span>
                A sample commission line appears in your ledger as &ldquo;Pending clearance&rdquo;, then
                clears after the 7-day guarantee window.
              </span>
            </li>
          </ol>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button as={RouteLink} to="/distributor/sales">
              View sales history <ArrowUpRight className="h-4 w-4" />
            </Button>
            <Button as={RouteLink} to="/products" variant="secondary">
              <Share2 className="h-4 w-4" /> Open catalogue
            </Button>
          </div>
        </Panel>

        <div className="rounded-2xl border border-base-200 bg-base-900 p-6 text-white shadow-soft">
          <div className="flex items-center gap-2 text-sm font-semibold text-base-200">
            <Share2 className="h-4 w-4 text-accent-300" />
            Share responsibly
          </div>
          <p className="mt-3 text-sm leading-relaxed text-base-200">
            Recommend products you genuinely use. Avoid income guarantees, medical claims, or
            pressure. Product-first commissions come only from real customer sales volume — never
            from recruiting.
          </p>
          <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3 text-xs text-base-300">
            Demo code: <span className="font-semibold text-white">{activePartner.referralCode}</span>{" "}
            · Valid orders update your ledger automatically.
          </div>
        </div>
      </div>
    </div>
  );
};

export default DistributorReferrals;
