import React from "react";
export const Card: React.FC<React.PropsWithChildren<{ className?: string }>> = ({ className="", children }) => (
  <div className={`rounded-2xl border border-gray-200 bg-white p-4 shadow-sm ${className}`}>{children}</div>
);
