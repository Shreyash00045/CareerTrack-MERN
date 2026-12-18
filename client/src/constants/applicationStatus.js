export const APPLICATION_STATUSES = [
  'Applied',
  'Shortlisted',
  'Interview',
  'Selected',
  'Rejected',
];

export const STATUS_STYLES = {
  Applied: {
    badge:
      'bg-slate-100 text-slate-700 ring-slate-200/80 dark:bg-slate-800/70 dark:text-slate-300 dark:ring-slate-700',
    dot: 'bg-slate-500 dark:bg-slate-400',
    chartColor: '#64748B',
    iconBg: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
    columnHeader: 'border-t-slate-400 dark:border-t-slate-500',
  },
  Shortlisted: {
    badge:
      'bg-[#6658E8]/10 text-[#5647D6] ring-[#6658E8]/20 dark:bg-[#7B6EF6]/15 dark:text-[#A59CF9] dark:ring-[#7B6EF6]/30',
    dot: 'bg-[#6658E8] dark:bg-[#7B6EF6]',
    chartColor: '#6658E8',
    iconBg: 'bg-[#6658E8]/10 text-[#6658E8] dark:bg-[#7B6EF6]/15 dark:text-[#9C92FA]',
    columnHeader: 'border-t-[#6658E8] dark:border-t-[#7B6EF6]',
  },
  Interview: {
    badge:
      'bg-amber-50 text-amber-700 ring-amber-200/80 dark:bg-amber-500/10 dark:text-amber-300 dark:ring-amber-500/25',
    dot: 'bg-amber-600 dark:bg-amber-400',
    chartColor: '#D97706',
    iconBg: 'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300',
    columnHeader: 'border-t-amber-500 dark:border-t-amber-400',
  },
  Selected: {
    badge:
      'bg-emerald-50 text-emerald-700 ring-emerald-200/80 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/25',
    dot: 'bg-emerald-600 dark:bg-emerald-400',
    chartColor: '#16A34A',
    iconBg: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300',
    columnHeader: 'border-t-emerald-600 dark:border-t-emerald-400',
  },
  Rejected: {
    badge:
      'bg-red-50 text-red-700 ring-red-200/80 dark:bg-red-500/10 dark:text-red-300 dark:ring-red-500/25',
    dot: 'bg-red-600 dark:bg-red-400',
    chartColor: '#DC2626',
    iconBg: 'bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300',
    columnHeader: 'border-t-red-500 dark:border-t-red-400',
  },
};
