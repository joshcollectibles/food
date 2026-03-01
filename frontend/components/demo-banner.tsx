export function DemoBanner({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <div className="rounded-md border border-amber-300 bg-amber-100 px-4 py-2 text-sm text-amber-900">
      Using demo data — add API keys in .env to enable live data.
    </div>
  );
}
