
import React, { useState, useEffect, useRef } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Box, 
  Sparkles, 
  Calculator, 
  Library, 
  Settings, 
  Menu, 
  X, 
  Bell, 
  Search, 
  Plus, 
  ArrowRight, 
  MonitorPlay, 
  Sun, 
  Moon, 
  Mail, 
  MapPin, 
  Linkedin, 
  Instagram, 
  Twitter, 
  Facebook, 
  Phone,
  Layout as LayoutIcon,
  LogOut,
  User as UserIcon,
  CreditCard,
  MessageSquare,
  Shield
} from 'lucide-react';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import ProjectEditor from './pages/ProjectEditor';
import AIGeneration from './pages/AIGeneration';
import AIFitOutStudio from './pages/AIFitOutStudio';
import LayoutGenerator from './pages/LayoutGenerator';
import CostEstimation from './pages/CostEstimation';
import MaterialLibrary from './pages/MaterialLibrary';
import SettingsPage from './pages/Settings';

const SidebarItem = ({ icon: Icon, label, path, active, collapsed }: { icon: any, label: string, path: string, active: boolean, collapsed: boolean }) => (
  <Link 
    to={path} 
    className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group relative ${
      active 
        ? 'bg-[#FBBF24] text-black shadow-lg shadow-amber-500/20' 
        : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'
    } ${collapsed ? 'justify-center px-2' : ''}`}
  >
    <Icon size={20} className="shrink-0" />
    {!collapsed && <span className="font-semibold whitespace-nowrap overflow-hidden animate-in fade-in slide-in-from-left-2">{label}</span>}
    {collapsed && (
      <div className="absolute left-full ml-4 px-2 py-1 bg-slate-900 text-white text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-[100] shadow-xl border border-white/10">
        {label}
      </div>
    )}
  </Link>
);

const Navbar = () => {
  const [isDark, setIsDark] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const notificationRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const theme = localStorage.getItem('theme');
    if (theme === 'light') {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    } else {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }

    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleTheme = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    if (newDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const notifications = [
    { id: 1, text: 'BIM Export for Addis Tower HQ completed.', time: '2m ago', type: 'success' },
    { id: 2, text: 'New comment from Sarah on Bole Residential.', time: '15m ago', type: 'message' },
    { id: 3, text: 'AI Rendering limit reached (80%).', time: '1h ago', type: 'warning' },
  ];

  return (
    <header className="h-16 border-b border-slate-200 dark:border-white/5 bg-white/80 dark:bg-black/80 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-40 transition-colors duration-300 scrollbar-hide">
      <div className="flex items-center space-x-4 flex-1">
        <div className="relative w-64 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 group-focus-within:text-amber-500 transition-colors" size={18} />
          <input 
            type="text" 
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="Search projects..." 
            className="w-full bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-full py-2 pl-10 pr-4 text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-amber-500/50 outline-none transition-all"
          />
        </div>
      </div>
      <div className="flex items-center space-x-3">
        <button 
          onClick={toggleTheme}
          className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 rounded-full transition-all hover:text-amber-500 dark:hover:text-amber-400"
          title={isDark ? "Switch to Day Mode" : "Switch to Night Mode"}
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <div className="relative" ref={notificationRef}>
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className={`relative p-2 rounded-full transition-colors ${showNotifications ? 'bg-amber-500/10 text-amber-500' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5'}`}
          >
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-amber-500 rounded-full border-2 border-white dark:border-black"></span>
          </button>
          
          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-2xl shadow-2xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200 scrollbar-hide">
              <div className="p-4 border-b border-slate-100 dark:border-white/5 flex justify-between items-center">
                <h3 className="font-bold text-sm dark:text-white">Notifications</h3>
                <span className="text-[10px] font-black uppercase tracking-widest text-amber-500">3 New</span>
              </div>
              <div className="max-h-96 overflow-y-auto scrollbar-hide">
                {notifications.map(n => (
                  <div key={n.id} className="p-4 border-b border-slate-50 dark:border-white/5 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors cursor-pointer group">
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1 group-hover:text-amber-500 transition-colors">{n.text}</p>
                    <p className="text-[10px] text-slate-400 font-medium">{n.time}</p>
                  </div>
                ))}
              </div>
              <button className="w-full py-3 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors bg-slate-50/50 dark:bg-black/20">
                View All Notifications
              </button>
            </div>
          )}
        </div>
        
        <div className="relative ml-3" ref={userMenuRef}>
          <button 
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center space-x-3 pl-4 border-l border-slate-200 dark:border-white/10 group"
          >
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-slate-900 dark:text-white leading-tight group-hover:text-amber-500 transition-colors">Yonas Mekonnen</p>
              <p className="text-xs text-slate-500">Lead Architect</p>
            </div>
            <img src="https://picsum.photos/seed/user/40/40" alt="Profile" className="w-10 h-10 rounded-full ring-2 ring-slate-200 dark:ring-white/10 shadow-sm group-hover:ring-amber-500 transition-all" />
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-3 w-56 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-2xl shadow-2xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200 scrollbar-hide">
              <div className="p-2">
                <Link to="/settings" onClick={() => setShowUserMenu(false)} className="flex items-center space-x-3 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white transition-all">
                  <UserIcon size={18} />
                  <span>Profile Settings</span>
                </Link>
                <Link to="/costs" onClick={() => setShowUserMenu(false)} className="flex items-center space-x-3 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white transition-all">
                  <CreditCard size={18} />
                  <span>Subscription</span>
                </Link>
                <div className="h-px bg-slate-100 dark:bg-white/5 my-2 mx-2"></div>
                <button className="w-full flex items-center space-x-3 px-4 py-2.5 rounded-xl text-sm font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-all">
                  <LogOut size={18} />
                  <span>Log Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

