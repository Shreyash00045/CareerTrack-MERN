import {
  Briefcase,
  CheckCircle2,
  Clock,
  MessageSquareCode,
  Sparkles,
  TrendingDown,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import { STATUS_STYLES } from '../../constants/applicationStatus';
import { computePeriodComparisons } from '../../utils/analytics';

const CARDS = [
  {
    key: 'total',
    filterValue: 'All',
    label: 'Total Applications',
    icon: Briefcase,
    iconBg: 'bg-[#6658E8]/10 text-[#6658E8] dark:bg-[#7B6EF6]/15 dark:text-[#A59CF9]',
  },
  {
    key: 'Applied',
    filterValue: 'Applied',
    label: 'Applied',
    icon: Clock,
    iconBg: STATUS_STYLES.Applied.iconBg,
  },
  {
    key: 'Shortlisted',
    filterValue: 'Shortlisted',
    label: 'Shortlisted',
    icon: Sparkles,
    iconBg: STATUS_STYLES.Shortlisted.iconBg,
  },
  {
    key: 'Interview',
    filterValue: 'Interview',
    label: 'Interviews',
    icon: MessageSquareCode,
    iconBg: STATUS_STYLES.Interview.iconBg,
  },
  {
    key: 'Selected',
    filterValue: 'Selected',
    label: 'Selected',
    icon: CheckCircle2,
    iconBg: STATUS_STYLES.Selected.iconBg,
  },
  {
    key: 'Rejected',
    filterValue: 'Rejected',
    label: 'Rejected',
    icon: XCircle,
    iconBg: STATUS_STYLES.Rejected.iconBg,
  },
];

export default function StatsGrid({
  stats,
  applications = [],
  activeStatus = 'All',
  onSelectStatus,
}) {
  const comparisons = computePeriodComparisons(applications);
  const total = stats?.total ?? 0;

  return (
    <section
      aria-label="Application statistics"
      className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6"
    >
      {CARDS.map(({ key, filterValue, label, icon: Icon, iconBg }) => {
        const count = stats?.[key] ?? 0;
        const isActive = onSelectStatus && activeStatus === filterValue;
        const comp = comparisons[key];
        const sharePct = total > 0 && key !== 'total' ? Math.round((count / total) * 100) : null;

        let indicatorText = 'No activity yet';
        let indicatorTone = 'text-[#737987] dark:text-[#9CA3AF]';
        let TrendIcon = null;

        if (comp && comp.previous7d > 0) {
          const sign = comp.delta > 0 ? '+' : '';
          indicatorText = `${sign}${comp.delta} vs prev 7d`;
          if (comp.delta > 0) {
            indicatorTone =
              key === 'Rejected'
                ? 'text-red-600 dark:text-red-400'
                : 'text-emerald-600 dark:text-emerald-400';
            TrendIcon = TrendingUp;
          } else if (comp.delta < 0) {
            indicatorTone = 'text-[#737987] dark:text-[#9CA3AF]';
            TrendIcon = TrendingDown;
          }
        } else if (comp && comp.current7d > 0) {
          indicatorText = `+${comp.current7d} in last 7d`;
          indicatorTone = 'text-[#6658E8] dark:text-[#A59CF9]';
        } else if (sharePct !== null) {
          indicatorText = `${sharePct}% of total`;
        } else if (total > 0 && key === 'total') {
          indicatorText = 'All tracked roles';
        }

        const CardWrapper = onSelectStatus ? 'button' : 'div';

        return (
          <CardWrapper
            key={key}
            type={onSelectStatus ? 'button' : undefined}
            onClick={onSelectStatus ? () => onSelectStatus(filterValue) : undefined}
            className={`flex flex-col justify-between rounded-lg border bg-white p-4 text-left transition-all dark:bg-[#161922] ${
              isActive
                ? 'border-[#6658E8] ring-2 ring-[#6658E8]/15 dark:border-[#7B6EF6] dark:ring-[#7B6EF6]/20'
                : 'border-[#E8EAF0] dark:border-[#262A36]'
            } ${
              onSelectStatus
                ? 'cursor-pointer hover:border-[#6658E8]/50 hover:shadow-xs dark:hover:border-[#7B6EF6]/50'
                : ''
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="truncate text-xs font-medium text-[#737987] dark:text-[#9CA3AF]">
                {label}
              </span>
              <span className={`rounded-md p-1.5 ${iconBg}`}>
                <Icon className="h-3.5 w-3.5" />
              </span>
            </div>

            <div className="mt-3">
              <p className="tabular-nums text-2xl font-semibold tracking-tight text-[#171923] dark:text-[#F3F4F6]">
                {count}
              </p>
              <div className={`mt-1 flex items-center gap-1 text-[11px] font-medium ${indicatorTone}`}>
                {TrendIcon && <TrendIcon className="h-3 w-3 shrink-0" />}
                <span className="truncate">{indicatorText}</span>
              </div>
            </div>
          </CardWrapper>
        );
      })}
    </section>
  );
}
