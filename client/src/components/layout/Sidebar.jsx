import { NavLink } from 'react-router-dom';
import {
  BarChart3,
  BriefcaseBusiness,
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  Kanban,
  LayoutDashboard,
  LogOut,
  Settings,
  X,
} from 'lucide-react';
import { getInitials } from '../../utils/formatters';

export default function Sidebar({
  user,
  appStats,
  interviewStats,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  onLogout,
}) {
  const navItems = [
    { to: '/overview', label: 'Overview', icon: LayoutDashboard },
    {
      to: '/applications',
      label: 'Applications',
      icon: BriefcaseBusiness,
      badge: appStats?.total || 0,
    },
    { to: '/pipeline', label: 'Pipeline', icon: Kanban },
    {
      to: '/interviews',
      label: 'Interviews',
      icon: CalendarClock,
      badge: interviewStats?.Upcoming || 0,
    },
    { to: '/insights', label: 'Insights', icon: BarChart3 },
    { to: '/settings', label: 'Settings', icon: Settings },
  ];

  const renderSidebarBody = (isMobileDrawer = false) => {
    const isCollapsed = !isMobileDrawer && collapsed;

    return (
      <div className="flex h-full flex-col border-r border-[#E8EAF0] bg-white dark:border-[#262A36] dark:bg-[#161922]">
        {/* Brand Row */}
        <div
          className={`flex h-16 shrink-0 items-center border-b border-[#E8EAF0] dark:border-[#262A36] ${
            isCollapsed ? 'justify-center px-2' : 'justify-between px-4'
          }`}
        >
          <NavLink
            to="/overview"
            onClick={onCloseMobile}
            className="flex items-center gap-2.5 focus:outline-none"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#6658E8] text-white shadow-xs dark:bg-[#7B6EF6]">
              <BriefcaseBusiness className="h-4 w-4" />
            </div>
            {!isCollapsed && (
              <div className="leading-tight">
                <span className="block text-sm font-semibold tracking-tight text-[#171923] dark:text-[#F3F4F6]">
                  CareerTrack
                </span>
                <span className="block text-[11px] font-medium text-[#737987] dark:text-[#9CA3AF]">
                  Workspace
                </span>
              </div>
            )}
          </NavLink>

          {isMobileDrawer ? (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation menu"
              className="rounded-md p-1.5 text-[#737987] hover:bg-[#F7F8FA] hover:text-[#171923] dark:text-[#9CA3AF] dark:hover:bg-[#1C202B] dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          ) : (
            !isCollapsed && (
              <button
                type="button"
                onClick={onToggleCollapse}
                aria-label="Collapse sidebar"
                title="Collapse sidebar"
                className="rounded-md p-1.5 text-[#737987] transition-colors hover:bg-[#F7F8FA] hover:text-[#171923] dark:text-[#9CA3AF] dark:hover:bg-[#1C202B] dark:hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
            )
          )}
        </div>

        {/* Navigation Links */}
        <nav aria-label="Primary navigation" className="flex-1 space-y-1 overflow-y-auto px-2.5 py-4">
          {!isCollapsed && (
            <p className="px-2.5 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#737987] dark:text-[#9CA3AF]">
              Menu
            </p>
          )}
          {navItems.map(({ to, label, icon: Icon, badge }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onCloseMobile}
              title={isCollapsed ? label : undefined}
              className={({ isActive }) =>
                `group relative flex items-center rounded-md text-sm font-medium transition-colors ${
                  isCollapsed ? 'justify-center px-2 py-2.5' : 'justify-between px-3 py-2'
                } ${
                  isActive
                    ? 'bg-[#6658E8]/10 text-[#5647D6] dark:bg-[#7B6EF6]/15 dark:text-[#A59CF9]'
                    : 'text-[#737987] hover:bg-[#F7F8FA] hover:text-[#171923] dark:text-[#9CA3AF] dark:hover:bg-[#1C202B] dark:hover:text-[#F3F4F6]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 bottom-1.5 left-0 w-0.5 rounded-r bg-[#6658E8] dark:bg-[#7B6EF6]"
                    />
                  )}
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 shrink-0 stroke-[1.75]" />
                    {!isCollapsed && <span>{label}</span>}
                  </span>
                  {!isCollapsed && badge > 0 && (
                    <span
                      className={`tabular-nums rounded-full px-2 py-0.5 text-[11px] font-medium ${
                        isActive
                          ? 'bg-[#6658E8]/15 text-[#5647D6] dark:bg-[#7B6EF6]/25 dark:text-[#C5BFFC]'
                          : 'bg-[#F7F8FA] text-[#737987] dark:bg-[#1C202B] dark:text-[#9CA3AF]'
                      }`}
                    >
                      {badge}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Expand Button when collapsed */}
        {isCollapsed && (
          <div className="flex justify-center border-t border-[#E8EAF0] py-2.5 dark:border-[#262A36]">
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Expand sidebar"
              title="Expand sidebar"
              className="rounded-md p-2 text-[#737987] transition-colors hover:bg-[#F7F8FA] hover:text-[#171923] dark:text-[#9CA3AF] dark:hover:bg-[#1C202B] dark:hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* User Footer */}
        <div className="border-t border-[#E8EAF0] p-3 dark:border-[#262A36]">
          {isCollapsed ? (
            <button
              type="button"
              onClick={onLogout}
              title="Sign out"
              aria-label="Sign out"
              className="flex w-full items-center justify-center rounded-md p-2 text-[#737987] transition-colors hover:bg-[#F7F8FA] hover:text-red-600 dark:text-[#9CA3AF] dark:hover:bg-[#1C202B] dark:hover:text-red-400"
            >
              <LogOut className="h-4 w-4" />
            </button>
          ) : (
            <div className="flex items-center justify-between gap-2 rounded-md bg-[#F7F8FA] p-2 dark:bg-[#1C202B]">
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#6658E8]/15 text-xs font-semibold text-[#6658E8] dark:bg-[#7B6EF6]/20 dark:text-[#A59CF9]">
                  {getInitials(user?.name, 'U')}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-[#171923] dark:text-[#F3F4F6]">
                    {user?.name}
                  </p>
                  <p className="truncate text-[11px] text-[#737987] dark:text-[#9CA3AF]">
                    {user?.email}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onLogout}
                title="Sign out"
                aria-label="Sign out"
                className="shrink-0 rounded-md p-1.5 text-[#737987] transition-colors hover:bg-white hover:text-red-600 dark:text-[#9CA3AF] dark:hover:bg-[#262A36] dark:hover:text-red-400"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden shrink-0 transition-[width] duration-200 lg:block ${
          collapsed ? 'w-[68px]' : 'w-60'
        }`}
      >
        <div className="sticky top-0 h-screen">{renderSidebarBody(false)}</div>
      </aside>

      {/* Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-50 w-64 max-w-[85vw] shadow-xl">
            {renderSidebarBody(true)}
          </aside>
        </div>
      )}
    </>
  );
}
