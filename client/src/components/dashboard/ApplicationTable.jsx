import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  BriefcaseBusiness,
  Calendar,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Pencil,
  Plus,
  Trash2,
  Wallet,
} from 'lucide-react';
import StatusBadge from './StatusBadge';
import CompanyAvatar from '../common/CompanyAvatar';
import { TableSkeleton } from '../common/Skeleton';
import { formatDate } from '../../utils/formatters';

function SortHeader({ label, field, sortBy, sortOrder, onSort }) {
  const isActive = sortBy === field;

  return (
    <button
      type="button"
      onClick={() => onSort(field)}
      className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#737987] transition-colors hover:text-[#171923] dark:text-[#9CA3AF] dark:hover:text-white"
    >
      <span>{label}</span>
      {isActive ? (
        sortOrder === 'asc' ? (
          <ArrowUp className="h-3 w-3 text-[#6658E8] dark:text-[#7B6EF6]" />
        ) : (
          <ArrowDown className="h-3 w-3 text-[#6658E8] dark:text-[#7B6EF6]" />
        )
      ) : (
        <ArrowUpDown className="h-3 w-3 opacity-50" />
      )}
    </button>
  );
}

export default function ApplicationTable({
  applications,
  loading,
  hasFilters,
  sortBy,
  sortOrder,
  onSort,
  page,
  totalPages,
  totalItems,
  onPageChange,
  onEdit,
  onDelete,
  onAddNew,
  onResetFilters,
}) {
  if (loading) {
    return <TableSkeleton rows={6} />;
  }

  if (applications.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-[#E8EAF0] bg-white px-6 py-16 text-center dark:border-[#262A36] dark:bg-[#161922]">
        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#6658E8]/10 text-[#6658E8] dark:bg-[#7B6EF6]/15 dark:text-[#A59CF9]">
          <BriefcaseBusiness className="h-5 w-5" />
        </div>
        <h3 className="mt-4 text-sm font-semibold text-[#171923] dark:text-[#F3F4F6]">
          {hasFilters ? 'No matching applications found' : 'No job applications yet'}
        </h3>
        <p className="mt-1 max-w-sm text-xs text-[#737987] dark:text-[#9CA3AF]">
          {hasFilters
            ? 'Try adjusting your search query, status selection, or date range.'
            : 'Start tracking your job search by adding your first application.'}
        </p>
        <div className="mt-5">
          {hasFilters ? (
            <button
              type="button"
              onClick={onResetFilters}
              className="rounded-md border border-[#E8EAF0] bg-white px-3.5 py-2 text-xs font-medium text-[#171923] hover:bg-[#F7F8FA] dark:border-[#262A36] dark:bg-[#1C202B] dark:text-[#F3F4F6]"
            >
              Clear filters
            </button>
          ) : (
            <button
              type="button"
              onClick={onAddNew}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#6658E8] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#5647D6] dark:bg-[#7B6EF6]"
            >
              <Plus className="h-3.5 w-3.5" />
              Add your first application
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-[#E8EAF0] bg-white dark:border-[#262A36] dark:bg-[#161922]">
      {/* Desktop Data Table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="min-w-full divide-y divide-[#E8EAF0] dark:divide-[#262A36]">
          <thead className="bg-[#FBFBFC] dark:bg-[#1C202B]">
            <tr>
              <th className="px-5 py-3 text-left">
                <SortHeader
                  label="Company"
                  field="company"
                  sortBy={sortBy}
                  sortOrder={sortOrder}
                  onSort={onSort}
                />
              </th>
              <th className="px-5 py-3 text-left">
                <SortHeader
                  label="Job Role"
                  field="role"
                  sortBy={sortBy}
                  sortOrder={sortOrder}
                  onSort={onSort}
                />
              </th>
              <th className="px-5 py-3 text-left">
                <SortHeader
                  label="Status"
                  field="status"
                  sortBy={sortBy}
                  sortOrder={sortOrder}
                  onSort={onSort}
                />
              </th>
              <th className="px-5 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-[#737987] dark:text-[#9CA3AF]">
                Package
              </th>
              <th className="px-5 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-[#737987] dark:text-[#9CA3AF]">
                Location
              </th>
              <th className="px-5 py-3 text-left">
                <SortHeader
                  label="Applied Date"
                  field="appliedDate"
                  sortBy={sortBy}
                  sortOrder={sortOrder}
                  onSort={onSort}
                />
              </th>
              <th className="px-5 py-3 text-right text-[11px] font-semibold uppercase tracking-wider text-[#737987] dark:text-[#9CA3AF]">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8EAF0] dark:divide-[#262A36]">
            {applications.map((app) => (
              <tr
                key={app._id}
                className="transition-colors hover:bg-[#F7F8FA]/80 dark:hover:bg-[#1C202B]/70"
              >
                <td className="px-5 py-3.5 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <CompanyAvatar company={app.company} />
                    <span className="text-sm font-medium text-[#171923] dark:text-[#F3F4F6]">
                      {app.company}
                    </span>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <div className="text-sm text-[#171923] dark:text-[#F3F4F6]">{app.role}</div>
                  {app.notes && (
                    <p
                      className="max-w-xs truncate text-xs text-[#737987] dark:text-[#9CA3AF]"
                      title={app.notes}
                    >
                      {app.notes}
                    </p>
                  )}
                </td>
                <td className="px-5 py-3.5 whitespace-nowrap">
                  <StatusBadge status={app.status} />
                </td>
                <td className="px-5 py-3.5 text-xs whitespace-nowrap text-[#737987] dark:text-[#9CA3AF]">
                  {app.package || '—'}
                </td>
                <td className="px-5 py-3.5 text-xs whitespace-nowrap text-[#737987] dark:text-[#9CA3AF]">
                  {app.location || '—'}
                </td>
                <td className="px-5 py-3.5 tabular-nums text-xs whitespace-nowrap text-[#737987] dark:text-[#9CA3AF]">
                  {formatDate(app.appliedDate)}
                </td>
                <td className="px-5 py-3.5 text-right whitespace-nowrap">
                  <div className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onEdit(app)}
                      aria-label={`Edit ${app.company} application`}
                      className="rounded-md p-1.5 text-[#737987] transition-colors hover:bg-[#6658E8]/10 hover:text-[#6658E8] dark:text-[#9CA3AF] dark:hover:bg-[#7B6EF6]/15 dark:hover:text-[#A59CF9]"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(app)}
                      aria-label={`Delete ${app.company} application`}
                      className="rounded-md p-1.5 text-[#737987] transition-colors hover:bg-red-50 hover:text-red-600 dark:text-[#9CA3AF] dark:hover:bg-red-500/10 dark:hover:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card List */}
      <div className="divide-y divide-[#E8EAF0] md:hidden dark:divide-[#262A36]">
        {applications.map((app) => (
          <div key={app._id} className="space-y-3 p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <CompanyAvatar company={app.company} />
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold text-[#171923] dark:text-[#F3F4F6]">
                    {app.company}
                  </h3>
                  <p className="truncate text-xs text-[#737987] dark:text-[#9CA3AF]">
                    {app.role}
                  </p>
                </div>
              </div>
              <StatusBadge status={app.status} />
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs text-[#737987] dark:text-[#9CA3AF]">
              <div className="flex items-center gap-1.5">
                <Wallet className="h-3.5 w-3.5 opacity-70" />
                <span>{app.package || 'Not specified'}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 opacity-70" />
                <span>{app.location || 'Not specified'}</span>
              </div>
              <div className="col-span-2 flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 opacity-70" />
                <span className="tabular-nums">Applied {formatDate(app.appliedDate)}</span>
              </div>
            </div>

            {app.notes && (
              <p className="rounded-md bg-[#F7F8FA] p-2.5 text-xs text-[#737987] dark:bg-[#0F1117] dark:text-[#9CA3AF]">
                {app.notes}
              </p>
            )}

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => onEdit(app)}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#E8EAF0] px-2.5 py-1.5 text-xs font-medium text-[#171923] hover:bg-[#F7F8FA] dark:border-[#262A36] dark:text-[#F3F4F6] dark:hover:bg-[#1C202B]"
              >
                <Pencil className="h-3 w-3" />
                Edit
              </button>
              <button
                type="button"
                onClick={() => onDelete(app)}
                className="inline-flex items-center gap-1.5 rounded-md border border-red-200 px-2.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 dark:border-red-500/30 dark:text-red-400 dark:hover:bg-red-500/10"
              >
                <Trash2 className="h-3 w-3" />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Bar */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-[#E8EAF0] bg-[#FBFBFC] px-5 py-3 dark:border-[#262A36] dark:bg-[#1C202B]">
          <span className="tabular-nums text-xs text-[#737987] dark:text-[#9CA3AF]">
            Page <strong className="text-[#171923] dark:text-[#F3F4F6]">{page}</strong> of{' '}
            {totalPages} ({totalItems} total)
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => onPageChange(page - 1)}
              className="inline-flex items-center gap-1 rounded-md border border-[#E8EAF0] bg-white px-2.5 py-1 text-xs font-medium text-[#171923] transition-colors hover:bg-[#F7F8FA] disabled:opacity-40 dark:border-[#262A36] dark:bg-[#161922] dark:text-[#F3F4F6] dark:hover:bg-[#262A36]"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Prev
            </button>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => onPageChange(page + 1)}
              className="inline-flex items-center gap-1 rounded-md border border-[#E8EAF0] bg-white px-2.5 py-1 text-xs font-medium text-[#171923] transition-colors hover:bg-[#F7F8FA] disabled:opacity-40 dark:border-[#262A36] dark:bg-[#161922] dark:text-[#F3F4F6] dark:hover:bg-[#262A36]"
            >
              Next
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
