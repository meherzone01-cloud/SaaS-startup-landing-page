import { ArrowUpRight } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import { ColumnChart, RankedBars } from "../components/ui/Charts.jsx";
import Notice from "../components/ui/Notice.jsx";
import Panel from "../components/ui/Panel.jsx";
import StatCard from "../components/ui/StatCard.jsx";
import { formatCurrency, formatNumber } from "../lib/format.js";
import {
  getMonthlySales,
  getOrderTotals,
  getSalesByCategory,
  getTopProducts
} from "../lib/reports.js";
import { RouteLink } from "../router/Router.jsx";
import { useDemoStore } from "../state/DemoStore.jsx";

const compactCurrency = (value) =>
  value >= 1000 ? `$${(value / 1000).toFixed(1)}k` : `$${Math.round(value)}`;

const AdminReports = () => {
  const { orders } = useDemoStore();
  const totals = getOrderTotals(orders);
  const months = getMonthlySales(orders, 6);
  const monthly = months.map((bucket) => ({ label: bucket.label, value: Math.round(bucket.revenue) }));
  const monthlyPV = months.map((bucket) => ({ label: bucket.label, value: bucket.pv }));
  const byCategory = getSalesByCategory(orders);
  const topProducts = getTopProducts(orders, 5);

  const statusCounts = ["Processing", "Shipped", "Delivered", "Cancelled"].map((status) => ({
    label: status,
    value: orders.filter((order) => order.status === status).length
  }));

  const distributorMap = new Map();
  orders
    .filter((order) => order.status !== "Cancelled")
    .forEach((order) => {
      const key = order.distributorId || "unattributed";
      const current = distributorMap.get(key) || {
        label: order.distributorName || "Storefront (unattributed)",
        value: 0,
        orders: 0
      };
      current.value += order.total;
      current.orders += 1;
      distributorMap.set(key, current);
    });
  const byDistributor = [...distributorMap.values()].sort((a, b) => b.value - a.value);

  return (
    <div className="space-y-8">
      <Notice title="Sales reports (demo)">
        All figures are calculated live from mock orders in this browser tab. Cancelled orders are
        excluded from revenue, volume, and product rankings. New demo orders placed in the
        storefront appear in these reports immediately.
      </Notice>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Gross sales" value={formatCurrency(totals.revenue)} change="Excl. cancelled" />
        <StatCard label="Orders" value={String(totals.orderCount)} change={`${statusCounts[3].value} cancelled`} />
        <StatCard label="Average order value" value={formatCurrency(totals.aov)} change="Demo" />
        <StatCard label="Units sold" value={formatNumber(totals.units)} change="All products" />
        <StatCard label="Product volume" value={`${formatNumber(totals.pv)} PV`} change="Commission base" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Monthly sales value" description="Six-month trend (USD, demo orders)">
          <ColumnChart
            data={monthly}
            formatValue={compactCurrency}
            ariaLabel="Monthly sales value for the last six months"
          />
        </Panel>
        <Panel title="Monthly product volume" description="Eligible PV recorded per month">
          <ColumnChart
            data={monthlyPV}
            formatValue={(value) => `${formatNumber(value)}`}
            barClass="bg-accent-500"
            ariaLabel="Monthly product volume for the last six months"
          />
        </Panel>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Sales by category" description="Revenue and units across the three ranges">
          <RankedBars
            data={byCategory.map((item) => ({
              label: item.label,
              value: item.revenue,
              units: item.units,
              pv: item.pv
            }))}
            formatValue={formatCurrency}
            formatMeta={(item) => `${formatNumber(item.units)} units`}
            emptyLabel="No product sales recorded yet."
          />
        </Panel>

        <Panel
          title="Sales by distributor"
          description="Order value attributed through partner referral codes"
          action={
            <Button as={RouteLink} to="/admin/commissions" variant="secondary" size="sm">
              Commission report <ArrowUpRight className="h-4 w-4" />
            </Button>
          }
        >
          <RankedBars
            data={byDistributor}
            formatValue={formatCurrency}
            formatMeta={(item) => `${item.orders} orders`}
            barClass="bg-accent-500"
            emptyLabel="No attributed orders yet."
          />
          <p className="mt-4 text-xs leading-relaxed text-base-500">
            Unattributed storefront orders had no distributor referral code. Demo orders placed
            with code JORDAN-WELLNESS are attributed to Jordan Ellis (PT-1042).
          </p>
        </Panel>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <Panel title="Top products" description="Ranked by sales value across demo orders">
          <div className="relative overflow-x-auto rounded-2xl border border-base-200">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="bg-base-50">
                <tr className="text-xs uppercase tracking-[0.15em] text-base-500">
                  <th scope="col" className="px-4 py-3 font-semibold">Product</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Units</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Product volume</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Sales value</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((product) => (
                  <tr key={product.productId} className="border-t border-base-100">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image}
                          alt=""
                          className="h-10 w-10 rounded-xl border border-base-200 object-cover"
                          loading="lazy"
                          decoding="async"
                        />
                        <span className="font-semibold text-base-900">{product.name}</span>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right text-base-900">
                      {formatNumber(product.units)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right text-base-600">
                      {formatNumber(product.pv)} PV
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right font-semibold text-base-900">
                      {formatCurrency(product.revenue)}
                    </td>
                  </tr>
                ))}
                {!topProducts.length ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-sm text-base-500">
                      No product sales recorded yet.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel title="Order status mix" description="Current state of all demo orders">
          <div className="grid grid-cols-2 gap-3">
            {statusCounts.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-base-200 bg-base-50 p-4"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-base-500">
                  {item.label}
                </p>
                <p className="mt-1 text-2xl font-semibold text-base-900">{item.value}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-base-500">
            This reports on mock data only and is not a financial statement. No payments or
            payouts are processed.
          </p>
        </Panel>
      </div>
    </div>
  );
};

export default AdminReports;
