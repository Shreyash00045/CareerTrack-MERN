import { APPLICATION_STATUSES, STATUS_STYLES } from '../constants/applicationStatus.js';

function toDayKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Computes insight metrics directly from real user applications.
 */
export function computeInsightMetrics(applications = []) {
  const total = applications.length;
  if (total === 0) {
    return {
      total: 0,
      activePipeline: 0,
      respondedCount: 0,
      responseRate: 0,
      interviewReachedCount: 0,
      interviewConversionRate: 0,
      selectedCount: 0,
      selectionRate: 0,
      rejectedCount: 0,
    };
  }

  let applied = 0;
  let shortlisted = 0;
  let interview = 0;
  let selected = 0;
  let rejected = 0;

  for (const app of applications) {
    switch (app.status) {
      case 'Applied':
        applied += 1;
        break;
      case 'Shortlisted':
        shortlisted += 1;
        break;
      case 'Interview':
        interview += 1;
        break;
      case 'Selected':
        selected += 1;
        break;
      case 'Rejected':
        rejected += 1;
        break;
      default:
        break;
    }
  }

  const respondedCount = shortlisted + interview + selected + rejected;
  const interviewReachedCount = interview + selected;
  const activePipeline = applied + shortlisted + interview;

  return {
    total,
    activePipeline,
    respondedCount,
    responseRate: Math.round((respondedCount / total) * 100),
    interviewReachedCount,
    interviewConversionRate: Math.round((interviewReachedCount / total) * 100),
    selectedCount: selected,
    selectionRate: Math.round((selected / total) * 100),
    rejectedCount: rejected,
  };
}

/**
 * Computes real 7-day vs previous 7-day comparison from application dates.
 * Returns null if there are no applications in either window.
 */
export function computePeriodComparisons(applications = [], now = new Date()) {
  const msPerDay = 24 * 60 * 60 * 1000;
  const endCurrent = new Date(now);
  endCurrent.setHours(23, 59, 59, 999);

  const startCurrent = new Date(endCurrent.getTime() - 7 * msPerDay);
  const startPrevious = new Date(endCurrent.getTime() - 14 * msPerDay);

  const currentCounts = { total: 0, Applied: 0, Shortlisted: 0, Interview: 0, Selected: 0, Rejected: 0 };
  const prevCounts = { total: 0, Applied: 0, Shortlisted: 0, Interview: 0, Selected: 0, Rejected: 0 };

  for (const app of applications) {
    const d = new Date(app.appliedDate || app.createdAt);
    if (Number.isNaN(d.getTime())) continue;

    if (d >= startCurrent && d <= endCurrent) {
      currentCounts.total += 1;
      if (currentCounts[app.status] !== undefined) currentCounts[app.status] += 1;
    } else if (d >= startPrevious && d < startCurrent) {
      prevCounts.total += 1;
      if (prevCounts[app.status] !== undefined) prevCounts[app.status] += 1;
    }
  }

  const comparisons = {};
  for (const key of ['total', ...APPLICATION_STATUSES]) {
    const curr = currentCounts[key];
    const prev = prevCounts[key];
    if (curr === 0 && prev === 0) {
      comparisons[key] = null;
    } else {
      comparisons[key] = {
        current7d: curr,
        previous7d: prev,
        delta: curr - prev,
      };
    }
  }

  return comparisons;
}

/**
 * Builds chronological daily application activity over the specified lookback window.
 */
export function buildActivitySeries(applications = [], days = 30, now = new Date()) {
  if (applications.length === 0) return [];

  const countsByDay = new Map();
  for (const app of applications) {
    const d = new Date(app.appliedDate || app.createdAt);
    if (Number.isNaN(d.getTime())) continue;
    const key = toDayKey(d);
    countsByDay.set(key, (countsByDay.get(key) || 0) + 1);
  }

  const series = [];
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - (days - 1));

  for (let i = 0; i < days; i += 1) {
    const current = new Date(start);
    current.setDate(start.getDate() + i);
    const key = toDayKey(current);
    series.push({
      date: key,
      label: current.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      applications: countsByDay.get(key) || 0,
    });
  }

  return series;
}

/**
 * Builds weekly application submission trend over the last N weeks.
 */
export function buildWeeklyTrendSeries(applications = [], weeks = 8, now = new Date()) {
  if (applications.length === 0) return [];

  const end = new Date(now);
  end.setHours(23, 59, 59, 999);

  // Align to Monday-based weeks
  const currentWeekStart = new Date(end);
  currentWeekStart.setHours(0, 0, 0, 0);
  const dayOfWeek = currentWeekStart.getDay();
  const diffToMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
  currentWeekStart.setDate(currentWeekStart.getDate() - diffToMonday);

  const buckets = [];
  for (let i = weeks - 1; i >= 0; i -= 1) {
    const weekStart = new Date(currentWeekStart);
    weekStart.setDate(currentWeekStart.getDate() - i * 7);
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);
    weekEnd.setHours(23, 59, 59, 999);

    buckets.push({
      label: weekStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      start: weekStart,
      end: weekEnd,
      count: 0,
    });
  }

  for (const app of applications) {
    const d = new Date(app.appliedDate || app.createdAt);
    if (Number.isNaN(d.getTime())) continue;
    for (const bucket of buckets) {
      if (d >= bucket.start && d <= bucket.end) {
        bucket.count += 1;
        break;
      }
    }
  }

  return buckets.map(({ label, count }) => ({
    week: label,
    applications: count,
  }));
}

/**
 * Builds status distribution data for donut/bar charts.
 */
export function buildStatusDistribution(stats = {}) {
  const total = stats.total || 0;
  return APPLICATION_STATUSES.map((status) => {
    const value = stats[status] || 0;
    return {
      name: status,
      value,
      percentage: total > 0 ? Math.round((value / total) * 100) : 0,
      color: STATUS_STYLES[status]?.chartColor || '#6658E8',
    };
  });
}
