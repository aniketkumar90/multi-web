import React from 'react';
import { Link } from 'react-router-dom';
import { Layers } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';

export default function ShowcaseFooter() {
  const { businesses } = usePlatform();
  const active = businesses.filter((b) => b.active).slice(0, 5);

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500">
                <Layers className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white">
                Showcase<span className="text-orange-400">Hub</span>
              </span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              A multi-business live website showcase platform built with React, Tailwind CSS, and
              dynamic modular routing. Each business retains its own complete brand identity, layout,
              navigation, and interactive experience.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Featured Websites</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {active.map((b) => (
                <li key={b.id}>
                  <Link
                    to={`/business/${b.slug}`}
                    className="transition hover:text-indigo-400"
                  >
                    {b.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Platform</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-white">Home</Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-white">All Projects</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white">About Platform</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white">Contact</Link>
              </li>
              <li>
                <Link to="/admin/login" className="hover:text-white">Admin Panel</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 ShowcaseHub. Built for live multi-business web demonstrations.</p>
          <p>7 Independent Designs • Dynamic Routing • Admin CMS</p>
        </div>
      </div>
    </footer>
  );
}
