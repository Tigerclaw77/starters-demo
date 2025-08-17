export function Header({ title = "Starter", right }) {
  return (
    <header className="sticky top-0 z-20 w-full border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="text-lg font-semibold">{title}</div>
        <div className="flex items-center gap-2">{right}</div>
      </div>
    </header>
  );
}
