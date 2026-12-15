export function PdfSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading resume preview"
      className="flex h-full w-full items-start justify-center bg-secondary/60 p-6 sm:p-8"
    >
      <div className="w-full max-w-[46rem] animate-pulse rounded-xl border border-border bg-card p-6 shadow-sm sm:p-10">
        <div className="h-6 w-56 max-w-full rounded-md bg-muted" />
        <div className="mt-3 h-3 w-72 max-w-full rounded-full bg-muted" />
        <div className="mt-8 space-y-8">
          {[0, 1, 2].map((block) => (
            <div key={block} className="space-y-3">
              <div className="h-3 w-28 rounded-full bg-muted" />
              <div className="h-2.5 w-full rounded-full bg-muted" />
              <div className="h-2.5 w-11/12 rounded-full bg-muted" />
              <div className="h-2.5 w-4/5 rounded-full bg-muted" />
            </div>
          ))}
        </div>
        <span className="sr-only">Loading resume preview</span>
      </div>
    </div>
  );
}