const LogoEmblem = () => (
  <div className="w-10 h-10 flex items-center justify-center shrink-0">
    <svg viewBox="0 0 100 110" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M25 45 C25 10, 85 10, 85 45 V95 L75 88" stroke="#FBBF24" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M48 28 V95" stroke="#FBBF24" strokeWidth="7" strokeLinecap="round" />
      <path d="M48 58 H70" stroke="#FBBF24" strokeWidth="7" strokeLinecap="round" />
    </svg>
  </div>
);

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const [sidebarMode, setSidebarMode] = useState<'expanded' | 'collapsed' | 'hidden'>('expanded');
  const [lastActiveMode, setLastActiveMode] = useState<'expanded' | 'collapsed'>('expanded');
  const clickTimer = useRef<any>(null);

  useEffect(() => {
    if (sidebarMode !== 'hidden') {
      setLastActiveMode(sidebarMode);
    }
  }, [sidebarMode]);

  const handleToggle = () => {
    if (clickTimer.current) {
      // Double Click: COMPLETELY HIDE
      clearTimeout(clickTimer.current);
      clickTimer.current = null;
      setSidebarMode(prev => prev === 'hidden' ? lastActiveMode : 'hidden');
    } else {
      // Single Click Timer
      clickTimer.current = setTimeout(() => {
        clickTimer.current = null;
        setSidebarMode(prev => {
          if (prev === 'hidden') return lastActiveMode;
          return prev === 'expanded' ? 'collapsed' : 'expanded';
        });
      }, 300); // 300ms is standard for double click detection
    }
  };

  if (location.pathname === '/') return <>{children}</>;

  const sidebarWidthClass = 
    sidebarMode === 'expanded' ? 'w-72' : 
    sidebarMode === 'collapsed' ? 'w-24' : 
    'w-0 overflow-hidden border-none';
    
  const mainMarginClass = 
    sidebarMode === 'expanded' ? 'ml-72' : 
    sidebarMode === 'collapsed' ? 'ml-24' : 
    'ml-0';

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-[#050505] transition-colors duration-300 relative overflow-x-hidden scrollbar-hide">
      {sidebarMode === 'hidden' && (
        <button 
          onClick={handleToggle}
          className="fixed top-4 left-4 z-[60] p-2.5 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200 dark:border-white/10 rounded-xl text-slate-500 hover:text-amber-500 shadow-2xl transition-all animate-in fade-in zoom-in-95"
          title="Restore Sidebar"
        >
          <Menu size={20} />
        </button>
      )}

      <aside className={`${sidebarWidthClass} bg-white dark:bg-black text-slate-900 dark:text-white transition-all duration-300 flex flex-col fixed inset-y-0 z-50 border-r border-slate-200 dark:border-white/5 shadow-2xl overflow-hidden scrollbar-hide`}>
        <div className={`p-6 flex items-center transition-all scrollbar-hide overflow-x-hidden relative ${sidebarMode === 'collapsed' ? 'justify-center' : 'justify-between'}`}>
          <Link to="/dashboard" className={`flex items-center space-x-3 group transition-all overflow-hidden ${sidebarMode === 'collapsed' ? 'w-10' : 'w-auto'}`}>
            <LogoEmblem />
            {sidebarMode === 'expanded' && (
              <div className="flex flex-col items-start overflow-hidden whitespace-nowrap animate-in fade-in slide-in-from-left-2">
                <div className="brand-text text-lg font-black leading-none transition-colors">
                  <span className="text-slate-900 dark:text-white">Addis</span> <span className="brand-fitout">Fitout</span>
                </div>
                <span className="font-script text-sm text-slate-500 leading-none mt-1">Interior Decoration</span>
              </div>
            )}
          </Link>
          
          <button 
            onClick={handleToggle} 
            className={`p-2 text-slate-400 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-white/5 rounded-xl transition-all bg-transparent shrink-0 focus:outline-none ${sidebarMode === 'collapsed' ? 'hidden' : 'block'}`}
            title="Single click: Collapse | Double click: Hide"
          >
            <Menu size={20} />
          </button>
          
          {sidebarMode === 'collapsed' && (
            <button 
              onClick={handleToggle}
              className="absolute inset-0 bg-transparent z-10 flex items-center justify-center text-slate-400 hover:text-amber-500 transition-colors focus:outline-none"
              title="Single click: Expand | Double click: Hide"
            >
              <Menu size={20} />
            </button>
          )}
        </div>

        <nav className="flex-1 px-4 py-8 space-y-1.5 overflow-y-auto overflow-x-hidden scrollbar-hide">
          <SidebarItem icon={LayoutDashboard} label="Dashboard" path="/dashboard" active={location.pathname === '/dashboard'} collapsed={sidebarMode === 'collapsed'} />
          <SidebarItem icon={Box} label="3D Editor" path="/editor" active={location.pathname === '/editor'} collapsed={sidebarMode === 'collapsed'} />
          <SidebarItem icon={LayoutIcon} label="AI Layout" path="/layout" active={location.pathname === '/layout'} collapsed={sidebarMode === 'collapsed'} />
          <SidebarItem icon={MonitorPlay} label="AI Fit-Out Studio" path="/fitout-studio" active={location.pathname === '/fitout-studio'} collapsed={sidebarMode === 'collapsed'} />
          <SidebarItem icon={Sparkles} label="AI Design" path="/ai-gen" active={location.pathname === '/ai-gen'} collapsed={sidebarMode === 'collapsed'} />
          <SidebarItem icon={Calculator} label="Cost Estimation" path="/costs" active={location.pathname === '/costs'} collapsed={sidebarMode === 'collapsed'} />
          <SidebarItem icon={Library} label="Materials" path="/materials" active={location.pathname === '/materials'} collapsed={sidebarMode === 'collapsed'} />
          <div className="pt-8 mt-8 border-t border-slate-200 dark:border-white/5">
            <SidebarItem icon={Settings} label="Settings" path="/settings" active={location.pathname === '/settings'} collapsed={sidebarMode === 'collapsed'} />
          </div>
        </nav>

        {sidebarMode === 'expanded' ? (
          <div className="p-4 m-4 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 animate-in fade-in zoom-in-95 scrollbar-hide">
            <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest mb-1">Architecture Suite</p>
            <p className="text-sm font-semibold mb-3 dark:text-white text-slate-900">Enterprise Access</p>
            <div className="w-full h-1 bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden">
              <div className="w-3/4 h-full bg-amber-500"></div>
            </div>
          </div>
        ) : sidebarMode === 'collapsed' ? (
          <div className="p-4 mb-4 flex flex-col items-center animate-in fade-in slide-in-from-bottom-2 scrollbar-hide">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 border border-amber-500/20">
              <Shield size={20} />
            </div>
          </div>
        ) : null}
      </aside>

      <main className={`flex-1 transition-all duration-300 ${mainMarginClass} overflow-x-hidden scrollbar-hide`}>
        <Navbar />
        <div className="p-8 max-w-7xl mx-auto w-full scrollbar-hide overflow-x-hidden">
          {children}
        </div>
      </main>
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<MainLayout><Dashboard /></MainLayout>} />
        <Route path="/editor" element={<MainLayout><ProjectEditor /></MainLayout>} />
        <Route path="/layout" element={<MainLayout><LayoutGenerator /></MainLayout>} />
        <Route path="/fitout-studio" element={<MainLayout><AIFitOutStudio /></MainLayout>} />
        <Route path="/ai-gen" element={<MainLayout><AIGeneration /></MainLayout>} />
        <Route path="/costs" element={<MainLayout><CostEstimation /></MainLayout>} />
        <Route path="/materials" element={<MainLayout><MaterialLibrary /></MainLayout>} />
        <Route path="/settings" element={<MainLayout><SettingsPage /></MainLayout>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
