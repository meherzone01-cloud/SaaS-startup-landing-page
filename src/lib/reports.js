import { monthLabel } from "./format.js";

const eligible = (orders) => orders.filter((order) => order.status !== "Cancelled");

export const getMonthlySales = (orders, count = 6, referenceDate = new Date()) => {
  const buckets = [];
  for (let offset = count - 1; offset >= 0; offset -= 1) {
    const date = new Date(referenceDate.getFullYear(), referenceDate.getMonth() - offset, 1);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    buckets.push({ key, label: monthLabel(key), revenue: 0, pv: 0, orders: 0 });
  }
  const byKey = new Map(buckets.map((bucket) => [bucket.key, bucket]));
  eligible(orders).forEach((order) => {
    const bucket = byKey.get(order.date.slice(0, 7));
    if (bucket) {
      bucket.revenue += order.total;
      bucket.pv += order.pv;
      bucket.orders += 1;
    }
  });
  return buckets;
};

export const getSalesByCategory = (orders) => {
  const totals = new Map();
  eligible(orders).forEach((order) => {
    order.items.forEach((item) => {
      const category = item.category || "Other";
      const current = totals.get(category) || { label: category, revenue: 0, units: 0, pv: 0 };
      current.revenue += item.price * item.qty;
      current.pv += item.pv * item.qty;
      current.units += item.qty;
      totals.set(category, current);
    });
  });
  return [...totals.values()].sort((a, b) => b.revenue - a.revenue);
};

export const getTopProducts = (orders, limit = 5) => {
  const totals = new Map();
  eligible(orders).forEach((order) => {
    order.items.forEach((item) => {
      const current = totals.get(item.productId) || {
        productId: item.productId,
        name: item.name,
        image: item.image,
        units: 0,
        revenue: 0,
        pv: 0
      };
      current.units += item.qty;
      current.revenue += item.price * item.qty;
      current.pv += item.pv * item.qty;
      totals.set(item.productId, current);
    });
  });
  return [...totals.values()].sort((a, b) => b.revenue - a.revenue).slice(0, limit);
};

export const getOrderTotals = (orders) => {
  const totals = { revenue: 0, pv: 0, units: 0, aov: 0, orderCount: 0 };
  eligible(orders).forEach((order) => {
    totals.revenue += order.total;
    totals.pv += order.pv;
    order.items.forEach((item) => {
      totals.units += item.qty;
    });
    totals.orderCount += 1;
  });
  totals.aov = totals.orderCount ? totals.revenue / totals.orderCount : 0;
  return totals;
};

export const getCommissionByLevel = (ledger) => {
  const totals = new Map();
  ledger.forEach((entry) => {
    if (entry.status === "Void") {
      return;
    }
    const current = totals.get(entry.level) || { label: entry.level, amount: 0, volume: 0, count: 0 };
    current.amount += entry.amount;
    current.volume += entry.volume;
    current.count += 1;
    totals.set(entry.level, current);
  });
  const order = ["Personal", "Level 1", "Level 2", "Level 3", "Level 4", "Level 5"];
  return [...totals.values()].sort((a, b) => order.indexOf(a.label) - order.indexOf(b.label));
};
