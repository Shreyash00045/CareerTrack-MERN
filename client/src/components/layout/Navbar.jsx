import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Bell,
  CalendarClock,
  ChevronDown,
  LogOut,
  Menu,
  Moon,
  Plus,
  Search,
  Settings,
  Sun,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import {
  formatCurrentDate,
  formatDateTime,
  getGreeting,
  getInitials,
} from '../../utils/formatters';

const ROUTE_SUBTITLES = {
  '/overview': 'Here is your application activity and pipeline health.',
  '/applications': 'Search, sort, and manage every role in your workspace.',
  '/pipeline': 'Move applications across stages as you progress.',
  '/interviews': 'Keep track of upcoming rounds, meeting links, and prep notes.',
  '/insights': 'Conversion metrics and trends calculated from your applications.',
  '/settings': 'Manage your profile, theme preference, and account security.',
};

export default function Navbar({
  user,
  interviews,
  onOpenSidebar,
  onAddApplication,
  onLogout,
}) {
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const [searchValue, setSearchValue] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const notifRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(e) {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const upcomingInterviews = (interviews || [])
    .filter((item) => item.status === 'Upcoming')
    .slice(0, 5);

  const firstName = user?.name?.trim().split(/\s+/)[0] || 'there';
  const subtitle =
    ROUTE_SUBTITLES[location.pathname] ||
    'Track and organize your job applications in one place.';

  function handleSearchSubmit(e) {
    e.preventDefault();
    const trimmed = searchValue.trim();
    if (trimmed) {
      navigate(`/applications?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/applications');
    }
  }

  return (
    <header className="sticky top-0 z-30 border-b border-[#E8EAF0] bg-white/95 backdrop-blur-sm dark:border-[#262A36] dark:bg-[#161922]/95">
      <div className="flex min-h-16 flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Left: Mobile Menu + Greeting & Date */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenSidebar}
            aria-label="Open navigation menu"
            className="rounded-md border border-[#E8EAF0] p-2 text-[#737987] hover:bg-[#F7F8FA] hover:text-[#171923] lg:hidden dark:border-[#262A36] dark:text-[#9CA3AF] dark:hover:bg-[#1C202B] dark:hover:text-white"
          >
            <Menu className="h-4 w-4" />
          </button>

          <div>
            <div className="flex flex-wrap items-baseline gap-x-2.5">
              <h1 className="text-sm font-semibold tracking-tight text-[#171923] sm:text-base dark:text-[#F3F4F6]">
                {getGreeting()}, {firstName}
              </h1>
              <span className="hidden text-xs text-[#737987] sm:inline dark:text-[#9CA3AF]">
                {formatCurrentDate()}
              </span>
            </div>
            <p className="hidden text-xs text-[#737987] md:block dark:text-[#9CA3AF]">
              {subtitle}
            </p>
          </div>
        </div>

        {/* Right: Quick Search, Notifications, Theme, Profile, CTA */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <form onSubmit={handleSearchSubmit} className="relative hidden md:block">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#737987] dark:text-[#9CA3AF]" />
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search applications..."
              aria-label="Quick search applications"
              className="w-48 rounded-md border border-[#E8EAF0] bg-[#F7F8FA] py-1.5 pr-3 pl-8 text-xs text-[#171923] placeholder-[#737987] transition-all focus:w-64 focus:border-[#6658E8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6658E8]/15 dark:border-[#262A36] dark:bg-[#0F1117] dark:text-[#F3F4F6] dark:placeholder-[#9CA3AF] dark:focus:border-[#7B6EF6] dark:focus:bg-[#161922]"
            />
          </form>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Light mode' : 'Dark mode'}
            className="rounded-md border border-[#E8EAF0] bg-white p-2 text-[#737987] transition-colors hover:bg-[#F7F8FA] hover:text-[#171923] dark:border-[#262A36] dark:bg-[#161922] dark:text-[#9CA3AF] dark:hover:bg-[#1C202B] dark:hover:text-[#F3F4F6]"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Notifications Popover */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => {
                setNotifOpen((prev) => !prev);
                setProfileOpen(false);
              }}
              aria-label="View upcoming interview notifications"
              className="relative rounded-md border border-[#E8EAF0] bg-white p-2 text-[#737987] transition-colors hover:bg-[#F7F8FA] hover:text-[#171923] dark:border-[#262A36] dark:bg-[#161922] dark:text-[#9CA3AF] dark:hover:bg-[#1C202B] dark:hover:text-[#F3F4F6]"
            >
              <Bell className="h-4 w-4" />
              {upcomingInterviews.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#6658E8] px-1 text-[10px] font-semibold text-white dark:bg-[#7B6EF6]">
                  {upcomingInterviews.length}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 rounded-lg border border-[#E8EAF0] bg-white shadow-lg dark:border-[#262A36] dark:bg-[#161922]">
                <div className="flex items-center justify-between border-b border-[#E8EAF0] px-4 py-2.5 dark:border-[#262A36]">
                  <span className="text-xs font-semibold text-[#171923] dark:text-[#F3F4F6]">
                    Upcoming Interviews
                  </span>
                  <Link
                    to="/interviews"
                    onClick={() => setNotifOpen(false)}
                    className="text-xs font-medium text-[#6658E8] hover:underline dark:text-[#7B6EF6]"
                  >
                    View all
                  </Link>
                </div>
                {upcomingInterviews.length === 0 ? (
                  <div className="px-4 py-6 text-center text-xs text-[#737987] dark:text-[#9CA3AF]">
                    No upcoming interviews scheduled right now.
                  </div>
                ) : (
                  <ul className="divide-y divide-[#E8EAF0] dark:divide-[#262A36]">
                    {upcomingInterviews.map((item) => (
                      <li key={item._id}>
                        <Link
                          to="/interviews"
                          onClick={() => setNotifOpen(false)}
                          className="flex items-start gap-2.5 px-4 py-2.5 transition-colors hover:bg-[#F7F8FA] dark:hover:bg-[#1C202B]"
                        >
                          <CalendarClock className="mt-0.5 h-4 w-4 shrink-0 text-[#6658E8] dark:text-[#7B6EF6]" />
                          <div className="min-w-0">
                            <p className="truncate text-xs font-medium text-[#171923] dark:text-[#F3F4F6]">
                              {item.company} — {item.round}
                            </p>
                            <p className="truncate text-[11px] text-[#737987] dark:text-[#9CA3AF]">
                              {formatDateTime(item.interviewDate)}
                            </p>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Profile Menu */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => {
                setProfileOpen((prev) => !prev);
                setNotifOpen(false);
              }}
              aria-label="Open profile menu"
              className="flex items-center gap-1.5 rounded-md border border-[#E8EAF0] bg-white py-1 pr-2 pl-1.5 text-xs font-medium text-[#171923] transition-colors hover:bg-[#F7F8FA] dark:border-[#262A36] dark:bg-[#161922] dark:text-[#F3F4F6] dark:hover:bg-[#1C202B]"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#6658E8]/15 text-[11px] font-semibold text-[#6658E8] dark:bg-[#7B6EF6]/20 dark:text-[#A59CF9]">
                {getInitials(user?.name, 'U')}
              </span>
              <span className="hidden max-w-24 truncate sm:inline">{firstName}</span>
              <ChevronDown className="h-3.5 w-3.5 text-[#737987] dark:text-[#9CA3AF]" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-lg border border-[#E8EAF0] bg-white py-1 shadow-lg dark:border-[#262A36] dark:bg-[#161922]">
                <div className="border-b border-[#E8EAF0] px-3.5 py-2.5 dark:border-[#262A36]">
                  <p className="truncate text-xs font-semibold text-[#171923] dark:text-[#F3F4F6]">
                    {user?.name}
                  </p>
                  <p className="truncate text-[11px] text-[#737987] dark:text-[#9CA3AF]">
                    {user?.email}
                  </p>
                </div>
                <Link
                  to="/settings"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#171923] hover:bg-[#F7F8FA] dark:text-[#F3F4F6] dark:hover:bg-[#1C202B]"
                >
                  <Settings className="h-3.5 w-3.5 text-[#737987] dark:text-[#9CA3AF]" />
                  Profile & Settings
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    onLogout();
                  }}
                  className="flex w-full items-center gap-2 px-3.5 py-2 text-left text-xs font-medium text-red-600 hover:bg-red-50/70 dark:text-red-400 dark:hover:bg-red-500/10"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign out
                </button>
              </div>
            )}
          </div>

          {/* Primary Add Application CTA */}
          <button
            type="button"
            onClick={onAddApplication}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#6658E8] px-3 py-1.5 text-xs font-medium text-white shadow-xs transition-colors hover:bg-[#5647D6] focus:outline-none focus:ring-2 focus:ring-[#6658E8]/40 dark:bg-[#7B6EF6] dark:hover:bg-[#6A5CE6]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Add Application</span>
            <span className="sm:hidden">Add</span>
          </button>
        </div>
      </div>
    </header>
  );
}
