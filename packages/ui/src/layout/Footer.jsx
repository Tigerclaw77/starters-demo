export function Footer({ children }) {
  return (
    <footer className="mt-12 border-t bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-gray-500">
        {children ?? <>© {new Date().getFullYear()} Your Starters</>}
      </div>
    </footer>
  );
}
