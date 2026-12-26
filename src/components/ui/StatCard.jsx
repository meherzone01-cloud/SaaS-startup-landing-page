const StatCard = ({ label, value, change, changeClassName = "text-accent-600" }) => (
  <div className="rounded-2xl border border-base-200 bg-white p-5 shadow-soft">
    <p className="text-sm text-base-500">{label}</p>
    <div className="mt-3 flex items-baseline justify-between gap-3">
      <span className="text-3xl font-semibold text-base-900">{value}</span>
      {change ? <span className={`text-sm font-semibold ${changeClassName}`}>{change}</span> : null}
    </div>
  </div>
);

export default StatCard;
