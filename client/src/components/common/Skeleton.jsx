export function SkeletonBlock({ className = '' }) {
  return (
    <div
      className={`animate-pulse rounded-md bg-slate-200/80 dark:bg-[#262A36] ${className}`}
    />
  );
}

export function TableSkeleton({ rows = 5 }) {
  return (
    <div className="overflow-hidden rounded-lg border border-[#E8EAF0] bg-white dark:border-[#262A36] dark:bg-[#161922]">
      <div className="border-b border-[#E8EAF0] bg-[#FBFBFC] px-5 py-3 dark:border-[#262A36] dark:bg-[#1C202B]">
        <SkeletonBlock className="h-3.5 w-64" />
      </div>
      <div className="divide-y divide-[#E8EAF0] dark:divide-[#262A36]">
        {Array.from({ length: rows }).map((_, idx) => (
          <div key={idx} className="flex items-center justify-between gap-4 px-5 py-4">
            <div className="flex items-center gap-3">
              <SkeletonBlock className="h-8 w-8 rounded-md" />
              <div className="space-y-1.5">
                <SkeletonBlock className="h-3.5 w-32" />
                <SkeletonBlock className="h-3 w-44" />
              </div>
            </div>
            <SkeletonBlock className="hidden h-6 w-20 rounded-full sm:block" />
            <SkeletonBlock className="hidden h-3.5 w-16 md:block" />
            <SkeletonBlock className="hidden h-3.5 w-24 lg:block" />
            <SkeletonBlock className="h-7 w-16" />
          </div>
        ))}
      </div>
    </div>
  );
}
