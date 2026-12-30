import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Play,
  Star,
  Layers,
  Maximize2,
  MonitorSmartphone,
  ShieldCheck,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import BusinessCard from '../components/showcase/BusinessCard';

export default function Home() {
  const { businesses } = usePlatform();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeSlide, setActiveSlide] = useState(0);

  const activeBusinesses = businesses
    .filter((b) => b.active)
    .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

  useEffect(() => {
    if (activeBusinesses.length < 2) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % activeBusinesses.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [activeBusinesses.length]);

  const categories = ['All', ...new Set(activeBusinesses.map((b) => b.category))];
  const filtered =
    selectedCategory === 'All'
      ? activeBusinesses
      : activeBusinesses.filter((b) => b.category === selectedCategory);

  const total = activeBusinesses.length || 1;
  const centerIdx = activeSlide % total;
  const leftIdx = (centerIdx - 1 + total) % total;
  const rightIdx = (centerIdx + 1) % total;

  const centerBiz = activeBusinesses[centerIdx];
  const leftBiz = activeBusinesses[leftIdx];
  const rightBiz = activeBusinesses[rightIdx];

  return (
    <div>
      {/* Vibrant Emerald → Teal → Ocean Blue Hero */}
      <section
        className="relative overflow-hidden text-white"
        style={{
          background:
            'linear-gradient(115deg, #059669 0%, #0D9488 45%, #0284C7 100%)',
        }}
      >
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/4 h-80 w-80 rounded-full bg-emerald-300/15 blur-3xl" />

        <div className="relative mx-auto flex max-w-7xl flex-col gap-10 px-4 py-14 sm:px-6 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8 lg:py-24">
          {/* Headline + Subtext (Always Top on Mobile & Left-Top on Desktop) */}
          <div className="order-1 lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:self-end">
            <h1 className="text-4xl font-black uppercase leading-[1.06] tracking-tight sm:text-5xl lg:text-[56px]">
              Our Digital Business Websites Showcase
            </h1>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-emerald-50/90 sm:text-base">
              From luxury athletic clubs and specialty cafes to SaaS dashboards, pharmacies, and
              salons — explore complete standalone websites built with React, Tailwind & Cloudinary.
            </p>
          </div>

          {/* Right Interactive 3D Stacked Card Carousel (Middle on Mobile, Right Column on Desktop) */}
          {centerBiz && (
            <div className="relative order-2 flex h-[320px] items-center justify-center sm:h-[380px] lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1">
              {/* Left peeking card */}
              {leftBiz && (
                <button
                  key={`left-${leftBiz.id}`}
                  onClick={() => setActiveSlide(leftIdx)}
                  className="animate-fadeIn absolute left-0 sm:left-4 z-10 h-[240px] w-[180px] sm:h-[290px] sm:w-[240px] overflow-hidden rounded-2xl border border-white/25 bg-slate-900 shadow-2xl opacity-80 transition-transform duration-300 ease-out hover:opacity-100 hover:-translate-x-1 hover:scale-[1.02]"
                >
                  <img
                    src={leftBiz.content?.heroImage || leftBiz.thumbnail}
                    alt={leftBiz.name}
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                  <p className="absolute bottom-4 left-4 right-4 truncate text-left text-xs font-bold text-white">
                    {leftBiz.name}
                  </p>
                </button>
              )}

              {/* Right peeking card */}
              {rightBiz && (
                <button
                  key={`right-${rightBiz.id}`}
                  onClick={() => setActiveSlide(rightIdx)}
                  className="animate-fadeIn absolute right-0 sm:right-4 z-10 h-[240px] w-[180px] sm:h-[290px] sm:w-[240px] overflow-hidden rounded-2xl border border-white/25 bg-slate-900 shadow-2xl opacity-80 transition-transform duration-300 ease-out hover:opacity-100 hover:translate-x-1 hover:scale-[1.02]"
                >
                  <img
                    src={rightBiz.content?.heroImage || rightBiz.thumbnail}
                    alt={rightBiz.name}
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                  <p className="absolute bottom-4 left-4 right-4 truncate text-left text-xs font-bold text-white">
                    {rightBiz.name}
                  </p>
                </button>
              )}

              {/* Elevated Center Active Card */}
              <div
                key={`center-${centerBiz.id}`}
                className="animate-fadeIn relative z-20 h-[300px] w-[240px] sm:h-[360px] sm:w-[300px] overflow-hidden rounded-3xl border border-white/40 bg-slate-900 shadow-[0_30px_70px_rgba(0,0,0,0.4)] transition-transform duration-300 ease-out hover:scale-[1.02]"
              >
                <img
                  src={centerBiz.content?.heroImage || centerBiz.thumbnail}
                  alt={centerBiz.name}
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-teal-300">
                    {centerBiz.category}
                  </span>
                  <h3 className="mt-0.5 text-xl font-extrabold leading-tight">
                    {centerBiz.name}
                  </h3>
                  <Link
                    to={`/business/${centerBiz.slug}`}
                    className="mt-3 flex w-full items-center justify-between rounded-xl border border-white/30 bg-white/15 px-4 py-2.5 text-xs font-bold text-white backdrop-blur-md transition hover:bg-orange-500 hover:border-orange-500"
                  >
                    <span>Explore {centerBiz.name.split(' ')[0]}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Buttons + Rating (BELOW Cards on Mobile, Left-Bottom on Desktop) */}
          <div className="order-3 lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:self-start">
            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-orange-900/25 transition hover:bg-orange-600"
              >
                Explore All Sites
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-slate-950/90 px-6 py-3.5 text-sm font-bold text-white shadow-xl transition hover:bg-slate-900"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Book a Demo
              </Link>
            </div>

            {/* Trust Avatar Chips + Rating */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <div className="flex -space-x-2">
                {[
                  { label: 'AX', bg: 'bg-slate-900' },
                  { label: 'HE', bg: 'bg-orange-500' },
                  { label: 'AF', bg: 'bg-slate-800' },
                  { label: 'PQ', bg: 'bg-amber-500' },
                ].map((a) => (
                  <span
                    key={a.label}
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-[10px] font-black text-white ring-2 ring-white ${a.bg}`}
                  >
                    {a.label}
                  </span>
                ))}
              </div>
              <div className="leading-tight">
                <div className="flex items-center gap-1 text-amber-300">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                  <span className="ml-1 text-xs font-bold text-white">4.9/5</span>
                </div>
                <p className="text-[11px] text-emerald-50/85">
                  {activeBusinesses.length} Live Websites • Full View • Admin CMS
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Light Gray Showcase Grid */}
      <section className="bg-slate-100">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-teal-600">
                Live Portfolio
              </p>
              <h2 className="mt-1.5 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                Featured Business Websites
              </h2>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    selectedCategory === cat
                      ? 'bg-teal-600 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((biz) => (
              <BusinessCard key={biz.id} business={biz} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Strip */}
      <section className="border-t border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-500">
              Built for Client Presentations
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
              Everything You Need to Demo Multiple Brands
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Layers,
                title: 'Independent Identities',
                desc: 'Every business keeps its own navbar, hero, typography, palette, and footer.',
              },
              {
                icon: Maximize2,
                title: 'Distraction-Free Full View',
                desc: 'Hide the showcase toolbar so clients browse as if on a live domain.',
              },
              {
                icon: MonitorSmartphone,
                title: 'Live Device Switcher',
                desc: 'Preview real Desktop, Tablet (768px), and Mobile (390px) viewports.',
              },
              {
                icon: ShieldCheck,
                title: 'All-Sections Admin CMS',
                desc: 'Select any project, edit sections, and upload images straight to Cloudinary.',
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
