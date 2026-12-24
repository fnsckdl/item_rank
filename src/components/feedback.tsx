export function Notice({ children }: { children: React.ReactNode }) {
  return <p className="rounded-lg border border-line bg-surface px-4 py-3">{children}</p>;
}

export function Skeleton({ label, rows }: { label: string; rows: number }) {
  return (
    <div role="status">
      <p className="mb-3 text-muted">{label}</p>
      <div aria-hidden className="space-y-2 motion-safe:animate-pulse">
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className="h-12 rounded-lg bg-line" />
        ))}
      </div>
    </div>
  );
}
