import React from "react";
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" };
export const Button: React.FC<Props> = ({ variant="primary", className="", ...props }) => (
  <button
    className={`inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-medium transition
                ${variant==="primary" ? "bg-blue-600 text-white hover:opacity-90" : "border border-gray-300 bg-white hover:bg-gray-50"}
                ${className}`}
    {...props}
  />
);
