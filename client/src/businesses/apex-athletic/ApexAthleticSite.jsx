import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Dumbbell,
  Users,
  Sparkles,
  Smartphone,
  ArrowUpRight,
  Check,
  Heart,
  MessageCircle,
  Send,
  Instagram,
  Twitter,
  Facebook,
  Menu,
  X,
} from 'lucide-react';

export default function ApexAthleticSite({ business, pageSlug }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [tourBooked, setTourBooked] = useState(false);
  const { content, colors, slug } = business;
  const gold = colors?.primary || '#C9A23F';
  const dark = colors?.secondary || '#111110';
  const cream = colors?.background || '#F6F3EC';

  const isVisible = (id) => {
    const sec = business.sections?.find((s) => s.id === id);
    return sec ? sec.visible : true;
  };

  const navItems = (business.pages || []).filter((p) => p.enabled && p.slug !== '');

  return (
    <div style={{ backgroundColor: cream, color: dark }} className="min-h-screen font-sans">
      {/* Header */}
      <header style={{ backgroundColor: dark }} className="sticky top-[var(--biz-nav-top,0px)] z-40 border-b border-white/10">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to={`/business/${slug}`} className="flex items-center gap-2.5">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <path d="M16 3L4 27H10.5L16 15L21.5 27H28L16 3Z" fill={gold} />
              <path d="M16 19L12.5 27H19.5L16 19Z" fill="#E3C365" />
            </svg>
            <div className="leading-none">
              <span className="block font-display text-lg font-bold tracking-wider" style={{ color: gold }}>
                {business.logoText}
              </span>
              <span className="block text-[9px] tracking-[0.22em] text-stone-400">
                {business.logoSubtext}
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-xs font-medium tracking-wide text-stone-300">
            {navItems.map((item) => (
              <Link
                key={item.id}
                to={`/business/${slug}/${item.slug}`}
                className={`transition hover:text-white ${pageSlug === item.slug ? 'text-white underline underline-offset-4' : ''}`}
              >
                {item.title}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <button
              onClick={() => setTourBooked(true)}
              style={{ backgroundColor: gold, color: dark }}
              className="rounded-md px-4 py-2 text-xs font-bold tracking-wide transition hover:brightness-110"
            >
              {tourBooked ? 'Tour Requested ✓' : content.navbarCta || 'Request Private Tour'}
            </button>
          </div>

          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="text-stone-200 md:hidden"
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 px-4 py-4 md:hidden space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.id}
                to={`/business/${slug}/${item.slug}`}
                onClick={() => setMenuOpen(false)}
                className="block py-1.5 text-sm text-stone-200"
              >
                {item.title}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* Hero — Full-bleed atmospheric gym photo fading into deep charcoal */}
      {isVisible('s-hero') && (
        <section style={{ backgroundColor: dark }} className="relative overflow-hidden text-white">
          <img
            src={content.heroImage || 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798613723/showcasehub/assets/apex-athletic/hero.jpg'}
            alt="Apex Athletic Club"
            className="absolute inset-y-0 right-0 hidden h-full w-full object-cover object-top opacity-95 lg:block lg:w-[68%]"
          />
          <div
            className="pointer-events-none absolute inset-0 hidden lg:block"
            style={{
              background: `linear-gradient(90deg, ${dark} 0%, ${dark} 32%, rgba(17,17,16,0.72) 52%, rgba(17,17,16,0.12) 100%)`,
            }}
          />
          <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-24">
            <div className="max-w-lg">
              <h1 className="font-serif text-3xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl break-words">
                {content.heroHeading}
              </h1>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-stone-300 sm:text-base">
                {content.heroDescription}
              </p>
              {/* Mobile / Tablet hero image above buttons */}
              <div className="mt-6 overflow-hidden rounded-xl border border-white/10 shadow-2xl lg:hidden">
                <img
                  src={content.heroImage || 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798613723/showcasehub/assets/apex-athletic/hero.jpg'}
                  alt="Apex Athletic Club"
                  className="h-64 w-full object-cover object-top sm:h-80"
                />
              </div>
              <div className="mt-6 flex flex-wrap gap-3 lg:mt-8">
                <a
                  href="#memberships"
                  style={{ backgroundColor: gold, color: dark }}
                  className="inline-flex items-center gap-1.5 rounded-md px-5 py-2.5 text-xs font-bold tracking-wide shadow-lg shadow-amber-900/20 transition hover:brightness-110"
                >
                  {content.heroCtaText || 'Book a Guest Pass'}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="#grounds"
                  className="rounded-md border border-white/25 bg-black/30 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur transition hover:bg-white/10"
                >
                  {content.heroSecondaryCta || 'Explore the Club'}
                </a>
              </div>
              <div className="mt-8 flex items-center gap-2 text-xs text-stone-300 lg:mt-10">
                <Users className="h-4 w-4" style={{ color: gold }} />
                <span>{content.bannerStat || 'Join 3,200+ Next-Gen Members'}</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* The Apex Standard */}
      {isVisible('s-standard') && (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-serif text-3xl font-bold tracking-wide sm:text-4xl">
              THE APEX STANDARD
            </h2>
            <p className="mt-2 text-sm text-stone-600">Where Prestige Meets Performance</p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798620766/showcasehub/assets/apex-pack/02-iron-arena.jpg',
                icon: Dumbbell,
                title: 'World-Class Iron',
                desc: 'Premium Eleiko & Hammer Strength platforms',
              },
              {
                img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798620766/showcasehub/assets/apex-pack/05-youth-community.jpg',
                icon: Users,
                title: 'Elite Youth Community',
                desc: 'Social networking, run clubs, and member events',
              },
              {
                img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798620765/showcasehub/assets/apex-pack/04-recovery.jpg',
                icon: Sparkles,
                title: 'Luxury Bio-Recovery',
                desc: 'Ice baths, infrared sauna, and compression lounges',
              },
              {
                img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798620765/showcasehub/assets/apex-pack/09-member-app.jpg',
                icon: Smartphone,
                title: 'Next-Gen Tech App',
                desc: 'Biometric club access and wearable integration',
              },
            ].map(({ img, icon: Icon, title, desc }) => (
              <div
                key={title}
                style={{ backgroundColor: '#191815' }}
                className="overflow-hidden rounded-xl border border-stone-800 text-center text-white shadow-lg transition hover:-translate-y-1"
              >
                <img src={img} alt={title} className="h-36 w-full object-cover" />
                <div className="p-5">
                  <div className="mx-auto mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/5" style={{ color: gold }}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-bold">{title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-400">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Our Training Grounds */}
      {isVisible('s-grounds') && (
        <section id="grounds" className="border-t border-stone-200/80 bg-[#EFEBE2] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-serif text-3xl font-bold sm:text-4xl">
              Our Training Grounds
            </h2>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798620766/showcasehub/assets/apex-pack/02-iron-arena.jpg',
                  title: 'The Iron Arena',
                  desc: 'Heavy lifting & functional platforms',
                },
                {
                  img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798620766/showcasehub/assets/apex-pack/03-performance-turf.jpg',
                  title: 'The Performance Turf',
                  desc: 'Agility, plyometrics & athletic training',
                },
                {
                  img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798620765/showcasehub/assets/apex-pack/06-apex-studio.jpg',
                  title: 'Apex Studio',
                  desc: 'Immersive high-tempo boxing and HIIT sessions',
                },
                {
                  img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798620765/showcasehub/assets/apex-pack/04-recovery.jpg',
                  title: 'The Recovery Suite',
                  desc: 'Cold plunge, sauna & smoothie lounge',
                },
              ].map((g) => (
                <div key={g.title} className="group relative h-64 overflow-hidden rounded-xl shadow-md">
                  <img
                    src={g.img}
                    alt={g.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-sm font-bold">{g.title}</h3>
                    <p className="mt-0.5 text-xs text-stone-300">{g.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Community Mosaic */}
      {isVisible('s-community') && (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-serif text-3xl font-bold leading-tight sm:text-4xl">
                MORE THAN A GYM. A COMMUNITY.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-stone-600">
                Bringing ambitious athletes, founders, and creators together through run clubs,
                recovery mornings, DJ training nights, and curated social rituals.
              </p>
              <a
                href="#memberships"
                style={{ backgroundColor: gold, color: dark }}
                className="mt-6 inline-block rounded-md px-5 py-2.5 text-xs font-bold transition hover:brightness-110"
              >
                Explore Club Lifestyle
              </a>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-8">
              {[
                { label: 'Community Social Events', img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798620766/showcasehub/assets/apex-pack/05-youth-community.jpg' },
                { label: 'Run Clubs', img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798620765/showcasehub/assets/apex-pack/08-run-club.jpg' },
                { label: 'DJ Training Nights', img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798620765/showcasehub/assets/apex-pack/06-apex-studio.jpg' },
                { label: 'Social Cafe & Lounge', img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798620765/showcasehub/assets/apex-pack/07-social-cafe.jpg', span: 'sm:col-span-2' },
                { label: 'Exclusive Merchandise', img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798620765/showcasehub/assets/apex-pack/10-merchandise.jpg' },
              ].map((tile) => (
                <div
                  key={tile.label}
                  className={`relative h-36 overflow-hidden rounded-xl ${tile.span || ''}`}
                >
                  <img src={tile.img} alt={tile.label} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <span className="absolute bottom-2.5 left-3 text-xs font-semibold text-white">
                    {tile.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Curated for Your Grind (Memberships) */}
      {isVisible('s-pricing') && (
        <section id="memberships" className="border-t border-stone-200 bg-[#EFEBE2] py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-serif text-3xl font-bold sm:text-4xl">
              CURATED FOR YOUR GRIND
            </h2>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {[
                {
                  name: 'Next-Gen / Under-25',
                  price: '$149/mo',
                  features: ['Tailored youth rate', 'Full club access', 'Community events', 'Partner perks'],
                },
                {
                  name: 'All-Access Club',
                  price: '$229/mo',
                  highlight: true,
                  features: ['Standard premium membership', 'All locations access', 'Recovery suite included', 'Priority studio booking'],
                },
                {
                  name: 'Apex Elite / VIP',
                  price: '$389/mo',
                  features: ['Unlimited access', 'Private 1-on-1 coaching', 'Recovery lounge & locker', 'Apparel drop access'],
                },
              ].map((tier) => (
                <div
                  key={tier.name}
                  style={{
                    backgroundColor: '#191815',
                    borderColor: tier.highlight ? gold : '#3a3529',
                  }}
                  className="flex flex-col rounded-xl border p-7 text-white shadow-xl"
                >
                  <h3 className="text-lg font-bold" style={{ color: tier.highlight ? gold : '#fff' }}>
                    {tier.name}
                  </h3>
                  <p className="mt-1 text-2xl font-bold">{tier.price}</p>
                  <ul className="mt-5 flex-1 space-y-2.5 text-xs text-stone-300">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 shrink-0" style={{ color: gold }} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => setTourBooked(true)}
                    style={{
                      backgroundColor: tier.highlight ? gold : 'transparent',
                      color: tier.highlight ? dark : '#fff',
                      borderColor: gold,
                    }}
                    className="mt-6 w-full rounded-md border py-2.5 text-xs font-bold transition hover:brightness-110"
                  >
                    Apply for Membership
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Spotted at Apex */}
      {isVisible('s-social') && (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-center font-serif text-3xl font-bold">Spotted at Apex</h2>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {['https://res.cloudinary.com/dbwurlw7/image/upload/v1798620766/showcasehub/assets/apex-pack/02-iron-arena.jpg', 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798620766/showcasehub/assets/apex-pack/03-performance-turf.jpg', 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798620765/showcasehub/assets/apex-pack/06-apex-studio.jpg', 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798620765/showcasehub/assets/apex-pack/07-social-cafe.jpg', 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798620765/showcasehub/assets/apex-pack/08-run-club.jpg', 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798620766/showcasehub/assets/apex-pack/05-youth-community.jpg'].map((imgUrl, idx) => (
              <div key={imgUrl} className="overflow-hidden rounded-lg bg-white shadow-sm">
                <img
                  src={imgUrl}
                  alt={`Spotted ${idx + 1}`}
                  className="h-32 w-full object-cover"
                />
                <div className="flex items-center gap-2.5 px-2.5 py-2 text-stone-500">
                  <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500" />
                  <MessageCircle className="h-3.5 w-3.5" />
                  <Send className="h-3.5 w-3.5" />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Step Into The Apex CTA */}
      {isVisible('s-cta') && (
        <section
          className="py-16 text-center text-white"
          style={{
            background: `linear-gradient(135deg, ${dark} 0%, #3d3118 50%, ${dark} 100%)`,
          }}
        >
          <div className="mx-auto max-w-3xl px-4">
            <h2 className="font-serif text-3xl font-bold tracking-wide sm:text-4xl">
              STEP INTO THE APEX.
            </h2>
            <p className="mt-2 text-sm text-stone-300">Start Your Journey Today</p>
            <button
              onClick={() => setTourBooked(true)}
              style={{ backgroundColor: gold, color: dark }}
              className="mt-6 rounded-md px-6 py-3 text-xs font-bold tracking-wide transition hover:brightness-110"
            >
              {tourBooked ? 'Application Started ✓' : 'Apply for Membership'}
            </button>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-[#F4F0E7] py-12 text-xs text-stone-600">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-4 sm:px-6 lg:px-8">
          <div>
            <h4 className="font-bold text-stone-900">Quick Links</h4>
            <ul className="mt-3 space-y-2">
              {navItems.map((p) => (
                <li key={p.id}>
                  <Link to={`/business/${slug}/${p.slug}`} className="hover:text-stone-900">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-stone-900">Locations</h4>
            <p className="mt-3 leading-relaxed">{content.address}</p>
            <p className="mt-2">{content.contactPhone}</p>
          </div>
          <div>
            <h4 className="font-bold text-stone-900">Club Hours</h4>
            <p className="mt-3">{content.hours}</p>
            <div className="mt-4 flex items-center gap-3 text-stone-700">
              <Facebook className="h-4 w-4" />
              <Twitter className="h-4 w-4" />
              <Instagram className="h-4 w-4" />
            </div>
          </div>
          <div>
            <h4 className="font-bold text-stone-900">Newsletter</h4>
            <p className="mt-3">Exclusive invites, apparel drops & events.</p>
            <div className="mt-3 flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded border border-stone-300 bg-white px-3 py-2 text-xs outline-none"
              />
              <button
                style={{ backgroundColor: dark }}
                className="shrink-0 rounded px-3 py-2 text-xs font-semibold text-white"
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-7xl border-t border-stone-200 px-4 pt-6 text-center text-[11px] text-stone-500">
          {content.footerText}
        </div>
      </footer>
    </div>
  );
}
