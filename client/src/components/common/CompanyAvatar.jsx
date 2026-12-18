import { getInitials } from '../../utils/formatters';

const AVATAR_TONES = [
  'bg-indigo-50 text-[#5647D6] ring-indigo-200/70 dark:bg-indigo-500/15 dark:text-indigo-300 dark:ring-indigo-500/30',
  'bg-slate-100 text-slate-700 ring-slate-200/80 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700',
  'bg-emerald-50 text-emerald-700 ring-emerald-200/70 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/30',
  'bg-amber-50 text-amber-700 ring-amber-200/70 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-500/30',
  'bg-sky-50 text-sky-700 ring-sky-200/70 dark:bg-sky-500/15 dark:text-sky-300 dark:ring-sky-500/30',
];

function getToneIndex(name = '') {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash) % AVATAR_TONES.length;
}

export default function CompanyAvatar({ company, size = 'md' }) {
  const tone = AVATAR_TONES[getToneIndex(company)];
  const sizeClass =
    size === 'sm' ? 'h-7 w-7 text-[11px]' : size === 'lg' ? 'h-10 w-10 text-xs' : 'h-8 w-8 text-xs';

  return (
    <div
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-md font-semibold ring-1 ring-inset ${sizeClass} ${tone}`}
    >
      {getInitials(company, '?')}
    </div>
  );
}
