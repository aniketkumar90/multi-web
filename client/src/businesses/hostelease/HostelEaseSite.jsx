import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CreditCard,
  BedDouble,
  UserCheck,
  UtensilsCrossed,
  Wrench,
  ShieldCheck,
  Play,
  Star,
  Check,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
} from 'lucide-react';

export default function HostelEaseSite({ business }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeReview, setActiveReview] = useState(0);
  const { content, colors, slug } = business;
  const blue = colors?.primary || '#2563EB';
  const navy = colors?.secondary || '#14213D';

  const reviews = [
    {
      name: 'Vikram Mehta',
      role: 'Owner, CampusStay PGs',
      text: 'Rent collection used to take 10 days every month. With HostelEase, 99% arrives automatically before the 5th.',
    },
    {
      name: 'Priya Nair',
      role: 'Warden, GreenView Hostels',
      text: 'Room allocation, attendance logs, and mess tracking are finally in one place. Our staff saves hours daily.',
    },
    {
      name: 'Rohan Kulkarni',
      role: 'Director, Scholars Nest',
      text: 'Students love the mobile app for raising maintenance tickets and checking meal schedules effortlessly.',
    },
  ];

  const isVisible = (id) => {
    const sec = business.sections?.find((s) => s.id === id);
    return sec ? sec.visible : true;
  };

  const navItems = (business.pages || []).filter((p) => p.enabled && p.slug !== '');

  return (
    <div className="min-h-screen bg-[#F4F7FC] font-sans text-slate-900">
      {/* Navbar */}
      <header className="sticky top-[var(--biz-nav-top,0px)] z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to={`/business/${slug}`} className="flex items-center gap-2">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-lg text-sm font-black text-white"
              style={{ backgroundColor: blue }}
            >
              H
            </span>
            <span className="text-lg font-extrabold tracking-tight text-slate-900">
              {business.logoText}
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold text-slate-600">
            {navItems.map((item) => (
              <Link
                key={item.id}
                to={`/business/${slug}/${item.slug}`}
                className="transition hover:text-blue-600"
              >
                {item.title}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
            <button className="rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50">
              Login
            </button>
            <a
              href="#pricing"
              style={{ backgroundColor: blue }}
              className="rounded-lg px-4 py-2 text-xs font-semibold text-white shadow-sm hover:brightness-110"
            >
              {content.navbarCta || 'Get Started Free'}
            </a>
          </div>

          <button onClick={() => setMenuOpen((v) => !v)} className="md:hidden text-slate-700">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden space-y-2">
            {navItems.map((item) => (
              <Link key={item.id} to={`/business/${slug}/${item.slug}`} className="block py-1 text-sm font-medium text-slate-700">
                {item.title}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* Hero */}
      {isVisible('s-hero') && (
        <section style={{ backgroundColor: navy }} className="text-white">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
            <div className="lg:col-span-6">
              <h1 className="text-3xl font-extrabold leading-tight sm:text-5xl">
                {content.heroHeading}
              </h1>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
                {content.heroDescription}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#pricing"
                  style={{ backgroundColor: blue }}
                  className="rounded-lg px-5 py-2.5 text-xs font-bold text-white shadow-lg transition hover:brightness-110"
                >
                  {content.heroCtaText || 'Book a Free Demo'}
                </a>
                <button className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/10">
                  <Play className="h-3.5 w-3.5 fill-current" />
                  {content.heroSecondaryCta || 'Watch Video'}
                </button>
              </div>
              <p className="mt-6 text-xs text-slate-400">
                No credit card required • 14-day full-feature trial
              </p>
            </div>

            {/* Crisp Live Dashboard Mockup */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-white/15 bg-white p-4 text-slate-900 shadow-2xl sm:p-5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <p className="text-xs font-bold text-slate-900">HostelEase Command Center</p>
                    <p className="text-[10px] text-slate-400">Live Occupancy & Collections</p>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                    ● Live
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-4 gap-2.5 text-center">
                  {[
                    { val: '275', label: 'Rooms' },
                    { val: '94%', label: 'Occupied' },
                    { val: '₹12.4L', label: 'Collected' },
                    { val: '99.4%', label: 'On-Time' },
                  ].map((s) => (
                    <div key={s.label} className="rounded-lg bg-slate-50 p-2.5">
                      <p className="text-sm font-extrabold text-slate-900 sm:text-base">{s.val}</p>
                      <p className="text-[10px] text-slate-500">{s.label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex h-32 items-end gap-2 rounded-xl bg-slate-50 p-3">
                  {[45, 65, 55, 78, 86, 72, 92, 88].map((h, i) => (
                    <div key={i} className="flex-1 rounded-t-md bg-blue-600/85 transition hover:bg-blue-500" style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
              <p className="mt-3 text-center text-xs text-emerald-300">
                ✓ {content.bannerStat || 'Hosted by 3,500+ Hostels, Universities & PGs'}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Stats Bar */}
      {isVisible('s-stats') && (
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-8 text-center sm:grid-cols-4">
            {[
              { value: '250K+', label: 'Students Managed' },
              { value: '4,500+', label: 'Hostels & PGs' },
              { value: '₹80Cr+', label: 'Rent Collected' },
              { value: '99.4%', label: 'Payment On-Time' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-extrabold sm:text-3xl" style={{ color: blue }}>
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Core Features Grid */}
      {isVisible('s-features') && (
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: CreditCard,
                title: 'Automated Rent & Fee Collection',
                desc: 'UPI, auto-debit links, instant receipts, and automated late-fee reminders.',
                chip: '₹12.4L Collected',
              },
              {
                icon: BedDouble,
                title: 'Smart Room & Bed Allocation',
                desc: 'Visual floor plans, real-time vacancy matrix, and hassle-free room transfers.',
                chip: '94% Occupied',
              },
              {
                icon: UserCheck,
                title: 'Student & Staff Attendance',
                desc: 'Biometric & QR check-ins with instant parent alerts for curfew tracking.',
                chip: '99.2% Logged',
              },
              {
                icon: UtensilsCrossed,
                title: 'Mess & Food Management',
                desc: 'Daily meal menus, dietary preferences, attendance tracking, and monthly billing.',
                chip: '3 Meals / Day',
              },
              {
                icon: Wrench,
                title: 'Complaint & Maintenance Desk',
                desc: 'Ticket routing, technician SLA tracking, and photo-verified resolutions.',
                chip: 'Avg 2h SLA',
              },
              {
                icon: ShieldCheck,
                title: 'Visitor & Security Management',
                desc: 'Digital gate passes, verified ID logs, and emergency broadcast alerts.',
                chip: 'OTP Verified',
              },
            ].map(({ icon: Icon, title, desc, chip }) => (
              <div
                key={title}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-700">
                    {chip}
                  </span>
                </div>
                <h3 className="mt-4 text-sm font-bold text-slate-900">{title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{desc}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Owners vs Students */}
      {isVisible('s-personas') && (
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-blue-100 bg-white p-7 shadow-sm">
              <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold text-blue-700">
                Web Dashboard
              </span>
              <h3 className="mt-3 text-xl font-bold text-slate-900">For Hostel & PG Owners</h3>
              <ul className="mt-4 space-y-2.5 text-xs text-slate-600">
                {['Multi-branch revenue analytics', 'Staff payroll & shift tracking', 'Automated GST & rental compliance'].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-blue-600" /> {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-emerald-100 bg-white p-7 shadow-sm">
              <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700">
                iOS & Android App
              </span>
              <h3 className="mt-3 text-xl font-bold text-slate-900">For Students & Residents</h3>
              <ul className="mt-4 space-y-2.5 text-xs text-slate-600">
                {['One-tap online rent payments', 'Instant grievance & repair filing', 'Live mess menu & gate pass requests'].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-emerald-600" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* How It Works */}
      {isVisible('s-steps') && (
        <section className="border-y border-slate-200 bg-white py-16">
          <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">How It Works</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-4">
              {[
                { n: '1', t: 'Setup Hostel & Rooms' },
                { n: '2', t: 'Onboard Staff & Students' },
                { n: '3', t: 'Automate Billing & Rent' },
                { n: '4', t: 'Monitor Live Dashboard' },
              ].map((s) => (
                <div key={s.n} className="flex flex-col items-center">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white shadow"
                    style={{ backgroundColor: blue }}
                  >
                    {s.n}
                  </div>
                  <p className="mt-3 text-xs font-bold text-slate-800">{s.t}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      {isVisible('s-testimonials') && (
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Interactive Testimonials
          </h2>
          <div className="relative mt-10 grid gap-5 md:grid-cols-3">
            {reviews.map((r, i) => (
              <div
                key={r.name}
                className={`rounded-xl border p-6 transition ${
                  i === activeReview
                    ? 'border-blue-500 bg-white shadow-lg'
                    : 'border-slate-200 bg-white/80'
                }`}
              >
                <div className="flex gap-0.5 text-amber-400">
                  {[...Array(5)].map((_, k) => (
                    <Star key={k} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-600">“{r.text}”</p>
                <div className="mt-4">
                  <p className="text-xs font-bold text-slate-900">{r.name}</p>
                  <p className="text-[11px] text-slate-500">{r.role}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              onClick={() => setActiveReview((v) => (v - 1 + reviews.length) % reviews.length)}
              className="rounded-full border border-slate-300 bg-white p-1.5 text-slate-600 hover:bg-slate-50"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => setActiveReview((v) => (v + 1) % reviews.length)}
              className="rounded-full border border-slate-300 bg-white p-1.5 text-slate-600 hover:bg-slate-50"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      )}

      {/* Pricing */}
      {isVisible('s-pricing') && (
        <section id="pricing" className="border-t border-slate-200 bg-white py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Pricing Plans
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {[
                { name: 'Basic', price: '$99', sub: '/mo', features: ['Up to 100 beds', 'Automated rent links', 'Basic reporting', 'Email support'] },
                { name: 'Growth', price: '$199', sub: '/mo', popular: true, features: ['Up to 500 beds', 'Smart attendance & mess', 'Maintenance ticketing', 'Priority phone support'] },
                { name: 'Enterprise', price: '$399', sub: '/mo', features: ['Unlimited beds & branches', 'Custom API & branding', 'Dedicated account manager', 'SLA uptime guarantee'] },
              ].map((plan) => (
                <div
                  key={plan.name}
                  className={`flex flex-col rounded-2xl border p-6 ${
                    plan.popular ? 'border-2 border-blue-600 shadow-xl' : 'border-slate-200'
                  }`}
                >
                  <h3 className="text-base font-bold text-slate-900">{plan.name}</h3>
                  <p className="mt-2 text-3xl font-extrabold text-slate-900">
                    {plan.price}
                    <span className="text-xs font-medium text-slate-500">{plan.sub}</span>
                  </p>
                  <ul className="mt-5 flex-1 space-y-2.5 text-xs text-slate-600">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-emerald-600" /> {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    style={{
                      backgroundColor: plan.popular ? blue : 'transparent',
                      color: plan.popular ? '#fff' : '#0F172A',
                    }}
                    className={`mt-6 w-full rounded-lg py-2.5 text-xs font-bold transition ${
                      plan.popular ? 'hover:brightness-110' : 'border border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {plan.popular ? 'Start Free Trial' : 'Book a Demo'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section style={{ backgroundColor: '#1E3A8A' }} className="py-10 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <TrendingUp className="h-7 w-7 text-blue-200" />
            <h3 className="text-xl font-bold">Ready to Transform Your Hostel Management?</h3>
          </div>
          <button className="rounded-lg bg-white px-5 py-2.5 text-xs font-bold text-blue-900 hover:bg-blue-50">
            Schedule a Demo
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: navy }} className="py-12 text-xs text-slate-400">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-base font-extrabold text-white">{business.logoText}</p>
            <p className="mt-2 leading-relaxed">Modern SaaS platform for hostels, student residences, and co-living operators.</p>
          </div>
          <div>
            <h4 className="font-bold text-white">Features</h4>
            <ul className="mt-3 space-y-2">
              <li>Rent Automation</li>
              <li>Bed Allocation</li>
              <li>Mess Management</li>
              <li>Security Logs</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white">Contact</h4>
            <p className="mt-3">{content.contactEmail}</p>
            <p className="mt-1">{content.contactPhone}</p>
            <p className="mt-1">{content.address}</p>
          </div>
          <div>
            <h4 className="font-bold text-white">Newsletter</h4>
            <div className="mt-3 flex gap-2">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white outline-none"
              />
              <button style={{ backgroundColor: blue }} className="rounded-lg px-3 py-2 text-xs font-semibold text-white">
                Sign Up
              </button>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 px-4 pt-6 text-center text-[11px]">
          {content.footerText}
        </div>
      </footer>
    </div>
  );
}
