import type React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Users,
  Trophy,
  BarChart3,
  Settings,
  ChevronLeft,
  Zap,
  Brain,
  FileSpreadsheet,
  Activity,
  Scale
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';
import { cn } from '../utils/helpers';

interface SidebarItem {
  label: string;
  path: string;
  icon: React.ReactNode;
  badge?: string;
}

const mainNavItems: SidebarItem[] = [
  { label: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
  { label: 'Job Descriptions', path: '/jobs', icon: <FileText size={20} /> },
  { label: 'Candidates', path: '/candidates', icon: <Users size={20} />, badge: 'New' },
  { label: 'Rankings', path: '/rankings', icon: <Trophy size={20} /> },
  { label: 'Compare', path: '/compare', icon: <Scale size={20} /> },
  { label: 'Insights', path: '/insights', icon: <Activity size={20} /> },
  { label: 'Submission', path: '/submission', icon: <FileSpreadsheet size={20} />, badge: 'Final' },
  { label: 'Semantic Search', path: '/semantic-search', icon: <Brain size={20} /> },
  { label: 'Analytics', path: '/analytics', icon: <BarChart3 size={20} /> },
];

const bottomNavItems: SidebarItem[] = [
  { label: 'Settings', path: '/settings', icon: <Settings size={20} /> },
];

const Sidebar: React.FC = () => {
  const { sidebarCollapsed, toggleSidebar } = useAppContext();
  const { isDark } = useTheme();
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/dashboard') return location.pathname === '/dashboard';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Mobile overlay */}
      {!sidebarCollapsed && (
        <div
          className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed top-16 left-0 z-40 h-[calc(100vh-4rem)] flex flex-col border-r transition-all duration-300 ease-in-out sidebar-bg',
          isDark ? 'border-white/5' : 'border-surface-200',
          sidebarCollapsed ? 'w-[70px]' : 'w-64',
          'max-lg:-translate-x-full max-lg:data-[open=true]:translate-x-0'
        )}
        data-open={!sidebarCollapsed}
      >
        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          <div className={cn('mb-3 px-3', sidebarCollapsed && 'px-0 text-center')}>
            <p className={`text-[10px] uppercase tracking-widest font-semibold ${isDark ? 'text-surface-700' : 'text-surface-400'}`}>
              {sidebarCollapsed ? '•••' : 'Main Menu'}
            </p>
          </div>

          {mainNavItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => {
                if (window.innerWidth < 1024) toggleSidebar();
              }}
              className={cn(
                'group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                isActive(item.path)
                  ? isDark
                    ? 'bg-primary-600/15 text-primary-400 shadow-sm shadow-primary-600/5'
                    : 'bg-primary-50 text-primary-600 shadow-sm shadow-primary-100'
                  : isDark
                  ? 'text-surface-200 hover:text-white hover:bg-white/5'
                  : 'text-surface-500 hover:text-surface-800 hover:bg-surface-100',
                sidebarCollapsed && 'justify-center px-2'
              )}
            >
              <span
                className={cn(
                  'flex-shrink-0 transition-transform duration-200',
                  isActive(item.path) && 'scale-110',
                  'group-hover:scale-110'
                )}
              >
                {item.icon}
              </span>
              {!sidebarCollapsed && (
                <span className="flex-1 truncate">{item.label}</span>
              )}
              {!sidebarCollapsed && item.badge && (
                <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded-full bg-accent-600/20 text-accent-400">
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* AI Status Card */}
        {!sidebarCollapsed && (
          <div className="px-3 pb-3">
            <div className={`p-3 rounded-xl border ${
              isDark
                ? 'bg-gradient-to-br from-primary-900/40 to-accent-900/20 border-primary-700/20'
                : 'bg-gradient-to-br from-primary-50 to-accent-50 border-primary-200/50'
            }`}>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded-md gradient-primary flex items-center justify-center">
                  <Zap size={14} className="text-white" />
                </div>
                <span className={`text-xs font-semibold ${isDark ? 'text-primary-300' : 'text-primary-600'}`}>
                  AI Engine
                </span>
              </div>
              <p className={`text-[11px] leading-relaxed ${isDark ? 'text-surface-200' : 'text-surface-500'}`}>
                Gemini-powered semantic matching ready to analyze candidates.
              </p>
              <div className="mt-2 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] text-emerald-500 font-medium">System Ready</span>
              </div>
            </div>
          </div>
        )}

        {/* Bottom navigation */}
        <div className={`px-3 pb-3 space-y-1 border-t pt-3 ${isDark ? 'border-white/5' : 'border-surface-200'}`}>
          {bottomNavItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={cn(
                'group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                isActive(item.path)
                  ? isDark ? 'bg-primary-600/15 text-primary-400' : 'bg-primary-50 text-primary-600'
                  : isDark ? 'text-surface-200 hover:text-white hover:bg-white/5' : 'text-surface-500 hover:text-surface-800 hover:bg-surface-100',
                sidebarCollapsed && 'justify-center px-2'
              )}
            >
              <span className="flex-shrink-0">{item.icon}</span>
              {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
            </NavLink>
          ))}

          {/* Collapse toggle — desktop only */}
          <button
            onClick={toggleSidebar}
            className={cn(
              'hidden lg:flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
              isDark ? 'text-surface-200 hover:text-white hover:bg-white/5' : 'text-surface-500 hover:text-surface-800 hover:bg-surface-100',
              sidebarCollapsed && 'justify-center px-2'
            )}
          >
            <ChevronLeft
              size={20}
              className={cn(
                'transition-transform duration-300',
                sidebarCollapsed && 'rotate-180'
              )}
            />
            {!sidebarCollapsed && <span>Collapse</span>}
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
