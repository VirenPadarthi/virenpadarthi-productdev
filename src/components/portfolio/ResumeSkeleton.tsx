/** Lightweight placeholder that mirrors the resume assembly layout. */
export function ResumeSkeleton() {
  return (
    <section
      aria-hidden
      className="relative border-t border-border px-6 py-24 md:py-36"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-3">
          <span className="h-px w-10 rule-lux" />
          <div className="h-3 w-40 rounded-full shimmer" />
        </div>
        <div className="mt-6 h-10 w-3/4 max-w-2xl rounded-2xl shimmer sm:h-14" />
        <div className="mt-4 h-4 w-1/2 max-w-md rounded-full shimmer" />

        <div className="mt-16 rounded-[2rem] border border-border bg-secondary/40 p-6 sm:p-10">
          <div className="grid gap-5 sm:grid-cols-2">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-2xl border border-border bg-card/70 p-5"
                style={{ animationDelay: `${i * 140}ms` }}
              >
                <div className="h-2.5 w-20 rounded-full shimmer" />
                <div className="mt-4 space-y-2.5">
                  <div className="h-3 w-full rounded-full shimmer" />
                  <div className="h-3 w-5/6 rounded-full shimmer" />
                  <div className="h-3 w-2/3 rounded-full shimmer" />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 h-[3px] w-1/3 rounded-full shimmer" />
          <div className="mt-8 overflow-hidden rounded-3xl border border-border">
            <div className="flex items-center justify-between gap-4 border-b border-border px-6 py-5">
              <div className="space-y-2">
                <div className="h-3 w-52 rounded-full shimmer" />
                <div className="h-2.5 w-24 rounded-full shimmer" />
              </div>
              <div className="h-11 w-44 rounded-full shimmer" />
            </div>
            <div className="h-[34rem] w-full shimmer" />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Page-shaped skeleton used while the PDF itself streams in. */
export function PdfSkeleton() {
  return (
    <div className="flex h-full w-full items-start justify-center bg-secondary/60 p-8">
      <div className="w-full max-w-[46rem] rounded-xl border border-border bg-card p-10 shadow-sm">
        <div className="h-6 w-56 rounded-md shimmer" />
        <div className="mt-3 h-3 w-72 rounded-full shimmer" />
        <div className="mt-8 space-y-8">
          {[0, 1, 2].map((block) => (
            <div key={block} className="space-y-3">
              <div className="h-3 w-28 rounded-full shimmer" />
              <div className="h-2.5 w-full rounded-full shimmer" />
              <div className="h-2.5 w-11/12 rounded-full shimmer" />
              <div className="h-2.5 w-4/5 rounded-full shimmer" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ResumeSkeleton;
