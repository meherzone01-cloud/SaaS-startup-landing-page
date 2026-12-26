import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import Notice from "../components/ui/Notice.jsx";
import Panel from "../components/ui/Panel.jsx";
import PillGroup from "../components/ui/PillGroup.jsx";
import StatCard from "../components/ui/StatCard.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import { formatCurrency, formatDate, formatNumber } from "../lib/format.js";
import { useDemoStore } from "../state/DemoStore.jsx";

const statusFilters = ["All", "Active", "Inactive"];

const AdminCustomers = () => {
  const { customers, orders, updateCustomerStatus } = useDemoStore();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const orderStats = useMemo(() => {
    const map = new Map();
    orders.forEach((order) => {
      if (!order.customerId || order.status === "Cancelled") {
        return;
      }
      const current = map.get(order.customerId) || { count: 0, spend: 0, pv: 0 };
      current.count += 1;
      current.spend += order.total;
      current.pv += order.pv;
      map.set(order.customerId, current);
    });
    return map;
  }, [orders]);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return customers.filter((customer) => {
      const matchesStatus = statusFilter === "All" || customer.status === statusFilter;
      const matchesQuery =
        !normalized ||
        customer.name.toLowerCase().includes(normalized) ||
        customer.email.toLowerCase().includes(normalized) ||
        customer.id.toLowerCase().includes(normalized);
      return matchesStatus && matchesQuery;
    });
  }, [customers, query, statusFilter]);

  const activeCount = customers.filter((customer) => customer.status === "Active").length;
  const totalSpend = [...orderStats.values()].reduce((sum, stat) => sum + stat.spend, 0);
  const totalOrders = [...orderStats.values()].reduce((sum, stat) => sum + stat.count, 0);

  return (
    <div className="space-y-8">
      <Notice title="Customer management (demo)">
        Customer records are mock data in this browser tab. New customer registrations appear at
        the top of this list immediately. Deactivating a customer keeps their history but marks
        the account inactive; it does not sign them out of an existing demo session.
      </Notice>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total customers" value={String(customers.length)} change="Registered accounts" />
        <StatCard label="Active customers" value={String(activeCount)} change={`${customers.length - activeCount} inactive`} />
        <StatCard label="Attributed orders" value={String(totalOrders)} change="Demo orders" />
        <StatCard label="Lifetime value" value={formatCurrency(totalSpend)} change="Not charged" />
      </div>

      <Panel
        title="Customers"
        description={`${filtered.length} of ${customers.length} customer accounts shown`}
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <PillGroup
              options={statusFilters}
              value={statusFilter}
              onChange={setStatusFilter}
              label="Filter customers by status"
            />
            <div className="flex items-center gap-2 rounded-xl border border-base-200 bg-white px-3 py-2 lg:w-80">
              <Search className="h-4 w-4 shrink-0 text-base-400" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search name, email, or ID…"
                aria-label="Search customers"
                className="w-full border-0 bg-transparent text-sm text-base-900 outline-none placeholder:text-base-400"
              />
            </div>
          </div>

          <div className="relative overflow-x-auto rounded-2xl border border-base-200">
            <table className="w-full min-w-[1080px] text-left text-sm">
              <thead className="bg-base-50">
                <tr className="text-xs uppercase tracking-[0.15em] text-base-500">
                  <th scope="col" className="px-4 py-3 font-semibold">Customer</th>
                  <th scope="col" className="px-4 py-3 font-semibold">ID</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Tier</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Points</th>
                  <th scope="col" className="px-4 py-3 text-center font-semibold">Orders</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Lifetime spend</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Joined</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Status</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((customer) => {
                  const stats = orderStats.get(customer.id) || { count: 0, spend: 0 };
                  const isActive = customer.status === "Active";
                  return (
                    <tr key={customer.id} className="border-t border-base-100 align-top">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-500/20 text-xs font-semibold text-brand-700">
                            {customer.initials}
                          </span>
                          <div className="min-w-0">
                            <p className="font-semibold text-base-900">{customer.name}</p>
                            <p className="text-xs text-base-500">{customer.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-base-600">{customer.id}</td>
                      <td className="px-4 py-3 text-base-600">{customer.loyaltyTier}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-right text-base-900">
                        {formatNumber(customer.points)}
                      </td>
                      <td className="px-4 py-3 text-center text-base-900">{stats.count}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-right font-semibold text-base-900">
                        {formatCurrency(stats.spend)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-base-600">
                        {formatDate(customer.joined)}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge>{customer.status}</StatusBadge>
                      </td>
                      <td className="px-4 py-3">
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() =>
                            updateCustomerStatus(customer.id, isActive ? "Inactive" : "Active")
                          }
                          aria-label={`${isActive ? "Deactivate" : "Activate"} customer ${customer.name}`}
                        >
                          {isActive ? "Deactivate" : "Activate"}
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {!filtered.length ? (
            <p className="rounded-2xl border border-dashed border-base-300 bg-base-50 p-8 text-center text-sm text-base-500">
              No customers match your search or status filter.
            </p>
          ) : null}

          <p className="text-xs leading-relaxed text-base-500">
            Customer accounts are separate from distributor accounts. Distributor orders placed in
            the demo storefront appear in the orders list but not in this customer directory.
          </p>
        </div>
      </Panel>
    </div>
  );
};

export default AdminCustomers;
