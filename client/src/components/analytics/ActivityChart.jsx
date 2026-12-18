import { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Calendar } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { buildActivitySeries } from '../../utils/analytics';

export default function ActivityChart({ applications = [], title = 'Application Activity' }) {
  const { isDark } = useTheme();
  const [rangeDays, setRangeDays] = useState(30);

  const data = useMemo(
    () => buildActivitySeries(applications, rangeDays),
    [applications, rangeDays]
  );

  const strokeColor = isDark ? '#7B6EF6' : '#6658E8';
  const gridColor = isDark ? '#262A36' : '#E8EAF0';
  const tickColor = isDark ? '#9CA3AF' : '#737987';

  return (
    <div className="flex flex-col rounded-lg border border-[#E8EAF0] bg-white p-5 dark:border-[#262A36] dark:bg-[#161922]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-[#171923] dark:text-[#F3F4F6]">{title}</h3>
          <p className="text-xs text-[#737987] dark:text-[#9CA3AF]">
            Daily applications submitted over the last {rangeDays} days
          </p>
        </div>
        <div className="inline-flex rounded-md border border-[#E8EAF0] bg-[#F7F8FA] p-0.5 dark:border-[#262A36] dark:bg-[#0F1117]">
          {[14, 30, 90].map((days) => (
            <button
              key={days}
              type="button"
              onClick={() => setRangeDays(days)}
              className={`rounded px-2 py-1 text-[11px] font-medium transition-colors ${
                rangeDays === days
                  ? 'bg-white text-[#171923] shadow-2xs dark:bg-[#1C202B] dark:text-[#F3F4F6]'
                  : 'text-[#737987] hover:text-[#171923] dark:text-[#9CA3AF] dark:hover:text-white'
              }`}
            >
              {days}d
            </button>
          ))}
        </div>
      </div>

      {applications.length === 0 ? (
        <div className="flex h-60 flex-col items-center justify-center rounded-md border border-dashed border-[#E8EAF0] text-center dark:border-[#262A36]">
          <Calendar className="h-5 w-5 text-[#737987] dark:text-[#9CA3AF]" />
          <p className="mt-2 text-xs font-medium text-[#171923] dark:text-[#F3F4F6]">
            No activity recorded yet
          </p>
          <p className="mt-0.5 text-[11px] text-[#737987] dark:text-[#9CA3AF]">
            Add your first application to track daily momentum.
          </p>
        </div>
      ) : (
        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
              <defs>
                <linearGradient id="activityFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={strokeColor} stopOpacity={0.22} />
                  <stop offset="95%" stopColor={strokeColor} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 11, fill: tickColor }}
                tickLine={false}
                axisLine={false}
                minTickGap={24}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fontSize: 11, fill: tickColor }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? '#1C202B' : '#FFFFFF',
                  borderColor: gridColor,
                  borderRadius: '6px',
                  fontSize: '12px',
                  color: isDark ? '#F3F4F6' : '#171923',
                }}
              />
              <Area
                type="monotone"
                dataKey="applications"
                name="Applications"
                stroke={strokeColor}
                strokeWidth={2}
                fill="url(#activityFill)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
