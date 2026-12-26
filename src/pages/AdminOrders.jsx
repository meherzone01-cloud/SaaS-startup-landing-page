import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import Notice from "../components/ui/Notice.jsx";
import Panel from "../components/ui/Panel.jsx";
import PillGroup from "../components/ui/PillGroup.jsx";
import StatCard from "../components/ui/StatCard.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import { formatCurrency, formatDate, formatNumber } from "../lib/format.js";
import { getOrderTotals } from "../lib/reports.js";
import { useDemoStore } from "../state/DemoStore.jsx";

const statusFilters = ["All", "Processing", "Shipped", "Delivered", "Cancelled"];
const statuses = ["Processing", "Shipped", "Delivered", "Cancelled"];
const PAGE_SIZE = 12;

const AdminOrders = () => {
  const { orders, updateOrderStatus } = useDemoStore();
  const [statusFilter, setStatusFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [feedback, setFeedback] = useState("");

  const sorted = useMemo(
    () =>
      [...orders].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id)),
    [orders]
  );

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return sorted.filter((order) => {
      const matchesStatus = statusFilter === "All" || order.status === statusFilter;
      const matchesQuery =
        !normalized ||
        order.id.toLowerCase().includes(normalized) ||
        order.customerName.toLowerCase().includes(normalized) ||
        (order.distributorName || "").toLowerCase().includes(normalized) ||
        order.items.some((item) => item.name.toLowerCase().includes(normalized));
      return matchesStatus && matchesQuery;
    });
  }, [sorted, statusFilter, query]);

  const totals = getOrderTotals(orders);
  const processing = orders.filter((order) => order.status === "Processing").length;
  const shipped = orders.filter((order) => order.status === "Shipped").length;
  const delivered = orders.filter((order) => order.status === "Delivered").length;
  const cancelled = orders.filter((order) => order.status === "Cancelled").length;
  const visible = filtered.slice(0, visibleCount);

  const handleStatusChange = (order, status) => {
    updateOrderStatus(order.id, status);
    setFeedback(
      `Order ${order.id} is now ${status}.${
        status === "Cancelled"
          ? " Linked commission lines were marked Void."
          : status === "Delivered"
            ? " Pending clearance commissions for this order were approved."
            : ""
      }`
    );
  };

  return (
    <div className="space-y-8">
      <Notice title="Order management (demo)">
        Orders are mock data. Changing a status updates the customer&apos;s order history and the
        distributor sales history immediately. No emails, shipping labels, or payments are
        generated. Cancelling an order voids its linked commission entries.
      </Notice>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total orders" value={String(orders.length)} change={`${cancelled} cancelled`} />
        <StatCard
          label="Order value (excl. cancelled)"
          value={formatCurrency(totals.revenue)}
          change={`Avg ${formatCurrency(totals.aov)}`}
        />
        <StatCard
          label="In progress"
          value={String(processing + shipped)}
          change={`${processing} processing · ${shipped} shipped`}
          changeClassName="text-highlight-600"
        />
        <StatCard label="Delivered" value={String(delivered)} change={`${formatNumber(totals.pv)} PV total`} />
      </div>

      <Panel
        title="Order management"
        description={`${filtered.length} of ${orders.length} orders shown`}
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
              label="Filter orders by status"
            />
            <div className="flex items-center gap-2 rounded-xl border border-base-200 bg-white px-3 py-2 lg:w-80">
              <Search className="h-4 w-4 shrink-0 text-base-400" />
              <input
                type="search"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                placeholder="Search order, customer, partner…"
                aria-label="Search orders"
                className="w-full border-0 bg-transparent text-sm text-base-900 outline-none placeholder:text-base-400"
              />
            </div>
          </div>

          {feedback ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-2xl border border-brand-200 bg-brand-50 px-4 py-3 text-sm text-brand-700"
            >
              {feedback}
            </div>
          ) : null}

          <div className="relative overflow-x-auto rounded-2xl border border-base-200">
            <table className="w-full min-w-[1160px] text-left text-sm">
              <thead className="bg-base-50">
                <tr className="text-xs uppercase tracking-[0.15em] text-base-500">
                  <th scope="col" className="px-4 py-3 font-semibold">Order</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Date</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Customer</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Partner</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Products</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">PV</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Total</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Status</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Update status</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((order) => (
                  <tr key={order.id} className="border-t border-base-100 align-top">
                    <td className="whitespace-nowrap px-4 py-3 font-medium text-base-900">
                      {order.id}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-base-600">
                      {formatDate(order.date)}
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-base-900">{order.customerName}</p>
                      <p className="text-xs text-base-500">
                        {order.customerId || "Guest / non-customer"}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-base-600">
                      {order.distributorName ? (
                        <>
                          <p>{order.distributorName}</p>
                          <p className="text-xs text-base-500">{order.distributorId}</p>
                        </>
                      ) : (
                        <span className="text-xs text-base-400">Storefront (unattributed)</span>
                      )}
                    </td>
                    <td className="max-w-[240px] px-4 py-3 text-xs leading-relaxed text-base-600">
                      {order.items.map((item) => `${item.name} ×${item.qty}`).join(", ")}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right text-base-900">
                      {formatNumber(order.pv)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right font-semibold text-base-900">
                      {formatCurrency(order.total)}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge>{order.status}</StatusBadge>
                    </td>
                    <td className="px-4 py-3">
                      <label className="sr-only" htmlFor={`status-${order.id}`}>
                        Update status for order {order.id}
                      </label>
                      <select
                        id={`status-${order.id}`}
                        value={order.status}
                        onChange={(event) => handleStatusChange(order, event.target.value)}
                        className="rounded-xl border border-base-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-base-800 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-400/30"
                      >
                        {statuses.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {!filtered.length ? (
            <p className="rounded-2xl border border-dashed border-base-300 bg-base-50 p-8 text-center text-sm text-base-500">
              No orders match your filter or search.
            </p>
          ) : null}

          {filtered.length > visible.length ? (
            <div className="flex justify-center">
              <Button variant="secondary" onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}>
                Show more orders ({filtered.length - visible.length} remaining)
              </Button>
            </div>
          ) : null}

          <p className="text-xs leading-relaxed text-base-500">
            Status flow: Processing → Shipped → Delivered. Marking an order Delivered also clears
            its pending commissions to Approved; cancelling voids linked commission entries. This
            mirrors the demo ledger and customer order status pages.
          </p>
        </div>
      </Panel>
    </div>
  );
};

export default AdminOrders;
