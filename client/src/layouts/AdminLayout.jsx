import React from 'react';
import { Link, NavLink, Outlet, Navigate, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  FileEdit,
  Files,
  Images,
  Sparkles,
  Users,
  LogOut,
  ExternalLink,
  Layers,
  RotateCcw,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

export default function AdminLayout() {
  const { adminUser, logout, resetDemoData } = usePlatform();
  const navigate = useNavigate();

  if (!adminUser) {
    return <Navigate to="/admin/login" replace />;
  }

  const navItems = [
    { to: '/admin', icon: LayoutDashboard, label: 'Overview', end: true },
    { to: '/admin/banner', icon: Sparkles, label: 'Banner Studio' },
    { to: '/admin/leads', icon: Users, label: 'Leads & Popup Form' },
    { to: '/admin/businesses', icon: Building2, label: 'Businesses' },
    { to: '/admin/content', icon: FileEdit, label: 'All Sections Editor' },
    { to: '/admin/pages', icon: Files, label: 'Pages & Sections' },
    { to: '/admin/media', icon: Images, label: 'Media Library' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-950 text-slate-100">
      {/* Sidebar */}
      <aside className="hidden h-full w-64 shrink-0 flex-col border-r border-white/10 bg-slate-900/60 md:flex">
        <div className="flex h-16 items-center gap-2.5 border-b border-white/10 px-5">
          <img src="/anyweb-icon.png" alt="anyweb" className="h-8 w-8 rounded-lg bg-white p-0.5 object-contain" />
          <div className="leading-tight">
            <p className="text-sm font-bold text-white">anyweb</p>
            <p className="text-[10px] uppercase tracking-widest text-blue-400">Admin CMS</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {navItems.map(({ to, icon: Icon, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-white/10 p-3 space-y-1">
          <Link
            to="/"
            className="flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs font-medium text-slate-300 hover:bg-white/5"
          >
            <ExternalLink className="h-4 w-4" /> View Live Showcase
          </Link>
          <button
            onClick={resetDemoData}
            className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs font-medium text-amber-300 hover:bg-amber-500/10"
          >
            <RotateCcw className="h-4 w-4" /> Reset Demo Data
          </button>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs font-medium text-rose-400 hover:bg-rose-500/10"
          >
            <LogOut className="h-4 w-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex h-full flex-1 flex-col min-w-0 overflow-hidden">
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-white/10 bg-slate-950/95 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3 md:hidden">
            <span className="font-bold text-white text-sm">ShowcaseHub Admin</span>
          </div>
          <div className="hidden md:block text-xs text-slate-400">
            Signed in as <strong className="text-white">{adminUser.email}</strong>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/10"
            >
              Showcase
            </Link>
            <button
              onClick={handleLogout}
              className="rounded-lg border border-rose-500/30 px-3 py-1.5 text-xs font-medium text-rose-300 hover:bg-rose-500/10 md:hidden"
            >
              Logout
            </button>
          </div>
        </header>

        {/* Mobile sub-nav */}
        <div className="flex gap-1 overflow-x-auto border-b border-white/10 bg-slate-900/40 px-3 py-2 md:hidden">
          {navItems.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium ${
                  isActive ? 'bg-indigo-600 text-white' : 'text-slate-400'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
