import { Calendar, Filter, RotateCcw, Search, X } from 'lucide-react';
import { APPLICATION_STATUSES } from '../../constants/applicationStatus';

export default function FilterBar({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusChange,
  startDate,
  onStartDateChange,
  endDate,
  onEndDateChange,
  totalVisible,
  onResetFilters,
}) {
  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    statusFilter !== 'All' ||
    startDate !== '' ||
    endDate !== '';

  const controlClass =
    'rounded-md border border-[#E8EAF0] bg-[#F7F8FA] text-xs text-[#171923] transition-colors focus:border-[#6658E8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6658E8]/15 dark:border-[#262A36] dark:bg-[#0F1117] dark:text-[#F3F4F6] dark:focus:border-[#7B6EF6] dark:focus:bg-[#161922]';

  return (
    <div className="rounded-lg border border-[#E8EAF0] bg-white p-4 dark:border-[#262A36] dark:bg-[#161922]">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center">
          {/* Search Input */}
          <div className="relative sm:col-span-2 lg:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#737987] dark:text-[#9CA3AF]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search company or role..."
              aria-label="Search applications by company or job role"
              className={`w-full py-2 pr-8 pl-8 placeholder-[#737987] dark:placeholder-[#9CA3AF] ${controlClass}`}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-0.5 text-[#737987] hover:bg-slate-200 hover:text-[#171923] dark:text-[#9CA3AF] dark:hover:bg-[#262A36] dark:hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Status Filter */}
          <div className="relative lg:w-44">
            <Filter className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#737987] dark:text-[#9CA3AF]" />
            <select
              value={statusFilter}
              onChange={(e) => onStatusChange(e.target.value)}
              aria-label="Filter applications by status"
              className={`w-full appearance-none py-2 pr-7 pl-8 font-medium ${controlClass}`}
            >
              <option value="All">All Statuses</option>
              {APPLICATION_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          {/* Date Range Filters */}
          <div className="flex items-center gap-2 sm:col-span-2 lg:col-span-1">
            <div className="relative flex-1 lg:w-36">
              <Calendar className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#737987] dark:text-[#9CA3AF]" />
              <input
                type="date"
                value={startDate}
                onChange={(e) => onStartDateChange(e.target.value)}
                aria-label="Filter from applied date"
                title="Applied from"
                className={`w-full py-2 pr-2 pl-8 ${controlClass}`}
              />
            </div>
            <span className="text-xs text-[#737987] dark:text-[#9CA3AF]">to</span>
            <div className="relative flex-1 lg:w-36">
              <Calendar className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#737987] dark:text-[#9CA3AF]" />
              <input
                type="date"
                value={endDate}
                onChange={(e) => onEndDateChange(e.target.value)}
                aria-label="Filter until applied date"
                title="Applied until"
                className={`w-full py-2 pr-2 pl-8 ${controlClass}`}
              />
            </div>
          </div>
        </div>

        {/* Result Count & Clear Filters */}
        <div className="flex items-center justify-between gap-3 lg:justify-end">
          <span className="tabular-nums text-xs text-[#737987] dark:text-[#9CA3AF]">
            <strong className="font-semibold text-[#171923] dark:text-[#F3F4F6]">
              {totalVisible}
            </strong>{' '}
            {totalVisible === 1 ? 'result' : 'results'}
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#E8EAF0] bg-white px-2.5 py-1.5 text-xs font-medium text-[#171923] transition-colors hover:bg-[#F7F8FA] dark:border-[#262A36] dark:bg-[#1C202B] dark:text-[#F3F4F6] dark:hover:bg-[#262A36]"
            >
              <RotateCcw className="h-3 w-3" />
              Clear filters
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
