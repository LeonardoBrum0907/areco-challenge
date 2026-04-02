export function ProductsLoadingSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border border-[#c3c6d7]/5 bg-white shadow-[0_1px_3.5px_rgba(0,0,0,0.05)]">
      <div className="flex flex-col gap-3 px-6 py-12">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4">
            <div className="h-12 w-12 shrink-0 animate-pulse rounded-lg bg-[#f2f4f6]" />
            <div className="flex-1 space-y-2">
              <div className="h-3.5 w-2/5 animate-pulse rounded bg-[#f2f4f6]" />
              <div className="h-3 w-1/4 animate-pulse rounded bg-[#f2f4f6]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
