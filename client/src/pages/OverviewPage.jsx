import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CalendarClock, ExternalLink, Plus } from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';
import { formatDate, formatDateTime } from '../utils/formatters';
import StatsGrid from '../components/dashboard/StatsGrid';
import ActivityChart from '../components/analytics/ActivityChart';
import StatusDistributionChart from '../components/analytics/StatusDistributionChart';
import WeeklyTrendChart from '../components/analytics/WeeklyTrendChart';
import StatusBadge from '../components/dashboard/StatusBadge';
import CompanyAvatar from '../components/common/CompanyAvatar';
import { SkeletonBlock } from '../components/common/Skeleton';

export default function OverviewPage() {
  const navigate = useNavigate();
  const {
    applications,
    appStats,
    interviews,
    loadingWorkspace,
    workspaceError,
    refreshAll,
    openAddApplication,
    openEditApplication,
  } = useWorkspace();

  const recentApplications = applications.slice(0, 5);
  const upcomingInterviews = interviews
    .filter((item) => item.status === 'Upcoming')
    .slice(0, 4);

  return (
    <div className="space-y-6">
      {workspaceError && (
        <div className="flex items-center justify-between rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
          <span>{workspaceError}</span>
          <button type="button" onClick={refreshAll} className="underline">
            Retry
          </button>
        </div>
      )}

      {loadingWorkspace ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-[#E8EAF0] bg-white p-4 dark:border-[#262A36] dark:bg-[#161922]"
            >
              <SkeletonBlock className="h-3.5 w-20" />
              <SkeletonBlock className="mt-4 h-7 w-12" />
              <SkeletonBlock className="mt-2 h-3 w-24" />
            </div>
          ))}
        </div>
      ) : (
        <StatsGrid
          stats={appStats}
          applications={applications}
          onSelectStatus={(status) =>
            navigate(
              status === 'All'
                ? '/applications'
                : `/applications?status=${encodeURIComponent(status)}`
            )
          }
        />
      )}

      {/* Primary Charts Row */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ActivityChart
            applications={applications}
            title="Application Activity Over Time"
          />
        </div>
        <div className="lg:col-span-5">
          <StatusDistributionChart stats={appStats} />
        </div>
      </div>

      {/* Weekly Trend + Recent Activity + Upcoming Interviews */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <WeeklyTrendChart applications={applications} />
        </div>

        {/* Recent Applications */}
        <div className="flex flex-col rounded-lg border border-[#E8EAF0] bg-white p-5 dark:border-[#262A36] dark:bg-[#161922] lg:col-span-4">
          <div className="mb-3.5 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-[#171923] dark:text-[#F3F4F6]">
                Recent Applications
              </h3>
              <p className="text-xs text-[#737987] dark:text-[#9CA3AF]">Latest logged roles</p>
            </div>
            <Link
              to="/applications"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#6658E8] hover:underline dark:text-[#7B6EF6]"
            >
              View all <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          {recentApplications.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center rounded-md border border-dashed border-[#E8EAF0] py-8 text-center dark:border-[#262A36]">
              <p className="text-xs font-medium text-[#171923] dark:text-[#F3F4F6]">
                No applications yet
              </p>
              <button
                type="button"
                onClick={openAddApplication}
                className="mt-2.5 inline-flex items-center gap-1 rounded-md bg-[#6658E8] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#5647D6] dark:bg-[#7B6EF6]"
              >
                <Plus className="h-3.5 w-3.5" /> Add Application
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E8EAF0] dark:divide-[#262A36]">
              {recentApplications.map((app) => (
                <li key={app._id}>
                  <button
                    type="button"
                    onClick={() => openEditApplication(app)}
                    className="flex w-full items-center justify-between gap-3 py-2.5 text-left transition-colors hover:bg-[#F7F8FA]/70 dark:hover:bg-[#1C202B]/70"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <CompanyAvatar company={app.company} size="sm" />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-[#171923] dark:text-[#F3F4F6]">
                          {app.company}
                        </p>
                        <p className="truncate text-[11px] text-[#737987] dark:text-[#9CA3AF]">
                          {app.role} · {formatDate(app.appliedDate)}
                        </p>
                      </div>
                    </div>
                    <StatusBadge status={app.status} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Upcoming Interviews */}
        <div className="flex flex-col rounded-lg border border-[#E8EAF0] bg-white p-5 dark:border-[#262A36] dark:bg-[#161922] lg:col-span-3">
          <div className="mb-3.5 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-[#171923] dark:text-[#F3F4F6]">
                Upcoming Interviews
              </h3>
              <p className="text-xs text-[#737987] dark:text-[#9CA3AF]">Scheduled rounds</p>
            </div>
            <Link
              to="/interviews"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#6658E8] hover:underline dark:text-[#7B6EF6]"
            >
              Manage <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          {upcomingInterviews.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center rounded-md border border-dashed border-[#E8EAF0] px-3 py-8 text-center dark:border-[#262A36]">
              <CalendarClock className="h-5 w-5 text-[#737987] dark:text-[#9CA3AF]" />
              <p className="mt-2 text-xs font-medium text-[#171923] dark:text-[#F3F4F6]">
                No upcoming interviews
              </p>
              <Link
                to="/interviews"
                className="mt-2 text-xs font-medium text-[#6658E8] hover:underline dark:text-[#7B6EF6]"
              >
                Schedule an interview
              </Link>
            </div>
          ) : (
            <ul className="space-y-2.5">
              {upcomingInterviews.map((item) => (
                <li
                  key={item._id}
                  className="rounded-md border border-[#E8EAF0] bg-[#FBFBFC] p-3 dark:border-[#262A36] dark:bg-[#1C202B]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-[#171923] dark:text-[#F3F4F6]">
                        {item.company}
                      </p>
                      <p className="truncate text-[11px] text-[#737987] dark:text-[#9CA3AF]">
                        {item.round} · {item.role}
                      </p>
                    </div>
                    {item.meetingLink && (
                      <a
                        href={item.meetingLink}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open meeting link for ${item.company}`}
                        className="shrink-0 rounded p-1 text-[#6658E8] hover:bg-[#6658E8]/10 dark:text-[#A59CF9]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                  <p className="mt-1.5 tabular-nums text-[11px] font-medium text-[#737987] dark:text-[#9CA3AF]">
                    {formatDateTime(item.interviewDate)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
