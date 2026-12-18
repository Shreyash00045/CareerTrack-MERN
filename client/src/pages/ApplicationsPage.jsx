import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { fetchApplications } from '../api/applicationApi';
import { useWorkspace } from '../context/WorkspaceContext';
import FilterBar from '../components/dashboard/FilterBar';
import ApplicationTable from '../components/dashboard/ApplicationTable';

const PAGE_SIZE = 10;

export default function ApplicationsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    applications: workspaceApplications,
    openAddApplication,
    openEditApplication,
    requestDeleteApplication,
  } = useWorkspace();

  const [searchInput, setSearchInput] = useState(searchParams.get('search') || '');
  const [debouncedSearch, setDebouncedSearch] = useState(searchParams.get('search') || '');
  const [statusFilter, setStatusFilter] = useState(searchParams.get('status') || 'All');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [sortBy, setSortBy] = useState('appliedDate');
  const [sortOrder, setSortOrder] = useState('desc');
  const [page, setPage] = useState(1);

  const [filteredApps, setFilteredApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Sync URL query params if header quick search updates them
  useEffect(() => {
    const urlSearch = searchParams.get('search') || '';
    const urlStatus = searchParams.get('status') || 'All';
    setSearchInput(urlSearch);
    setDebouncedSearch(urlSearch);
    setStatusFilter(urlStatus);
    setPage(1);
  }, [searchParams]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput);
      setPage(1);
    }, 280);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const loadFiltered = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchApplications({
        search: debouncedSearch,
        status: statusFilter,
        startDate,
        endDate,
        sortBy,
        sortOrder,
      });
      setFilteredApps(data.applications || []);
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to load applications. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, statusFilter, startDate, endDate, sortBy, sortOrder]);

  useEffect(() => {
    loadFiltered();
  }, [loadFiltered, workspaceApplications]);

  function handleSort(field) {
    if (sortBy === field) {
      setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(field);
      setSortOrder(field === 'appliedDate' ? 'desc' : 'asc');
    }
    setPage(1);
  }

  function handleResetFilters() {
    setSearchInput('');
    setDebouncedSearch('');
    setStatusFilter('All');
    setStartDate('');
    setEndDate('');
    setSortBy('appliedDate');
    setSortOrder('desc');
    setPage(1);
    if (searchParams.toString()) {
      setSearchParams({});
    }
  }

  const totalPages = Math.max(1, Math.ceil(filteredApps.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  const paginatedApps = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredApps.slice(start, start + PAGE_SIZE);
  }, [filteredApps, safePage]);

  const hasFilters =
    searchInput.trim() !== '' ||
    statusFilter !== 'All' ||
    startDate !== '' ||
    endDate !== '';

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-[#171923] dark:text-[#F3F4F6]">
            Applications
          </h2>
          <p className="text-xs text-[#737987] dark:text-[#9CA3AF]">
            Search, filter, sort, and manage all job and internship records.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddApplication}
          className="inline-flex items-center gap-1.5 rounded-md border border-[#E8EAF0] bg-white px-3 py-1.5 text-xs font-medium text-[#171923] transition-colors hover:bg-[#F7F8FA] dark:border-[#262A36] dark:bg-[#161922] dark:text-[#F3F4F6] dark:hover:bg-[#1C202B]"
        >
          <Plus className="h-3.5 w-3.5 text-[#6658E8] dark:text-[#7B6EF6]" />
          New Application
        </button>
      </div>

      {error && (
        <div className="flex items-center justify-between rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
          <span>{error}</span>
          <button type="button" onClick={loadFiltered} className="underline">
            Retry
          </button>
        </div>
      )}

      <FilterBar
        searchQuery={searchInput}
        onSearchChange={setSearchInput}
        statusFilter={statusFilter}
        onStatusChange={(val) => {
          setStatusFilter(val);
          setPage(1);
        }}
        startDate={startDate}
        onStartDateChange={(val) => {
          setStartDate(val);
          setPage(1);
        }}
        endDate={endDate}
        onEndDateChange={(val) => {
          setEndDate(val);
          setPage(1);
        }}
        totalVisible={filteredApps.length}
        onResetFilters={handleResetFilters}
      />

      <ApplicationTable
        applications={paginatedApps}
        loading={loading}
        hasFilters={hasFilters}
        sortBy={sortBy}
        sortOrder={sortOrder}
        onSort={handleSort}
        page={safePage}
        totalPages={totalPages}
        totalItems={filteredApps.length}
        onPageChange={setPage}
        onEdit={openEditApplication}
        onDelete={requestDeleteApplication}
        onAddNew={openAddApplication}
        onResetFilters={handleResetFilters}
      />
    </div>
  );
}
