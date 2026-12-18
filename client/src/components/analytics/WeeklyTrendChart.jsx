import { useMemo } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BarChart3 } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { buildWeeklyTrendSeries } from '../../utils/analytics';

export default function WeeklyTrendChart({ applications = [] }) {
  const { isDark } = useTheme();
  const data = useMemo(() => buildWeeklyTrendSeries(applications, 8), [applications]);

  const barColor = isDark ? '#7B6EF6' : '#6658E8';
  const gridColor = isDark ? '#262A36' : '#E8EAF0';
  const tickColor = isDark ? '#9CA3AF' : '#737987';

  return (
    <div className="flex flex-col rounded-lg border border-[#E8EAF0] bg-white p-5 dark:border-[#262A36] dark:bg-[#161922]">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-[#171923] dark:text-[#F3F4F6]">
          Weekly Application Trends
        </h3>
        <p className="text-xs text-[#737987] dark:text-[#9CA3AF]">
          Submissions grouped by week (last 8 weeks)
        </p>
      </div>

      {applications.length === 0 ? (
        <div className="flex h-52 flex-col items-center justify-center rounded-md border border-dashed border-[#E8EAF0] text-center dark:border-[#262A36]">
          <BarChart3 className="h-5 w-5 text-[#737987] dark:text-[#9CA3AF]" />
          <p className="mt-2 text-xs font-medium text-[#171923] dark:text-[#F3F4F6]">
            No weekly trend data yet
          </p>
          <p className="mt-0.5 text-[11px] text-[#737987] dark:text-[#9CA3AF]">
            Weekly volume bars appear as you log applications.
          </p>
        </div>
      ) : (
        <div className="h-52 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
              <XAxis
                dataKey="week"
                tick={{ fontSize: 11, fill: tickColor }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fontSize: 11, fill: tickColor }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                cursor={{ fill: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(23,25,35,0.04)' }}
                contentStyle={{
                  backgroundColor: isDark ? '#1C202B' : '#FFFFFF',
                  borderColor: gridColor,
                  borderRadius: '6px',
                  fontSize: '12px',
                  color: isDark ? '#F3F4F6' : '#171923',
                }}
              />
              <Bar
                dataKey="applications"
                name="Applications"
                fill={barColor}
                radius={[4, 4, 0, 0]}
                maxBarSize={36}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
