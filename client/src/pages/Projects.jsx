import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Sparkles } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import BusinessCard from '../components/showcase/BusinessCard';

export default function Projects() {
  const { businesses } = usePlatform();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState('All');

  const active = useMemo(
    () =>
      businesses
        .filter((b) => b.active)
        .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0)),
    [businesses]
  );

  const categories = ['All', ...new Set(active.map((b) => b.category))];

  const filtered = active.filter((b) => {
    const matchCat = category === 'All' || b.category === category;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      b.name.toLowerCase().includes(q) ||
      b.category.toLowerCase().includes(q) ||
      b.shortDescription.toLowerCase().includes(q) ||
      b.slug.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  const handleQueryChange = (val) => {
    setQuery(val);
    const next = new URLSearchParams(searchParams);
    if (val) next.set('q', val);
    else next.delete('q');
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="relative overflow-hidden bg-slate-100">
      <div
        className="text-white"
        style={{
          background:
            'linear-gradient(115deg, #059669 0%, #0D9488 50%, #0284C7 100%)',
        }}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-end md:justify-between lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white">
              <Sparkles className="h-3 w-3" /> Live Directory
            </span>
            <h1 className="mt-3 text-3xl font-black uppercase tracking-tight text-white sm:text-5xl">
              All Business Websites
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-emerald-50/90 sm:text-base">
              Select any project to open its complete standalone website, switch device sizes, or
              launch distraction-free Full View mode.
            </p>
          </div>

          <div className="text-xs font-semibold text-white/90">
            Showing <span className="font-black text-white">{filtered.length}</span> of{' '}
            <span className="font-black text-white">{active.length}</span> websites
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Single Clean Search + Single-Row Scrollable Category Pills */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm shrink-0">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Search by name, industry, or slug..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 shadow-sm outline-none focus:border-teal-500"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  category === cat
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-16 rounded-2xl border border-dashed border-white/15 bg-slate-900/40 p-12 text-center">
            <p className="text-lg font-semibold text-white">No businesses matched "{query}"</p>
            <p className="mt-1 text-sm text-slate-400">
              Try clearing your search or choosing another category.
            </p>
            <button
              onClick={() => {
                handleQueryChange('');
                setCategory('All');
              }}
              className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((biz) => (
              <BusinessCard key={biz.id} business={biz} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
