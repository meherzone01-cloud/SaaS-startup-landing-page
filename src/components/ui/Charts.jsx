const ColumnChart = ({
  data,
  formatValue = (value) => value,
  height = 220,
  barClass = "bg-brand-500",
  ariaLabel = "Bar chart"
}) => {
  const max = Math.max(...data.map((item) => item.value), 1);

  return (
    <div role="img" aria-label={ariaLabel}>
      <div className="flex items-stretch gap-3" style={{ height }}>
        {data.map((item) => {
          const percent = Math.max(Math.round((item.value / max) * 100), 2);
          return (
            <div key={item.label} className="flex min-w-0 flex-1 flex-col">
              <span className="pb-2 text-center text-xs font-semibold text-base-600">
                {formatValue(item.value)}
              </span>
              <div className="flex flex-1 items-end">
                <div
                  className={`w-full rounded-t-lg transition-all duration-500 ${barClass} ${
                    item.muted ? "opacity-40" : ""
                  }`}
                  style={{ height: `${percent}%` }}
                  title={`${item.label}: ${formatValue(item.value)}`}
                />
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex gap-3 border-t border-base-100 pt-2">
        {data.map((item) => (
          <span
            key={item.label}
            className="min-w-0 flex-1 truncate text-center text-xs text-base-500"
          >
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
};

const RankedBars = ({
  data,
  formatValue = (value) => value,
  formatMeta,
  barClass = "bg-brand-500",
  emptyLabel = "No data yet."
}) => {
  if (!data.length) {
    return (
      <p className="rounded-2xl border border-dashed border-base-300 bg-base-50 p-6 text-center text-sm text-base-500">
        {emptyLabel}
      </p>
    );
  }
  const max = Math.max(...data.map((item) => item.value), 1);
  const rows = [...data].sort((a, b) => b.value - a.value);

  return (
    <div className="space-y-4">
      {rows.map((item) => (
        <div key={item.label}>
          <div className="flex items-end justify-between gap-3 text-sm">
            <span className="font-medium text-base-900">{item.label}</span>
            <span className="text-right text-base-600">
              {formatValue(item.value)}
              {formatMeta ? (
                <span className="ml-2 text-xs text-base-400">{formatMeta(item)}</span>
              ) : null}
            </span>
          </div>
          <div className="mt-2 h-2 w-full rounded-full bg-base-100">
            <div
              className={`h-2 rounded-full ${barClass}`}
              style={{ width: `${Math.max(Math.round((item.value / max) * 100), 2)}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export { ColumnChart, RankedBars };
