import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Layers, Menu, X } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';

export default function ShowcaseNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { leadFormConfig, openDemoModal } = usePlatform();

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'All Projects', to: '/projects' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[60px] md:h-[68px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center group">
          <img
            src="/anyweb-logo.png"
            alt="anyweb — Web Solutions & Digital Ecosystem"
            className="h-9 md:h-10 w-auto object-contain"
          />
        </Link>

        {/* Centered Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => {
            const active =
              link.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-semibold transition-colors ${
                  active
                    ? 'text-teal-700'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Action Buttons */}
        <div className="hidden md:flex items-center gap-2.5">
          {leadFormConfig.enabled && leadFormConfig.triggers?.navDemo ? (
            <button
              onClick={() => openDemoModal('Navbar Book a Demo')}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-800 shadow-sm transition hover:bg-slate-50"
            >
              Book a Demo
            </button>
          ) : (
            <Link
              to="/contact"
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-800 shadow-sm transition hover:bg-slate-50"
            >
              Book a Demo
            </Link>
          )}
          {leadFormConfig.enabled && leadFormConfig.triggers?.navExplore ? (
            <button
              onClick={() => openDemoModal('Navbar Explore Sites')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-orange-500 px-4 py-2 text-xs font-bold text-white shadow-md shadow-orange-500/25 transition hover:bg-orange-600"
            >
              Explore Sites
            </button>
          ) : (
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 rounded-xl bg-orange-500 px-4 py-2 text-xs font-bold text-white shadow-md shadow-orange-500/25 transition hover:bg-orange-600"
            >
              Explore Sites
            </Link>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-700 md:hidden"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 md:hidden space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 flex flex-col gap-2">
            {leadFormConfig.enabled && leadFormConfig.triggers?.navDemo ? (
              <button
                onClick={() => {
                  setMobileOpen(false);
                  openDemoModal('Mobile Navbar Book a Demo');
                }}
                className="rounded-xl border border-slate-200 py-2.5 text-center text-sm font-bold text-slate-800"
              >
                Book a Demo
              </button>
            ) : (
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl border border-slate-200 py-2.5 text-center text-sm font-bold text-slate-800"
              >
                Book a Demo
              </Link>
            )}
            <Link
              to="/projects"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl bg-orange-500 py-2.5 text-center text-sm font-bold text-white"
            >
              Explore Sites
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
