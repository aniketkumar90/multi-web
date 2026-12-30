import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  UtensilsCrossed,
  Star,
  Calendar,
  Clock,
  Users,
  Check,
  Music,
  Award,
  ChefHat,
  Phone,
  MapPin,
  Menu,
  X,
} from 'lucide-react';

const U = {
  hero: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798626437/showcasehub/assets/the-spice-table/hero-hd.jpg',
  story: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798627064/showcasehub/assets/spice-pack/01-story.jpg',
  dish1: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798627063/showcasehub/assets/spice-pack/02-butter-chicken.jpg',
  dish2: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798627063/showcasehub/assets/spice-pack/03-galouti-kebab.jpg',
  dish3: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798627063/showcasehub/assets/spice-pack/04-rogan-josh.jpg',
  dish4: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798627063/showcasehub/assets/spice-pack/05-paneer-lababdar.jpg',
  dish5: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798627063/showcasehub/assets/spice-pack/06-pistachio-kulfi.jpg',
  book: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798627063/showcasehub/assets/spice-pack/07-private-dining.jpg',
  exp1: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798627063/showcasehub/assets/spice-pack/07-private-dining.jpg',
  exp2: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798627063/showcasehub/assets/spice-pack/08-tasting-menu.jpg',
  exp3: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798627063/showcasehub/assets/spice-pack/09-live-music.jpg',
  exp4: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798627063/showcasehub/assets/spice-pack/10-catering.jpg',
};

