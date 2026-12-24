export function Notice({ children }: { children: React.ReactNode }) {
  return <p className="rounded-sm border border-line-strong bg-surface px-4 py-3">{children}</p>;
}

export function Skeleton({ label, rows }: { label: string; rows: number }) {
  return (
    <div role="status">
      <p className="mb-3 text-muted">{label}</p>
      <div aria-hidden className="space-y-2 motion-safe:animate-pulse">
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className="h-12 rounded-sm bg-line" />
        ))}
      </div>
    </div>
  );
}
