import { useMemo } from 'react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { PieChart as PieChartIcon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { buildStatusDistribution } from '../../utils/analytics';

export default function StatusDistributionChart({ stats = {} }) {
  const { isDark } = useTheme();
  const distribution = useMemo(() => buildStatusDistribution(stats), [stats]);
  const nonZero = distribution.filter((item) => item.value > 0);
  const total = stats?.total || 0;

  return (
    <div className="flex flex-col rounded-lg border border-[#E8EAF0] bg-white p-5 dark:border-[#262A36] dark:bg-[#161922]">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-[#171923] dark:text-[#F3F4F6]">
          Status Distribution
        </h3>
        <p className="text-xs text-[#737987] dark:text-[#9CA3AF]">
          Breakdown across hiring stages
        </p>
      </div>

      {total === 0 ? (
        <div className="flex h-60 flex-col items-center justify-center rounded-md border border-dashed border-[#E8EAF0] text-center dark:border-[#262A36]">
          <PieChartIcon className="h-5 w-5 text-[#737987] dark:text-[#9CA3AF]" />
          <p className="mt-2 text-xs font-medium text-[#171923] dark:text-[#F3F4F6]">
            No applications to distribute
          </p>
          <p className="mt-0.5 text-[11px] text-[#737987] dark:text-[#9CA3AF]">
            Status percentages appear once you add applications.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-2">
          <div className="relative h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={nonZero}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={52}
                  outerRadius={76}
                  paddingAngle={2}
                  stroke="none"
                >
                  {nonZero.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: isDark ? '#1C202B' : '#FFFFFF',
                    borderColor: isDark ? '#262A36' : '#E8EAF0',
                    borderRadius: '6px',
                    fontSize: '12px',
                    color: isDark ? '#F3F4F6' : '#171923',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="tabular-nums text-xl font-semibold text-[#171923] dark:text-[#F3F4F6]">
                {total}
              </span>
              <span className="text-[11px] text-[#737987] dark:text-[#9CA3AF]">Total</span>
            </div>
          </div>

          <ul className="space-y-2.5">
            {distribution.map((item) => (
              <li key={item.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-[#171923] dark:text-[#F3F4F6]">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  {item.name}
                </span>
                <span className="tabular-nums text-[#737987] dark:text-[#9CA3AF]">
                  <strong className="font-semibold text-[#171923] dark:text-[#F3F4F6]">
                    {item.value}
                  </strong>{' '}
                  ({item.percentage}%)
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
