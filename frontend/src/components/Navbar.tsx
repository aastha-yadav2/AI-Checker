import type React from 'react';
import { Menu, Bell, Search, Sparkles, Sun, Moon } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';

const Navbar: React.FC = () => {
  const { toggleSidebar } = useAppContext();
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 glass border-b ${isDark ? 'border-white/5' : 'border-surface-200/80'}`}>
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">
        {/* Left section */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleSidebar}
            className={`p-2 rounded-lg transition-all duration-200 lg:hidden ${
              isDark ? 'text-surface-200 hover:text-white hover:bg-white/5' : 'text-surface-500 hover:text-surface-800 hover:bg-surface-100'
            }`}
            aria-label="Toggle sidebar"
          >
            <Menu size={20} />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center shadow-lg shadow-primary-600/20">
              <Sparkles size={18} className="text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold tracking-tight">
                <span className="gradient-text">TalentSense</span>
                <span className={`font-light ml-1 ${isDark ? 'text-surface-200' : 'text-surface-500'}`}>AI</span>
              </h1>
            </div>
          </div>
        </div>

        {/* Center — Search Bar */}
        <div className="hidden md:flex items-center flex-1 max-w-xl mx-8">
          <div className="relative w-full group">
            <Search
              size={16}
              className={`absolute left-3 top-1/2 -translate-y-1/2 transition-colors ${
                isDark ? 'text-surface-200 group-focus-within:text-primary-400' : 'text-surface-400 group-focus-within:text-primary-500'
              }`}
            />
            <input
              type="text"
              placeholder="Search candidates, jobs, reports..."
              className={`w-full pl-10 pr-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:border-primary-500/40 focus:ring-1 focus:ring-primary-500/20 transition-all duration-300 th-input ${
                isDark ? 'placeholder:text-surface-700' : 'placeholder:text-surface-400'
              }`}
            />
            <kbd className={`absolute right-3 top-1/2 -translate-y-1/2 px-2 py-0.5 text-[10px] font-mono rounded border ${
              isDark ? 'text-surface-700 bg-surface-800 border-white/5' : 'text-surface-400 bg-surface-100 border-surface-200'
            }`}>
              ⌘K
            </kbd>
          </div>
        </div>

        {/* Right section */}
        <div className="flex items-center gap-1.5">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className={`p-2.5 rounded-xl transition-all duration-200 ${
              isDark ? 'text-surface-200 hover:text-amber-400 hover:bg-white/5' : 'text-surface-500 hover:text-primary-600 hover:bg-surface-100'
            }`}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Notifications */}
          <button
            className={`relative p-2.5 rounded-xl transition-all duration-200 ${
              isDark ? 'text-surface-200 hover:text-white hover:bg-white/5' : 'text-surface-500 hover:text-surface-800 hover:bg-surface-100'
            }`}
            aria-label="Notifications"
          >
            <Bell size={18} />
            <span className={`absolute top-1.5 right-1.5 w-2 h-2 bg-primary-500 rounded-full ring-2 ${isDark ? 'ring-surface-950' : 'ring-white'}`} />
          </button>

          <div className={`w-px h-6 mx-1 ${isDark ? 'bg-white/5' : 'bg-surface-200'}`} />

          {/* User avatar */}
          <button className={`flex items-center gap-3 p-1.5 pr-3 rounded-xl transition-all duration-200 ${
            isDark ? 'hover:bg-white/5' : 'hover:bg-surface-100'
          }`}>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-500 to-primary-600 flex items-center justify-center text-sm font-semibold text-white">
              R
            </div>
            <span className={`hidden sm:block text-sm font-medium ${isDark ? 'text-surface-200' : 'text-surface-600'}`}>
              Recruiter
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
