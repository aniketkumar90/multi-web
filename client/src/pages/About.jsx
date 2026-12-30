import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-[#F8FAFC]">
      {/* Branded Gradient Header */}
      <section
        className="text-white"
        style={{
          background: 'linear-gradient(115deg, #059669 0%, #0D9488 50%, #0284C7 100%)',
        }}
      >
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white">
            <Sparkles className="h-3 w-3" /> About ShowcaseHub
          </span>
          <h1 className="mt-4 text-3xl font-black uppercase leading-tight tracking-tight sm:text-5xl">
            One Unified Platform. Seven Distinct Brand Worlds.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-emerald-50/90 sm:text-base">
            ShowcaseHub brings multiple custom-designed business websites together in a single
            modular React application — without flattening them into a generic template.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
          Every brand retains its own color system, typography, sticky navigation bar, hero
          composition, interactive widgets, internal pages, and footer — powered by live Cloudinary
          CDN media and an integrated All-Sections Admin CMS.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {[
            'Independent React modules inside src/businesses/<slug>/',
            'Dynamic slug routing (/business/:slug and internal subpages)',
            'Full View distraction-free client demo mode',
            'True iframe Mobile (390px) & Tablet (768px) live previewer',
            'Integrated All-Sections Admin CMS with Cloudinary uploads',
            'Express + MongoDB backend ready inside /server',
          ].map((item) => (
            <div
              key={item}
              className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-teal-300"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
              <p className="text-sm font-medium text-slate-800">{item}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white shadow-md shadow-orange-500/25 transition hover:bg-orange-600"
          >
            Browse All 7 Websites
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-800 transition hover:bg-slate-50"
          >
            Book a Demo
          </Link>
        </div>
      </div>
    </div>
  );
}
