const Panel = ({ id, title, description, action, className = "", children }) => (
  <section id={id} className={`min-w-0 rounded-2xl border border-base-200 bg-white p-6 shadow-soft ${className}`}>
    {title || action ? (
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          {title ? <h2 className="text-lg font-semibold text-base-900">{title}</h2> : null}
          {description ? <p className="text-sm text-base-500">{description}</p> : null}
        </div>
        {action}
      </div>
    ) : null}
    <div className={title || action ? "mt-5" : ""}>{children}</div>
  </section>
);

export default Panel;
