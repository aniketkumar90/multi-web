import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Monitor,
  Tablet,
  Smartphone,
  Maximize2,
  Minimize2,
} from 'lucide-react';

export default function PreviewToolbar({
  business,
  device,
  setDevice,
  fullView,
  onToggleFullView,
}) {
  if (fullView) {
    return (
      <button
        onClick={onToggleFullView}
        className="fixed bottom-5 right-5 z-[9999] inline-flex items-center gap-2 rounded-full border border-white/20 bg-slate-950/90 px-4 py-2.5 text-xs font-semibold text-white shadow-2xl backdrop-blur-md transition hover:scale-105 hover:bg-indigo-600"
      >
        <Minimize2 className="h-3.5 w-3.5" />
        Exit Full View
      </button>
    );
  }

  return (
    <div className="sticky top-0 z-[9990] border-b border-white/10 bg-slate-950/95 text-slate-200 backdrop-blur-xl">
      <div className="mx-auto flex h-12 max-w-[1600px] items-center justify-between gap-2 px-3 sm:px-5">
        {/* Left: Back + Business name */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-white/10"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Showcase</span>
          </Link>
          <div className="hidden h-5 w-px bg-white/10 sm:block" />
          <div className="flex items-center gap-2 min-w-0">
            <span className="truncate text-xs font-semibold text-white sm:text-sm">
              {business.name}
            </span>
            <span className="hidden rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-medium text-slate-300 md:inline">
              {business.category}
            </span>
          </div>
        </div>

        {/* Center: Device switcher */}
        <div className="hidden md:flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 p-0.5">
          {[
            { id: 'desktop', icon: Monitor, label: 'Desktop' },
            { id: 'tablet', icon: Tablet, label: 'Tablet' },
            { id: 'mobile', icon: Smartphone, label: 'Mobile' },
          ].map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setDevice(id)}
              title={label}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition ${
                device === id
                  ? 'bg-indigo-600 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span className="hidden lg:inline">{label}</span>
            </button>
          ))}
        </div>

        {/* Right: Full View */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            onClick={onToggleFullView}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-500"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Full View</span>
          </button>
        </div>
      </div>
    </div>
  );
}
