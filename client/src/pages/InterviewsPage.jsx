import { useMemo, useState } from 'react';
import {
  CalendarClock,
  CheckCircle2,
  Clock,
  ExternalLink,
  Pencil,
  Plus,
  Search,
  Trash2,
  Video,
  X,
} from 'lucide-react';
import {
  createInterview,
  deleteInterview,
  updateInterview,
} from '../api/interviewApi';
import { useWorkspace } from '../context/WorkspaceContext';
import { useToast } from '../context/ToastContext';
import CompanyAvatar from '../components/common/CompanyAvatar';
import { SkeletonBlock } from '../components/common/Skeleton';
import InterviewModal from '../components/interviews/InterviewModal';
import DeleteConfirmModal from '../components/dashboard/DeleteConfirmModal';
import { formatDateTime } from '../utils/formatters';

export default function InterviewsPage() {
  const {
    applications,
    interviews,
    interviewStats,
    loadingWorkspace,
    refreshInterviews,
  } = useWorkspace();
  const { toast } = useToast();

  const [statusTab, setStatusTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingInterview, setEditingInterview] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [modalError, setModalError] = useState('');

  const [deletingTarget, setDeletingTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const visibleInterviews = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return interviews.filter((item) => {
      if (statusTab !== 'All' && item.status !== statusTab) {
        return false;
      }
      if (!q) return true;
      return (
        item.company.toLowerCase().includes(q) ||
        item.role.toLowerCase().includes(q) ||
        item.round.toLowerCase().includes(q)
      );
    });
  }, [interviews, statusTab, searchQuery]);

  async function handleSubmitInterview(payload) {
    setSubmitting(true);
    setModalError('');
    try {
      if (editingInterview) {
        await updateInterview(editingInterview._id, payload);
        toast.success('Interview updated.');
      } else {
        await createInterview(payload);
        toast.success('Interview scheduled.');
      }
      setModalOpen(false);
      setEditingInterview(null);
      await refreshInterviews();
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to save interview.';
      setModalError(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleToggleStatus(interview) {
    const nextStatus = interview.status === 'Upcoming' ? 'Completed' : 'Upcoming';
    try {
      await updateInterview(interview._id, { status: nextStatus });
      await refreshInterviews();
      toast.success(`Marked interview as ${nextStatus}.`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update interview status.');
    }
  }

  async function handleConfirmDelete() {
    if (!deletingTarget) return;
    setDeleting(true);
    try {
      await deleteInterview(deletingTarget._id);
      setDeletingTarget(null);
      await refreshInterviews();
      toast.success('Interview deleted.');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete interview.');
    } finally {
      setDeleting(false);
    }
  }

  const tabs = [
    { key: 'All', label: 'All', count: interviewStats?.total ?? 0 },
    { key: 'Upcoming', label: 'Upcoming', count: interviewStats?.Upcoming ?? 0 },
    { key: 'Completed', label: 'Completed', count: interviewStats?.Completed ?? 0 },
  ];

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-[#171923] dark:text-[#F3F4F6]">
            Interview Tracker
          </h2>
          <p className="text-xs text-[#737987] dark:text-[#9CA3AF]">
            Track interview rounds, schedules, video meeting links, and preparation notes.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingInterview(null);
            setModalError('');
            setModalOpen(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-md bg-[#6658E8] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#5647D6] dark:bg-[#7B6EF6]"
        >
          <Plus className="h-3.5 w-3.5" />
          Schedule Interview
        </button>
      </div>

      {/* Tabs + Search */}
      <div className="flex flex-col gap-3 rounded-lg border border-[#E8EAF0] bg-white p-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-[#262A36] dark:bg-[#161922]">
        <div className="inline-flex rounded-md border border-[#E8EAF0] bg-[#F7F8FA] p-0.5 dark:border-[#262A36] dark:bg-[#0F1117]">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setStatusTab(tab.key)}
              className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                statusTab === tab.key
                  ? 'bg-white text-[#171923] shadow-2xs dark:bg-[#1C202B] dark:text-[#F3F4F6]'
                  : 'text-[#737987] hover:text-[#171923] dark:text-[#9CA3AF] dark:hover:text-white'
              }`}
            >
              <span>{tab.label}</span>
              <span className="tabular-nums rounded-full bg-[#F7F8FA] px-1.5 py-0.5 text-[10px] text-[#737987] dark:bg-[#262A36] dark:text-[#9CA3AF]">
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        <div className="relative sm:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#737987] dark:text-[#9CA3AF]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search company, role, round..."
            aria-label="Search interviews"
            className="w-full rounded-md border border-[#E8EAF0] bg-[#F7F8FA] py-1.5 pr-8 pl-8 text-xs text-[#171923] placeholder-[#737987] focus:border-[#6658E8] focus:bg-white focus:outline-none dark:border-[#262A36] dark:bg-[#0F1117] dark:text-[#F3F4F6] dark:placeholder-[#9CA3AF] dark:focus:border-[#7B6EF6] dark:focus:bg-[#161922]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear interview search"
              className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-0.5 text-[#737987] hover:text-[#171923] dark:text-[#9CA3AF]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* List */}
      {loadingWorkspace ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="rounded-lg border border-[#E8EAF0] bg-white p-5 dark:border-[#262A36] dark:bg-[#161922]"
            >
              <SkeletonBlock className="h-4 w-40" />
              <SkeletonBlock className="mt-3 h-3 w-56" />
              <SkeletonBlock className="mt-4 h-16 w-full" />
            </div>
          ))}
        </div>
      ) : visibleInterviews.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-[#E8EAF0] bg-white px-6 py-16 text-center dark:border-[#262A36] dark:bg-[#161922]">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#6658E8]/10 text-[#6658E8] dark:bg-[#7B6EF6]/15 dark:text-[#A59CF9]">
            <CalendarClock className="h-5 w-5" />
          </div>
          <h3 className="mt-4 text-sm font-semibold text-[#171923] dark:text-[#F3F4F6]">
            {interviews.length === 0 ? 'No interviews scheduled yet' : 'No matching interviews'}
          </h3>
          <p className="mt-1 max-w-sm text-xs text-[#737987] dark:text-[#9CA3AF]">
            {interviews.length === 0
              ? 'Keep all interview dates, meeting links, and prep notes organized in one place.'
              : 'Try switching tabs or clearing your search query.'}
          </p>
          {interviews.length === 0 && (
            <button
              type="button"
              onClick={() => {
                setEditingInterview(null);
                setModalError('');
                setModalOpen(true);
              }}
              className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-[#6658E8] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#5647D6] dark:bg-[#7B6EF6]"
            >
              <Plus className="h-3.5 w-3.5" />
              Schedule Interview
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {visibleInterviews.map((item) => {
            const isUpcoming = item.status === 'Upcoming';

            return (
              <article
                key={item._id}
                className="flex flex-col justify-between rounded-lg border border-[#E8EAF0] bg-white p-5 transition-colors hover:border-[#6658E8]/40 dark:border-[#262A36] dark:bg-[#161922] dark:hover:border-[#7B6EF6]/40"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <CompanyAvatar company={item.company} />
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-[#171923] dark:text-[#F3F4F6]">
                          {item.company}
                        </h3>
                        <p className="truncate text-xs text-[#737987] dark:text-[#9CA3AF]">
                          {item.role}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ring-1 ring-inset ${
                        isUpcoming
                          ? 'bg-amber-50 text-amber-700 ring-amber-200/80 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-500/25'
                          : 'bg-emerald-50 text-emerald-700 ring-emerald-200/80 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/25'
                      }`}
                    >
                      {isUpcoming ? (
                        <Clock className="h-3 w-3" />
                      ) : (
                        <CheckCircle2 className="h-3 w-3" />
                      )}
                      {item.status}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-md bg-[#F7F8FA] px-2.5 py-1 font-medium text-[#171923] ring-1 ring-[#E8EAF0] dark:bg-[#1C202B] dark:text-[#F3F4F6] dark:ring-[#262A36]">
                      {item.round}
                    </span>
                    <span className="tabular-nums text-[#737987] dark:text-[#9CA3AF]">
                      {formatDateTime(item.interviewDate)}
                    </span>
                  </div>

                  {item.notes && (
                    <div className="mt-3 rounded-md bg-[#FBFBFC] p-3 text-xs leading-relaxed text-[#737987] ring-1 ring-[#E8EAF0]/70 dark:bg-[#0F1117] dark:text-[#9CA3AF] dark:ring-[#262A36]">
                      {item.notes}
                    </div>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E8EAF0] pt-3.5 dark:border-[#262A36]">
                  <div className="flex items-center gap-2">
                    {item.meetingLink ? (
                      <a
                        href={item.meetingLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md bg-[#6658E8]/10 px-2.5 py-1.5 text-xs font-medium text-[#5647D6] transition-colors hover:bg-[#6658E8]/15 dark:bg-[#7B6EF6]/15 dark:text-[#A59CF9]"
                      >
                        <Video className="h-3.5 w-3.5" />
                        Join Meeting
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : (
                      <span className="text-[11px] text-[#737987] dark:text-[#9CA3AF]">
                        No meeting link added
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleToggleStatus(item)}
                      className="rounded-md border border-[#E8EAF0] px-2.5 py-1.5 text-xs font-medium text-[#171923] transition-colors hover:bg-[#F7F8FA] dark:border-[#262A36] dark:text-[#F3F4F6] dark:hover:bg-[#1C202B]"
                    >
                      {isUpcoming ? 'Mark Completed' : 'Reopen'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingInterview(item);
                        setModalError('');
                        setModalOpen(true);
                      }}
                      aria-label={`Edit ${item.company} interview`}
                      className="rounded-md p-1.5 text-[#737987] hover:bg-[#6658E8]/10 hover:text-[#6658E8] dark:text-[#9CA3AF] dark:hover:bg-[#7B6EF6]/15 dark:hover:text-[#A59CF9]"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeletingTarget(item)}
                      aria-label={`Delete ${item.company} interview`}
                      className="rounded-md p-1.5 text-[#737987] hover:bg-red-50 hover:text-red-600 dark:text-[#9CA3AF] dark:hover:bg-red-500/10 dark:hover:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <InterviewModal
        isOpen={modalOpen}
        initialData={editingInterview}
        applications={applications}
        onClose={() => !submitting && setModalOpen(false)}
        onSubmit={handleSubmitInterview}
        submitting={submitting}
        serverError={modalError}
      />

      <DeleteConfirmModal
        application={deletingTarget}
        title="Delete Interview"
        description={
          deletingTarget
            ? `Are you sure you want to remove the "${deletingTarget.round}" interview with ${deletingTarget.company}?`
            : undefined
        }
        onClose={() => !deleting && setDeletingTarget(null)}
        onConfirm={handleConfirmDelete}
        deleting={deleting}
      />
    </div>
  );
}
