import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Maximize2, Star, Globe } from 'lucide-react';

export default function BusinessCard({ business }) {
  const primary = business.colors?.primary || '#0D9488';
  const secondary = business.colors?.secondary || '#0F172A';

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-400/70 hover:shadow-xl">
      {/* Unobstructed Preview Screenshot */}
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
        <img
          src={business.thumbnail}
          alt={business.name}
          loading="lazy"
          onError={(e) => {
            const fallback = `/assets/${business.slug}/thumb.jpg`;
            if (!e.currentTarget.src.endsWith(fallback)) {
              e.currentTarget.src = fallback;
            }
          }}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />

        {/* Hover Quick Actions */}
        <div className="absolute inset-0 flex items-center justify-center gap-2.5 bg-slate-950/60 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
          <Link
            to={`/business/${business.slug}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-bold text-slate-950 shadow-xl transition hover:scale-105"
          >
            Live Preview
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            to={`/business/${business.slug}?fullview=true`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-orange-500 px-3.5 py-2 text-xs font-bold text-white shadow-xl transition hover:scale-105 hover:bg-orange-600"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            Full View
          </Link>
        </div>
      </div>

      {/* Clean Info Block */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="truncate text-lg font-extrabold text-slate-900">{business.name}</h3>
        <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-600">
          {business.shortDescription}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
          <div className="flex items-center gap-1.5">
            {[business.colors?.primary, business.colors?.secondary, business.colors?.accent].map(
              (c, idx) =>
                c && (
                  <span
                    key={idx}
                    title={c}
                    className="h-3.5 w-3.5 rounded-full ring-1 ring-slate-300"
                    style={{ backgroundColor: c }}
                  />
                )
            )}
            <span className="ml-1.5 text-[11px] font-medium text-slate-500">
              {business.pages?.filter((p) => p.enabled).length || 1} pages
            </span>
          </div>

          <Link
            to={`/business/${business.slug}`}
            className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-orange-500"
          >
            View Website
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
