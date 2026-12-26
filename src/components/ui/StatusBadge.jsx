const tones = {
  success: "bg-accent-50 text-accent-700",
  info: "bg-brand-50 text-brand-700",
  warning: "bg-highlight-50 text-highlight-700",
  muted: "bg-base-100 text-base-600",
  dark: "bg-base-900 text-white"
};

const statusTones = {
  Paid: "success",
  "Paid (demo)": "success",
  Delivered: "success",
  Approved: "success",
  Complete: "success",
  Active: "success",
  Shipped: "info",
  "In review": "warning",
  Pending: "warning",
  "Pending review": "warning",
  "Pending clearance": "warning",
  Processing: "warning",
  Rejected: "dark",
  Inactive: "muted"
};

const StatusBadge = ({ children, tone }) => (
  <span
    className={`inline-flex items-center whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
      tones[tone || statusTones[children] || "muted"]
    }`}
  >
    {children}
  </span>
);

export default StatusBadge;
