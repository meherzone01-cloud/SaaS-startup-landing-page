import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import Notice from "../components/ui/Notice.jsx";
import Panel from "../components/ui/Panel.jsx";
import PillGroup from "../components/ui/PillGroup.jsx";
import StatCard from "../components/ui/StatCard.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import { formatCurrency, formatDate, formatNumber } from "../lib/format.js";
import { RouteLink } from "../router/Router.jsx";
import { useDemoStore } from "../state/DemoStore.jsx";

const statusFilters = ["All", "Processing", "Shipped", "Delivered", "Cancelled"];
const PAGE_SIZE = 10;

const DistributorSales = () => {
  const { orders, commissionLedger, activePartner } = useDemoStore();
  const [statusFilter, setStatusFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const attributed = useMemo(
    () =>
      orders
        .filter((order) => order.distributorId === activePartner.id)
        .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id)),
    [orders, activePartner.id]
  );

  const commissionByOrder = useMemo(() => {
    const map = new Map();
    commissionLedger.forEach((entry) => {
      if (entry.status === "Void") {
        return;
      }
      map.set(entry.orderId, (map.get(entry.orderId) || 0) + entry.amount);
    });
    return map;
  }, [commissionLedger]);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return attributed.filter((order) => {
      const matchesStatus = statusFilter === "All" || order.status === statusFilter;
      const matchesQuery =
        !normalized ||
        order.id.toLowerCase().includes(normalized) ||
        order.customerName.toLowerCase().includes(normalized) ||
        order.items.some((item) => item.name.toLowerCase().includes(normalized));
      return matchesStatus && matchesQuery;
    });
  }, [attributed, statusFilter, query]);

  const eligibleOrders = attributed.filter((order) => order.status !== "Cancelled");
  const totalSales = eligibleOrders.reduce((sum, order) => sum + order.total, 0);
  const totalPV = eligibleOrders.reduce((sum, order) => sum + order.pv, 0);
  const totalUnits = eligibleOrders.reduce(
    (sum, order) => sum + order.items.reduce((inner, item) => inner + item.qty, 0),
    0
  );
  const totalCommissions = attributed.reduce(
    (sum, order) => sum + (commissionByOrder.get(order.id) || 0),
    0
  );
  const visible = filtered.slice(0, visibleCount);

  return (
    <div className="space-y-8">
      <Notice title="Demo sales history">
        Orders and commissions shown here are mock data attributed to {activePartner.name} (
        {activePartner.id}). New demo orders placed with referral code {activePartner.referralCode} appear here immediately.
      </Notice>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Attributed sales value"
          value={formatCurrency(totalSales)}
          change={`${eligibleOrders.length} orders`}
        />
        <StatCard
          label="Eligible product volume"
          value={`${formatNumber(totalPV)} PV`}
          change="Products only"
        />
        <StatCard label="Units sold" value={formatNumber(totalUnits)} change="All time (demo)" />
        <StatCard
          label="Sample commissions"
          value={formatCurrency(Number(totalCommissions.toFixed(2)))}
          change={`${attributed.length} orders in ledger`}
        />
      </div>

      <Panel
        title="Product sales history"
        description={`${filtered.length} of ${attributed.length} attributed orders`}
        action={
          <Button as={RouteLink} to="/distributor/commissions" variant="secondary" size="sm">
            Commission ledger
          </Button>
        }
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <PillGroup
              options={statusFilters}
              value={statusFilter}
              onChange={(next) => {
                setStatusFilter(next);
                setVisibleCount(PAGE_SIZE);
              }}
              label="Filter sales by order status"
            />
            <div className="flex items-center gap-2 rounded-xl border border-base-200 bg-white px-3 py-2 lg:w-72">
              <Search className="h-4 w-4 shrink-0 text-base-400" />
              <input
                type="search"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="Search order, customer, product…"
                aria-label="Search sales"
                className="w-full border-0 bg-transparent text-sm text-base-900 outline-none placeholder:text-base-400"
              />
            </div>
          </div>

          <div className="relative overflow-x-auto rounded-2xl border border-base-200">
            <table className="w-full min-w-[980px] text-left text-sm">
              <thead className="bg-base-50">
                <tr className="text-xs uppercase tracking-[0.15em] text-base-500">
                  <th scope="col" className="px-4 py-3 font-semibold">Order</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Date</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Customer</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Products</th>
                  <th scope="col" className="px-4 py-3 text-center font-semibold">Units</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">PV</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Order value</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Commission</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((order) => {
                  const units = order.items.reduce((sum, item) => sum + item.qty, 0);
                  const commission = commissionByOrder.get(order.id) || 0;
                  return (
                    <tr key={order.id} className="border-t border-base-100 align-top">
                      <td className="whitespace-nowrap px-4 py-3 font-medium text-base-900">
                        {order.id}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-base-600">
                        {formatDate(order.date)}
                      </td>
                      <td className="px-4 py-3 text-base-900">{order.customerName}</td>
                      <td className="max-w-[240px] px-4 py-3 text-xs leading-relaxed text-base-600">
                        {order.items
                          .map((item) => `${item.name} ×${item.qty}`)
                          .join(", ")}
                      </td>
                      <td className="px-4 py-3 text-center text-base-900">{units}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-right text-base-900">
                        {formatNumber(order.pv)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-right font-semibold text-base-900">
                        {formatCurrency(order.total)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-right text-base-900">
                        {commission ? formatCurrency(Number(commission.toFixed(2))) : "—"}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge>{order.status}</StatusBadge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {!filtered.length ? (
            <p className="rounded-2xl border border-dashed border-base-300 bg-base-50 p-8 text-center text-sm text-base-500">
              No orders match this filter. Try another status or clear the search.
            </p>
          ) : null}

          {filtered.length > visible.length ? (
            <div className="flex justify-center">
              <Button
                variant="secondary"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              >
                Show more orders ({filtered.length - visible.length} remaining)
              </Button>
            </div>
          ) : null}

          <p className="text-xs leading-relaxed text-base-500">
            Sales history includes sample orders attributed to your partner ID across your
            personal customers and team. Commission amounts are the illustration entries in your
            ledger for each order. No commission is paid on registration or recruitment.
          </p>
        </div>
      </Panel>
    </div>
  );
};

export default DistributorSales;
