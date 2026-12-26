export const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);

export const formatNumber = (value) => new Intl.NumberFormat("en-US").format(value);

export const formatDate = (isoDate) =>
  new Date(`${isoDate}T12:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });

export const todayISO = () => new Date().toISOString().slice(0, 10);

export const monthYearLabel = (isoDate) =>
  new Date(`${isoDate}T12:00:00`).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric"
  });

export const monthLabel = (monthKey) =>
  new Date(`${monthKey}-01T12:00:00`).toLocaleDateString("en-US", { month: "short" });

export const getInitials = (name = "") =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export const slugify = (value = "") =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
