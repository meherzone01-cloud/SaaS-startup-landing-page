import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import Button from "./Button.jsx";

const CopyField = ({ value, label, id }) => {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  const handleCopy = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(value);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = value;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <input
        id={id}
        type="text"
        readOnly
        value={value}
        aria-label={label}
        onFocus={(event) => event.currentTarget.select()}
        className="h-12 w-full flex-1 rounded-xl border border-base-200 bg-base-50 px-4 text-sm text-base-700 focus:outline-none focus:ring-2 focus:ring-brand-400/70"
      />
      <Button variant="secondary" onClick={handleCopy} className="h-12 shrink-0">
        {copied ? (
          <Check className="h-4 w-4 text-accent-600" />
        ) : (
          <Copy className="h-4 w-4" />
        )}
        <span aria-live="polite">{copied ? "Copied" : "Copy link"}</span>
      </Button>
    </div>
  );
};

export default CopyField;
