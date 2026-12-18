import { useMemo } from 'react';
import { Award, Briefcase, MessageSquareCode, Percent, Plus } from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';
import { buildStatusDistribution, computeInsightMetrics } from '../utils/analytics';
import ActivityChart from '../components/analytics/ActivityChart';
import WeeklyTrendChart from '../components/analytics/WeeklyTrendChart';

export default function InsightsPage() {
  const { applications, appStats, loadingWorkspace, openAddApplication } = useWorkspace();

  const metrics = useMemo(() => computeInsightMetrics(applications), [applications]);
  const statusRows = useMemo(() => buildStatusDistribution(appStats), [appStats]);

  const kpiCards = [
    {
      label: 'Total Applications',
      value: metrics.total,
      helper:
        metrics.total > 0
          ? `${metrics.activePipeline} currently active in pipeline`
          : 'No applications logged yet',
      icon: Briefcase,
      accent: 'text-[#6658E8] bg-[#6658E8]/10 dark:text-[#A59CF9] dark:bg-[#7B6EF6]/15',
    },
    {
      label: 'Response Rate',
      value: `${metrics.responseRate}%`,
      helper:
        metrics.total > 0
          ? `${metrics.respondedCount} of ${metrics.total} moved past Applied`
          : 'Calculated once applications advance',
      icon: Percent,
      accent: 'text-sky-700 bg-sky-50 dark:text-sky-300 dark:bg-sky-500/10',
    },
    {
      label: 'Interview Conversion',
      value: `${metrics.interviewConversionRate}%`,
      helper:
        metrics.total > 0
          ? `${metrics.interviewReachedCount} reached interview or offer`
          : 'Tracks Interview + Selected share',
      icon: MessageSquareCode,
      accent: 'text-amber-700 bg-amber-50 dark:text-amber-300 dark:bg-amber-500/10',
    },
    {
      label: 'Selection Rate',
      value: `${metrics.selectionRate}%`,
      helper:
        metrics.total > 0
          ? `${metrics.selectedCount} selected out of ${metrics.total}`
          : 'Tracks offers relative to total',
      icon: Award,
      accent: 'text-emerald-700 bg-emerald-50 dark:text-emerald-300 dark:bg-emerald-500/10',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-[#171923] dark:text-[#F3F4F6]">
            Application Insights
          </h2>
          <p className="text-xs text-[#737987] dark:text-[#9CA3AF]">
            Conversion funnel and activity metrics computed directly from your saved applications.
          </p>
        </div>
      </div>

      {!loadingWorkspace && metrics.total === 0 && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-dashed border-[#E8EAF0] bg-white p-5 dark:border-[#262A36] dark:bg-[#161922]">
          <div>
            <p className="text-sm font-semibold text-[#171923] dark:text-[#F3F4F6]">
              Start tracking applications to unlock conversion insights
            </p>
            <p className="mt-0.5 text-xs text-[#737987] dark:text-[#9CA3AF]">
              All rates default to 0% when no applications exist. Add applications and update
              their stages as you hear back.
            </p>
          </div>
          <button
            type="button"
            onClick={openAddApplication}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#6658E8] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#5647D6] dark:bg-[#7B6EF6]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Application
          </button>
        </div>
      )}

      {/* Conversion KPI Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpiCards.map(({ label, value, helper, icon: Icon, accent }) => (
          <div
            key={label}
            className="rounded-lg border border-[#E8EAF0] bg-white p-5 dark:border-[#262A36] dark:bg-[#161922]"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#737987] dark:text-[#9CA3AF]">
                {label}
              </span>
              <span className={`rounded-md p-1.5 ${accent}`}>
                <Icon className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 tabular-nums text-3xl font-semibold tracking-tight text-[#171923] dark:text-[#F3F4F6]">
              {value}
            </p>
            <p className="mt-1.5 text-xs text-[#737987] dark:text-[#9CA3AF]">{helper}</p>
          </div>
        ))}
      </div>

      {/* Applications by Status Breakdown */}
      <div className="rounded-lg border border-[#E8EAF0] bg-white p-5 dark:border-[#262A36] dark:bg-[#161922]">
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-[#171923] dark:text-[#F3F4F6]">
            Applications by Status
          </h3>
          <p className="text-xs text-[#737987] dark:text-[#9CA3AF]">
            Stage-by-stage volume and share of total applications
          </p>
        </div>

        <div className="space-y-3.5">
          {statusRows.map((row) => (
            <div key={row.name} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 font-medium text-[#171923] dark:text-[#F3F4F6]">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: row.color }}
                  />
                  {row.name}
                </span>
                <span className="tabular-nums text-[#737987] dark:text-[#9CA3AF]">
                  <strong className="font-semibold text-[#171923] dark:text-[#F3F4F6]">
                    {row.value}
                  </strong>{' '}
                  · {row.percentage}%
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#F7F8FA] dark:bg-[#0F1117]">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${row.percentage}%`,
                    backgroundColor: row.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Activity Over Time & Weekly Trends */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ActivityChart
            applications={applications}
            title="Application Activity Over Time"
          />
        </div>
        <div className="lg:col-span-5">
          <WeeklyTrendChart applications={applications} />
        </div>
      </div>
    </div>
  );
}
