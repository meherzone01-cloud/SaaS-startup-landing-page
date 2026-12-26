export const inputClass =
  "w-full rounded-xl border border-base-200 bg-white px-3 py-2.5 text-sm text-base-900 outline-none transition placeholder:text-base-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-400/30 disabled:cursor-not-allowed disabled:bg-base-50 disabled:text-base-500";

export const checkClass = "h-4 w-4 rounded border-base-300 accent-brand-600";

export const Field = ({ label, htmlFor, hint, error, children, className = "" }) => (
  <div className={className}>
    {label ? (
      <label htmlFor={htmlFor} className="block text-sm font-medium text-base-700">
        {label}
      </label>
    ) : null}
    <div className={label ? "mt-2" : ""}>{children}</div>
    {hint ? <p className="mt-1 text-xs text-base-500">{hint}</p> : null}
    {error ? (
      <p role="alert" className="mt-1 text-xs font-medium text-highlight-700">
        {error}
      </p>
    ) : null}
  </div>
);

export const Input = ({ label, id, hint, error, className = "", ...props }) => (
  <Field label={label} htmlFor={id} hint={hint} error={error}>
    <input id={id} className={`${inputClass} ${className}`} {...props} />
  </Field>
);

export const Select = ({ label, id, hint, error, children, className = "", ...props }) => (
  <Field label={label} htmlFor={id} hint={hint} error={error}>
    <select id={id} className={`${inputClass} ${className}`} {...props}>
      {children}
    </select>
  </Field>
);

export const Textarea = ({ label, id, hint, error, className = "", rows = 4, ...props }) => (
  <Field label={label} htmlFor={id} hint={hint} error={error}>
    <textarea id={id} rows={rows} className={`${inputClass} ${className}`} {...props} />
  </Field>
);

export const Alert = ({ tone = "error", children }) => {
  const tones = {
    error: "border-highlight-200 bg-highlight-50 text-highlight-800",
    success: "border-accent-200 bg-accent-50 text-accent-700",
    info: "border-brand-200 bg-brand-50 text-brand-700"
  };
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={`rounded-2xl border px-4 py-3 text-sm ${tones[tone] || tones.info}`}
    >
      {children}
    </div>
  );
};
