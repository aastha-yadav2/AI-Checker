import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, GitBranch, BookOpen, Menu, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function LandingNavbar() {
  const { isDark } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 border-b ${
        scrolled || mobileOpen
          ? `py-3 shadow-sm backdrop-blur-md ${isDark ? 'bg-surface-950/80 border-white/10' : 'bg-white/90 border-surface-200'}`
          : 'py-5 bg-transparent border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8 flex items-center justify-between">
        
        {/* Left Side: Logo */}
        <Link to="/" className="flex items-center gap-3 group relative z-10">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-500 flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-shadow">
            <Sparkles size={16} className="text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight">
            TalentSense<span className={`font-light ${isDark ? 'text-surface-300' : 'text-surface-500'}`}>AI</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium">
          <a href="#features" className={`transition-colors ${isDark ? 'text-surface-300 hover:text-white' : 'text-surface-600 hover:text-surface-900'}`}>Features</a>
          <a href="#workflow" className={`transition-colors ${isDark ? 'text-surface-300 hover:text-white' : 'text-surface-600 hover:text-surface-900'}`}>Workflow</a>
          <a href="#architecture" className={`transition-colors ${isDark ? 'text-surface-300 hover:text-white' : 'text-surface-600 hover:text-surface-900'}`}>Architecture</a>
          <a href="#about" className={`transition-colors ${isDark ? 'text-surface-300 hover:text-white' : 'text-surface-600 hover:text-surface-900'}`}>About</a>
        </nav>

        {/* Right Side */}
        <div className="hidden lg:flex items-center gap-5">
          <a href="https://github.com" target="_blank" rel="noreferrer" className={`flex items-center gap-2 text-sm font-medium transition-colors ${isDark ? 'text-surface-300 hover:text-white' : 'text-surface-600 hover:text-surface-900'}`}>
            <GitBranch size={18} />
            <span>GitHub</span>
          </a>

          <Link 
            to="/dashboard"
            className="group flex items-center gap-2 bg-surface-900 dark:bg-white text-white dark:text-surface-900 px-6 py-3 rounded-full text-sm font-semibold hover:scale-105 transition-transform shadow-md"
          >
            Get Started
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden p-2 relative z-10"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className={`lg:hidden absolute top-full left-0 right-0 border-b shadow-lg p-6 flex flex-col gap-4 ${isDark ? 'bg-surface-950 border-white/10' : 'bg-white border-surface-200'}`}>
          <a href="#features" onClick={() => setMobileOpen(false)} className="px-4 py-2 font-medium">Features</a>
          <a href="#workflow" onClick={() => setMobileOpen(false)} className="px-4 py-2 font-medium">Workflow</a>
          <a href="#architecture" onClick={() => setMobileOpen(false)} className="px-4 py-2 font-medium">Architecture</a>
          <a href="#about" onClick={() => setMobileOpen(false)} className="px-4 py-2 font-medium">About</a>
          <div className="h-px bg-surface-200 dark:bg-white/10 my-2" />
          <Link 
            to="/dashboard"
            className="flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-4 rounded-xl font-semibold"
          >
            Get Started <ArrowRight size={16} />
          </Link>
        </div>
      )}
    </header>
  );
}
