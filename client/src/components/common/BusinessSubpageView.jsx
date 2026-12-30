import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Clock,
  Star,
  ChevronRight,
  Menu,
  X,
} from 'lucide-react';

function getPageContent(business, pageTitle) {
  const t = pageTitle.toLowerCase();
  const isPricing = t.includes('price') || t.includes('package') || t.includes('membership') || t.includes('subscription') || t.includes('offer');
  const isContact = t.includes('contact') || t.includes('location') || t.includes('book') || t.includes('consult') || t.includes('roadside');
  const isTeam = t.includes('stylist') || t.includes('community') || t.includes('owner') || t.includes('student') || t.includes('club') || t.includes('about') || t.includes('roastery') || t.includes('workspace');

  if (isPricing) {
    return {
      kind: 'pricing',
      subtitle: `Explore transparent plans, curated bundles, and exclusive member value at ${business.name}.`,
      items: [
        { name: 'Essential Plan', price: '₹999 / mo', badge: 'Starter', features: ['Core access & features', 'Standard support', 'Flexible cancellation', 'Digital receipts'] },
        { name: 'Signature Plan', price: '₹2,499 / mo', badge: 'Most Popular', highlight: true, features: ['Priority access & perks', 'All features unlocked', 'Dedicated support', 'Exclusive seasonal offers'] },
        { name: 'Elite / VIP Plan', price: '₹4,999 / mo', badge: 'Premium', features: ['Unlimited access', '1-on-1 concierge service', 'Early drop invitations', 'Custom packages'] },
      ],
    };
  }

  if (isContact) {
    return {
      kind: 'contact',
      subtitle: `Get in touch with ${business.name} for bookings, inquiries, consultations, or instant support.`,
      items: [],
    };
  }

  if (isTeam) {
    return {
      kind: 'story',
      subtitle: `Discover the craft, philosophy, and people behind ${business.name} — built around excellence and community.`,
      items: [
        { title: 'Curated Experience', desc: `Every detail at ${business.name} is designed to feel effortless, modern, and unforgettable.` },
        { title: 'Trusted Specialists', desc: 'Experienced professionals dedicated to delivering consistent 5-star quality.' },
        { title: 'Community First', desc: 'Designed around lasting relationships, transparency, and real results.' },
        { title: 'Modern Standards', desc: 'Digital convenience paired with personal warmth and attention to detail.' },
      ],
    };
  }

  return {
    kind: 'grid',
    subtitle: `Browse everything available under ${pageTitle} at ${business.name}.`,
    items: [
      { title: `${pageTitle} Highlight 01`, desc: `Signature ${business.category.toLowerCase()} offering crafted with premium standards.`, price: 'Featured' },
      { title: `${pageTitle} Highlight 02`, desc: 'Designed for convenience, speed, and dependable quality every time.', price: 'Popular' },
      { title: `${pageTitle} Highlight 03`, desc: 'Flexible options tailored to your goals, schedule, and preferences.', price: 'New' },
      { title: `${pageTitle} Highlight 04`, desc: 'Backed by verified 4.9★ customer satisfaction and transparent pricing.', price: 'Top Rated' },
      { title: `${pageTitle} Highlight 05`, desc: 'Seamless online booking, ordering, or instant support at your fingertips.', price: 'Recommended' },
      { title: `${pageTitle} Highlight 06`, desc: 'Exclusive seasonal upgrades available for registered members.', price: 'Limited' },
    ],
  };
}

