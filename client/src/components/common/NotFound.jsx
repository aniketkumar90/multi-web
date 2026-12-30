import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

export default function NotFound({ title = 'Page Not Found', message = 'The business or page you are looking for does not exist.' }) {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center bg-slate-950 px-6 text-center text-white">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400 ring-1 ring-indigo-500/30">
        <Compass className="h-8 w-8" />
      </div>
      <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">404 Error</p>
      <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{title}</h1>
      <p className="mt-3 max-w-md text-slate-400">{message}</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Showcase
        </Link>
        <Link
          to="/projects"
          className="rounded-xl border border-white/15 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
        >
          Browse All Businesses
        </Link>
      </div>
    </div>
  );
}
