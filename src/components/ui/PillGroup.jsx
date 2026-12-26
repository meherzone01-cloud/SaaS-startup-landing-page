const PillGroup = ({ options, value, onChange, label, className = "" }) => (
  <div
    className={`flex flex-wrap items-center gap-2 ${className}`}
    role="group"
    aria-label={label}
  >
    {options.map((option) => {
      const active = option === value;
      return (
        <button
          key={option}
          type="button"
          aria-pressed={active}
          onClick={() => onChange(option)}
          className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
            active
              ? "border-brand-600 bg-brand-600 text-white"
              : "border-base-200 bg-white text-base-600 hover:border-brand-300 hover:text-brand-700"
          }`}
        >
          {option}
        </button>
      );
    })}
  </div>
);

export default PillGroup;
