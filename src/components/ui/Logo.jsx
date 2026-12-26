const Logo = ({ variant = "light", subtitle = "Wellness Collective" }) => {
  const dark = variant === "dark";

  return (
    <span className="flex items-center gap-3">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-soft">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="3.4" fill="currentColor" stroke="none" />
          <path d="M12 2.5v2.1M12 19.4v2.1M2.5 12h2.1M19.4 12h2.1M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M18.7 5.3l-1.5 1.5M6.8 17.2l-1.5 1.5" />
        </svg>
      </span>
      <span className="leading-tight">
        <span
          className={`block font-display text-lg font-semibold ${
            dark ? "text-white" : "text-base-900"
          }`}
        >
          Solenne
        </span>
        {subtitle ? (
          <span className={`block text-xs ${dark ? "text-base-300" : "text-base-500"}`}>
            {subtitle}
          </span>
        ) : null}
      </span>
    </span>
  );
};

export default Logo;