export default function BusinessSubpageView({ business, pageSlug, navTop = '0px' }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const { content, colors, slug, name, logoText, logoSubtext } = business;
  const primary = colors?.primary || '#6366F1';
  const secondary = colors?.secondary || '#111827';
  const bg = colors?.background || '#F8FAFC';
  const textColor = colors?.text || '#0F172A';

  const pages = (business.pages || []).filter((p) => p.enabled);
  const navItems = pages.filter((p) => p.slug !== '');
  const currentPage = pages.find((p) => p.slug === pageSlug) || {
    title: pageSlug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
    slug: pageSlug,
  };

  const pageData = getPageContent(business, currentPage.title);

  // Dark header vs light header based on brand secondary luminance
  const isDarkBrand = ['apex-athletic', 'autofix-express'].includes(business.componentKey);

  return (
    <div style={{ backgroundColor: bg, color: textColor }} className="min-h-screen font-sans flex flex-col">
      {/* Sticky Branded Header */}
      <header
        style={{
          backgroundColor: isDarkBrand ? secondary : '#FFFFFF',
          color: isDarkBrand ? '#FFFFFF' : '#0F172A',
          top: navTop,
        }}
        className="sticky z-40 border-b border-black/10 shadow-sm backdrop-blur"
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to={`/business/${slug}`} className="flex items-center gap-2.5">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-lg text-sm font-black text-white shadow"
              style={{ backgroundColor: primary }}
            >
              {logoText?.slice(0, 1) || 'B'}
            </span>
            <div className="leading-none">
              <span className="block text-base font-extrabold tracking-tight">{logoText}</span>
              <span className="block text-[9px] uppercase tracking-widest opacity-60">{logoSubtext}</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-xs font-semibold">
            {navItems.map((p) => {
              const active = p.slug === pageSlug;
              return (
                <Link
                  key={p.id}
                  to={`/business/${slug}/${p.slug}`}
                  style={{ color: active ? primary : undefined }}
                  className={`transition ${active ? 'font-bold underline underline-offset-4' : 'opacity-75 hover:opacity-100'}`}
                >
                  {p.title}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <Link
              to={`/business/${slug}`}
              style={{
                backgroundColor: primary,
                color: ['apex-athletic', 'autofix-express'].includes(business.componentKey) ? secondary : '#FFFFFF',
              }}
              className="rounded-lg px-4 py-2 text-xs font-bold shadow-sm hover:brightness-110"
            >
              {content.navbarCta || 'Get Started'}
            </Link>
          </div>

          <button onClick={() => setMenuOpen((v) => !v)} className="md:hidden">
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-black/10 px-4 py-3 space-y-2 md:hidden">
            {navItems.map((p) => (
              <Link
                key={p.id}
                to={`/business/${slug}/${p.slug}`}
                onClick={() => setMenuOpen(false)}
                className="block py-1 text-sm"
                style={{ color: p.slug === pageSlug ? primary : undefined }}
              >
                {p.title}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* Branded Page Hero */}
      <section style={{ backgroundColor: secondary }} className="relative overflow-hidden py-14 text-white sm:py-20">
        {content.heroImage && (
          <img
            src={content.heroImage}
            alt={name}
            className="absolute inset-0 h-full w-full object-cover opacity-20"
          />
        )}
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-4 flex items-center gap-1.5 text-xs text-white/70">
            <Link to={`/business/${slug}`} className="hover:text-white">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span style={{ color: primary }} className="font-semibold">{currentPage.title}</span>
          </div>
          <h1 className="font-serif text-3xl font-bold sm:text-5xl">{currentPage.title}</h1>
          <p className="mt-3 max-w-2xl text-sm text-white/80 sm:text-base">{pageData.subtitle}</p>
          <div className="mt-6">
            <Link
              to={`/business/${slug}`}
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur hover:bg-white/20"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to {name} Home
            </Link>
          </div>
        </div>
      </section>

      {/* Page Body */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
        {pageData.kind === 'pricing' && (
          <div className="grid gap-6 md:grid-cols-3">
            {pageData.items.map((plan) => (
              <div
                key={plan.name}
                style={{ borderColor: plan.highlight ? primary : 'rgba(0,0,0,0.08)' }}
                className={`flex flex-col rounded-2xl bg-white p-7 text-slate-900 shadow-sm ${
                  plan.highlight ? 'border-2 shadow-xl scale-[1.01]' : 'border'
                }`}
              >
                <span
                  style={{ backgroundColor: `${primary}1a`, color: primary }}
                  className="w-fit rounded-full px-3 py-1 text-[11px] font-bold"
                >
                  {plan.badge}
                </span>
                <h3 className="mt-4 text-xl font-extrabold">{plan.name}</h3>
                <p className="mt-1 text-3xl font-black" style={{ color: secondary }}>{plan.price}</p>
                <ul className="mt-5 flex-1 space-y-2.5 text-xs text-slate-600">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <Check className="h-4 w-4 shrink-0" style={{ color: primary }} /> {f}
                    </li>
                  ))}
                </ul>
                <button
                  style={{ backgroundColor: plan.highlight ? primary : secondary }}
                  className="mt-6 w-full rounded-xl py-3 text-xs font-bold text-white transition hover:brightness-110"
                >
                  Choose {plan.name}
                </button>
              </div>
            ))}
          </div>
        )}

        {pageData.kind === 'contact' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-5 rounded-2xl border border-black/10 bg-white p-7 text-slate-900 shadow-sm lg:col-span-5">
              <h2 className="text-xl font-bold">Contact Details</h2>
              <div className="space-y-4 text-xs text-slate-600">
                <p className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0" style={{ color: primary }} />
                  <span>{content.contactPhone}</span>
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0" style={{ color: primary }} />
                  <span>{content.contactEmail}</span>
                </p>
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: primary }} />
                  <span>{content.address}</span>
                </p>
                <p className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0" style={{ color: primary }} />
                  <span>{content.hours}</span>
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-black/10 bg-white p-7 text-slate-900 shadow-sm lg:col-span-7">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <CheckCircle2 className="h-12 w-12 text-emerald-500" />
                  <h3 className="mt-3 text-xl font-bold">Request Received!</h3>
                  <p className="mt-1 text-xs text-slate-500">The {name} team will contact you shortly.</p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="space-y-4 text-xs"
                >
                  <h2 className="text-xl font-bold">Send an Inquiry — {currentPage.title}</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input required placeholder="Full Name" className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-slate-400" />
                    <input required type="tel" placeholder="Phone Number" className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-slate-400" />
                  </div>
                  <input required type="email" placeholder="Email Address" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-slate-400" />
                  <textarea rows={4} required placeholder={`How can ${name} help you?`} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 outline-none focus:border-slate-400" />
                  <button
                    type="submit"
                    style={{ backgroundColor: primary }}
                    className="rounded-xl px-6 py-3 text-xs font-bold text-white shadow hover:brightness-110"
                  >
                    Submit Request
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        {pageData.kind === 'story' && (
          <div className="space-y-10">
            <div className="grid items-center gap-8 rounded-2xl border border-black/10 bg-white p-6 text-slate-900 shadow-sm lg:grid-cols-12">
              <div className="lg:col-span-6">
                {content.heroImage && (
                  <img src={content.heroImage} alt={name} className="h-64 w-full rounded-xl object-cover" />
                )}
              </div>
              <div className="lg:col-span-6 space-y-3">
                <span style={{ color: primary }} className="text-xs font-bold uppercase tracking-widest">
                  {name} • {business.category}
                </span>
                <h2 className="font-serif text-3xl font-bold">{currentPage.title}</h2>
                <p className="text-sm leading-relaxed text-slate-600">{business.shortDescription}</p>
                <div className="flex items-center gap-1 pt-2 text-amber-500">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                  <span className="ml-2 text-xs font-semibold text-slate-600">{content.bannerStat}</span>
                </div>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {pageData.items.map((item) => (
                <div key={item.title} className="rounded-xl border border-black/10 bg-white p-5 text-slate-900 shadow-sm">
                  <div className="mb-3 h-1.5 w-10 rounded-full" style={{ backgroundColor: primary }} />
                  <h3 className="text-sm font-bold">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {pageData.kind === 'grid' && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pageData.items.map((item) => (
              <div key={item.title} className="flex flex-col rounded-2xl border border-black/10 bg-white p-6 text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <span
                  style={{ backgroundColor: `${primary}1a`, color: primary }}
                  className="w-fit rounded-full px-2.5 py-0.5 text-[10px] font-bold"
                >
                  {item.price}
                </span>
                <h3 className="mt-3 text-base font-bold">{item.title}</h3>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-500">{item.desc}</p>
                <Link
                  to={`/business/${slug}`}
                  style={{ color: primary }}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-bold hover:underline"
                >
                  Learn More →
                </Link>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Branded Footer */}
      <footer style={{ backgroundColor: secondary }} className="py-10 text-xs text-white/75">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row">
          <p className="font-bold text-white">{name}</p>
          <p>{content.footerText}</p>
        </div>
      </footer>
    </div>
  );
}
