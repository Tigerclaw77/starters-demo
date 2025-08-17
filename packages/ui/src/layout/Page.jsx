export function Page({ className = "", children }) {
  return <main className={`min-h-screen bg-gray-50 ${className}`}>{children}</main>;
}