export default function SpiceTableSite({ business }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [tab, setTab] = useState('Mains');
  const [reserved, setReserved] = useState(false);

  const { content, colors, slug } = business;
  const amber = colors?.primary || '#D97706';
  const dark = colors?.secondary || '#14110F';
  const cardDark = '#1E1915';

  const navItems = (business.pages || []).filter((p) => p.enabled && p.slug !== '');
  const isVisible = (id) => {
    const sec = business.sections?.find((s) => s.id === id);
    return sec ? sec.visible : true;
  };

  const tabs = ['Mains', 'Small Plates', 'Tandoor', 'Desserts', 'Craft Cocktails'];

  const dishes = [
    { img: U.dish1, name: 'Smoked Butter Chicken', price: '$18', rating: '4.9', tag: 'Signature' },
    { img: U.dish2, name: 'Truffle Galouti Kebab', price: '$16', rating: '4.8', tag: 'Bestseller' },
    { img: U.dish3, name: 'Saffron Rogan Josh', price: '$22', rating: '4.9', tag: 'Royal' },
    { img: U.dish4, name: 'Paneer Lababdar', price: '$15', rating: '4.8', tag: 'Vegetarian' },
    { img: U.dish5, name: 'Rose Pistachio Kulfi', price: '$11', rating: '4.9', tag: 'Dessert' },
  ];

  return (
    <div style={{ backgroundColor: dark }} className="min-h-screen font-sans text-[#FAF6F0]">
      {/* Top Amber Strip */}
      <div style={{ backgroundColor: amber }} className="py-1.5 text-center text-[11px] font-bold text-stone-950 px-4">
        A Premium Contemporary Indian & Multi-Cuisine Restaurant &nbsp;•&nbsp; Awarded Best Fine Dining 2024–2026
      </div>

      {/* Sticky Header */}
      <header style={{ backgroundColor: '#120F0D' }} className="sticky top-[var(--biz-nav-top,0px)] z-40 border-b border-white/10">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to={`/business/${slug}`} className="flex items-center gap-2.5">
            <UtensilsCrossed className="h-5 w-5" style={{ color: amber }} />
            <div className="leading-none">
              <span className="block font-serif text-lg font-bold text-white">{business.logoText}</span>
              <span className="block text-[9px] tracking-widest text-stone-400">{business.logoSubtext}</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-stone-300">
            {navItems.map((p) => (
              <Link key={p.id} to={`/business/${slug}/${p.slug}`} className="transition hover:text-amber-400">
                {p.title}
              </Link>
            ))}
          </nav>

          <a
            href="#reserve"
            style={{ backgroundColor: amber }}
            className="hidden rounded px-4 py-2 text-xs font-bold text-stone-950 transition hover:brightness-110 md:inline-block"
          >
            {content.navbarCta || 'Reserve a Table'}
          </a>

          <button onClick={() => setMenuOpen((v) => !v)} className="text-stone-200 md:hidden">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 px-4 py-3 space-y-2 md:hidden">
            {navItems.map((p) => (
              <Link key={p.id} to={`/business/${slug}/${p.slug}`} onClick={() => setMenuOpen(false)} className="block py-1 text-sm text-stone-200">
                {p.title}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* Hero — Full-bleed Plating Chef */}
      {isVisible('s-hero') && (
        <section className="relative overflow-hidden">
          <img
            src={content.heroImage || U.hero}
            alt="The Spice Table Chef"
            className="absolute inset-0 hidden h-full w-full object-cover object-right lg:block"
          />
          <div
            className="pointer-events-none absolute inset-0 hidden lg:block"
            style={{
              background:
                'linear-gradient(90deg, rgba(20,17,15,0.92) 0%, rgba(20,17,15,0.62) 36%, rgba(20,17,15,0.10) 58%, rgba(20,17,15,0.0) 100%)',
            }}
          />
          <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-28">
            <div className="max-w-lg">
              <p className="text-xs font-semibold tracking-wider" style={{ color: amber }}>
                The Spice Table • Fine Dining & Bar
              </p>
              <h1 className="mt-2 font-serif text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-[54px]">
                {content.heroHeading}
              </h1>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-stone-300">
                {content.heroDescription}
              </p>
              <img src={content.heroImage || U.hero} alt="Chef Plating" className="mt-6 h-60 w-full rounded-xl object-cover shadow-xl lg:hidden" />
              <div className="mt-6 flex flex-wrap gap-3 lg:mt-8">
                <a
                  href="#reserve"
                  style={{ backgroundColor: amber }}
                  className="rounded px-6 py-2.5 text-xs font-bold text-stone-950 shadow-lg hover:brightness-110"
                >
                  {content.heroCtaText || 'Book a Table'}
                </a>
                <a
                  href="#menu"
                  className="rounded border border-white/30 bg-black/25 px-6 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
                >
                  {content.heroSecondaryCta || 'Explore Our Menu'}
                </a>
              </div>
              <div className="mt-8 flex items-center gap-2 text-xs text-stone-300 lg:mt-9">
                <Award className="h-4 w-4" style={{ color: amber }} />
                <span>{content.bannerStat || 'Awarded Best Fine Dining 2024–2026'}</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Our Story / Heritage */}
      {isVisible('s-story') && (
        <section className="border-t border-white/10 py-16">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <img src={U.story} alt="Crafted by Masters" className="h-72 w-full rounded-2xl object-cover shadow-2xl" />
            </div>
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: amber }}>Our Story / Heritage</p>
              <h2 className="mt-1 font-serif text-3xl font-bold">Crafted by Masters</h2>
              <p className="mt-3 text-sm leading-relaxed text-stone-300">
                Every dish honors centuries-old slow-cooking techniques — hand-ground heirloom
                spices, wood-fired tandoor craft, and farm-to-table seasonal produce.
              </p>
              <ul className="mt-5 space-y-2 text-xs text-stone-300">
                {['Artisanal slow-roasting techniques', 'Farm-to-table heirloom ingredients', 'Signature modern Indian fusion'].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Check className="h-4 w-4" style={{ color: amber }} /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Signature Menu Showcase */}
      {isVisible('s-menu') && (
        <section id="menu" className="bg-[#181411] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold">Signature Menu Showcase</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {tabs.map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  style={{
                    backgroundColor: tab === t ? amber : 'rgba(255,255,255,0.06)',
                    color: tab === t ? '#14110F' : '#e7e5e4',
                  }}
                  className="rounded-full px-4 py-1.5 text-xs font-bold transition"
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {dishes.map((d) => (
                <div key={d.name} style={{ backgroundColor: cardDark }} className="flex flex-col overflow-hidden rounded-xl border border-white/10 shadow-lg">
                  <img src={d.img} alt={d.name} className="aspect-square w-full object-cover" />
                  <div className="flex flex-1 flex-col p-3.5">
                    <h3 className="font-serif text-sm font-bold text-white">{d.name}</h3>
                    <div className="mt-1 flex items-center justify-between text-xs">
                      <span className="font-extrabold" style={{ color: amber }}>{d.price}</span>
                      <span className="flex items-center gap-0.5 text-amber-400">
                        <Star className="h-3 w-3 fill-current" /> {d.rating}
                      </span>
                    </div>
                    <span className="mt-2 w-fit rounded bg-white/10 px-2 py-0.5 text-[10px] text-stone-300">{d.tag}</span>
                    <button
                      style={{ backgroundColor: amber }}
                      className="mt-3 w-full rounded py-1.5 text-[11px] font-bold text-stone-950 hover:brightness-110"
                    >
                      Order / View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Book Your Table */}
      {isVisible('s-reserve') && (
        <section id="reserve" className="relative py-20">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-center font-serif text-3xl font-bold">Book Your Table</h2>
            <p className="mt-1 text-center text-xs text-stone-400">Reserve an unforgettable evening of contemporary dining.</p>

            <div style={{ backgroundColor: cardDark }} className="mt-8 grid overflow-hidden rounded-2xl border border-white/15 shadow-2xl md:grid-cols-12">
              <div className="p-7 md:col-span-7 space-y-4">
                {reserved ? (
                  <div className="flex flex-col items-center justify-center py-10 text-center">
                    <Check className="h-10 w-10 text-emerald-400" />
                    <h3 className="mt-3 font-serif text-xl font-bold">Table Reserved!</h3>
                    <p className="mt-1 text-xs text-stone-400">We’ve sent your confirmation details.</p>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setReserved(true);
                    }}
                    className="space-y-4 text-xs"
                  >
                    <h3 className="font-serif text-lg font-bold text-white">Reservation</h3>
                    <div className="grid grid-cols-2 gap-3">
                      <label className="space-y-1">
                        <span className="flex items-center gap-1 text-stone-400"><Calendar className="h-3 w-3" /> Date</span>
                        <input required type="date" className="w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-white outline-none" />
                      </label>
                      <label className="space-y-1">
                        <span className="flex items-center gap-1 text-stone-400"><Clock className="h-3 w-3" /> Time</span>
                        <input required type="time" defaultValue="20:00" className="w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-white outline-none" />
                      </label>
                    </div>
                    <label className="block space-y-1">
                      <span className="flex items-center gap-1 text-stone-400"><Users className="h-3 w-3" /> Guests</span>
                      <select className="w-full rounded-lg border border-white/15 bg-black/40 px-3 py-2 text-white outline-none">
                        <option>2 Guests</option>
                        <option>4 Guests</option>
                        <option>6 Guests</option>
                        <option>Private Dining (8+)</option>
                      </select>
                    </label>
                    <button
                      type="submit"
                      style={{ backgroundColor: amber }}
                      className="w-full rounded-lg py-2.5 text-xs font-bold text-stone-950 hover:brightness-110"
                    >
                      Check Availability
                    </button>
                  </form>
                )}
              </div>
              <div className="md:col-span-5">
                <img src={U.book} alt="Candlelight Dining" className="h-full min-h-[220px] w-full object-cover" />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Signature Experiences */}
      {isVisible('s-experiences') && (
        <section className="border-t border-white/10 bg-[#181411] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold">Signature Experiences / Catering & Events</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { img: U.exp1, icon: Users, t: 'Private Dining & Banquets', d: 'Curated suites for intimate dinners & celebrations.' },
                { img: U.exp2, icon: ChefHat, t: "Chef's Tasting Menu", d: '7-course seasonal culinary journey paired with wine.' },
                { img: U.exp3, icon: Music, t: 'Weekend Live Music', d: 'Soulful acoustic & jazz evenings every Fri–Sun.' },
                { img: U.exp4, icon: UtensilsCrossed, t: 'Catering & Celebrations', d: 'Bespoke luxury catering for weddings & galas.' },
              ].map(({ img, t, d }) => (
                <div key={t} style={{ backgroundColor: cardDark }} className="overflow-hidden rounded-xl border border-white/10 shadow-lg">
                  <img src={img} alt={t} className="h-36 w-full object-cover" />
                  <div className="p-4">
                    <h3 className="font-serif text-sm font-bold">{t}</h3>
                    <p className="mt-1 text-xs text-stone-400">{d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Reviews */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl font-bold">Customer Reviews & Accolades</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-4">
          <div style={{ backgroundColor: cardDark }} className="rounded-xl border border-white/10 p-6 text-center">
            <p className="text-4xl font-black" style={{ color: amber }}>4.9</p>
            <p className="text-xs text-stone-400">out of 5.0</p>
            <div className="mt-2 flex justify-center text-amber-400">
              {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
            </div>
          </div>
          {[
            { name: 'Rhea Kapoor', q: 'The Smoked Butter Chicken and truffle naan are simply unforgettable!' },
            { name: 'Daniel Brooks', q: 'Warm amber lighting, impeccable hospitality, and bold modern Indian flavors.' },
            { name: 'Arjun Malhotra', q: 'Booked the private dining suite for our anniversary — absolute perfection.' },
          ].map((r) => (
            <div key={r.name} style={{ backgroundColor: cardDark }} className="rounded-xl border border-white/10 p-5">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-stone-300">“{r.q}”</p>
              <p className="mt-3 text-xs font-bold text-white">{r.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Dark Footer */}
      <footer style={{ backgroundColor: '#0E0B0A' }} className="border-t border-white/10 py-12 text-xs text-stone-400">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="flex items-center gap-2 font-serif text-lg font-bold text-white">
              <UtensilsCrossed className="h-4 w-4" style={{ color: amber }} /> {business.logoText}
            </p>
            <p className="mt-2 flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" style={{ color: amber }} /> {content.contactPhone}</p>
            <p className="mt-1 flex items-start gap-1.5"><MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: amber }} /> {content.address}</p>
          </div>
          <div>
            <h4 className="font-bold text-white">Links</h4>
            <ul className="mt-2 space-y-1.5">
              {navItems.map((p) => (
                <li key={p.id}><Link to={`/business/${slug}/${p.slug}`} className="hover:text-amber-400">{p.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white">Operating Hours</h4>
            <p className="mt-2">{content.hours}</p>
          </div>
          <div>
            <h4 className="font-bold text-white">Culinary Updates</h4>
            <div className="mt-2 flex gap-2">
              <input placeholder="Your email" className="w-full rounded border border-white/15 bg-white/5 px-3 py-2 text-xs text-white outline-none" />
              <button style={{ backgroundColor: amber }} className="rounded px-3 py-2 text-xs font-bold text-stone-950">Subscribe</button>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-7xl border-t border-white/10 px-4 pt-5 text-center text-[11px]">
          {content.footerText}
        </div>
      </footer>
    </div>
  );
}
