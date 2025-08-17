import React from "react";
type Props = React.InputHTMLAttributes<HTMLInputElement> & { label?: string; error?: string; hint?: string };
export const TextField: React.FC<Props> = ({ label, error, hint, className="", ...props }) => (
  <label className="block space-y-1">
    {label && <span className="text-sm text-gray-700">{label}</span>}
    <input
      className={`w-full rounded-xl border px-3 py-2 text-sm outline-none
                  border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 ${className}`}
      {...props}
    />
    {hint && !error && <span className="text-xs text-gray-500">{hint}</span>}
    {error && <span className="text-xs text-red-600">{error}</span>}
  </label>
);
