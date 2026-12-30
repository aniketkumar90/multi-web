import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Heart,
  ShoppingBag,
  Star,
  ShieldCheck,
  Gem,
  Award,
  Truck,
  Sparkles,
  Check,
  Menu,
  X,
  Phone,
  MapPin,
} from 'lucide-react';

const U = {
  hero: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798626435/showcasehub/assets/kanak-jewels/hero-hd.jpg',
  cat1: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798625660/showcasehub/assets/kanak-jewels/cat1.jpg',
  cat2: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798625660/showcasehub/assets/kanak-jewels/cat2.jpg',
  cat3: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798625660/showcasehub/assets/kanak-jewels/cat3.jpg',
  cat4: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798625660/showcasehub/assets/kanak-jewels/cat4.jpg',
  cat5: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798625660/showcasehub/assets/kanak-jewels/cat5.jpg',
  prod1: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798625660/showcasehub/assets/kanak-jewels/prod1.jpg',
  prod2: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798625660/showcasehub/assets/kanak-jewels/prod2.jpg',
  prod3: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798625660/showcasehub/assets/kanak-jewels/prod3.jpg',
  prod4: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798625660/showcasehub/assets/kanak-jewels/prod4.jpg',
  craft: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798625660/showcasehub/assets/kanak-jewels/craft.jpg',
};

export default function KanakJewelsSite({ business }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cart, setCart] = useState(0);
  const [liked, setLiked] = useState([]);
  const [booked, setBooked] = useState(false);

  const { content, colors, slug } = business;
  const gold = colors?.primary || '#C9A23F';
  const dark = colors?.secondary || '#211B16';
  const cream = colors?.background || '#FAF5EC';

  const navItems = (business.pages || []).filter((p) => p.enabled && p.slug !== '');
  const isVisible = (id) => {
    const sec = business.sections?.find((s) => s.id === id);
    return sec ? sec.visible : true;
  };

  const toggleLike = (name) => {
    setLiked((prev) => (prev.includes(name) ? prev.filter((i) => i !== name) : [...prev, name]));
  };

  return (
    <div style={{ backgroundColor: cream, color: dark }} className="min-h-screen font-sans">
      {/* Top Gold Promo Bar */}
      <div style={{ backgroundColor: '#DFB85A', color: dark }} className="py-1.5 text-center text-[11px] font-semibold px-4">
        Complimentary Insured Shipping Nationwide &nbsp;•&nbsp; Festive Heritage Collection Now Live
      </div>

      {/* Sticky Luxury Header */}
      <header style={{ backgroundColor: dark }} className="sticky top-[var(--biz-nav-top,0px)] z-40 border-b border-white/10 text-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <button onClick={() => setMenuOpen((v) => !v)} className="text-stone-300 md:hidden">
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <Link to={`/business/${slug}`} className="flex flex-col items-center leading-none mx-auto md:mx-0">
            <span className="font-serif text-xl font-bold tracking-[0.18em]" style={{ color: gold }}>
              {business.logoText}
            </span>
            <span className="mt-0.5 text-[8px] uppercase tracking-[0.28em] text-stone-400">
              {business.logoSubtext}
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-4">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                placeholder="Search polki, gold, bridal..."
                className="w-48 rounded-full border border-white/15 bg-white/5 py-1.5 pl-8 pr-3 text-xs text-white placeholder-stone-400 outline-none focus:border-amber-400"
              />
            </div>
            <button className="relative text-stone-300 hover:text-amber-300">
              <Heart className="h-4 w-4" />
              {liked.length > 0 && (
                <span style={{ backgroundColor: gold, color: dark }} className="absolute -right-1.5 -top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full text-[9px] font-bold">
                  {liked.length}
                </span>
              )}
            </button>
            <button className="relative text-stone-300 hover:text-amber-300">
              <ShoppingBag className="h-4 w-4" />
              {cart > 0 && (
                <span style={{ backgroundColor: gold, color: dark }} className="absolute -right-1.5 -top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full text-[9px] font-bold">
                  {cart}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Sub-Nav */}
        <div className="hidden border-t border-white/10 bg-[#1A1511] md:block">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-6 text-[11px] font-medium tracking-wide text-stone-300">
              {navItems.map((p) => (
                <Link key={p.id} to={`/business/${slug}/${p.slug}`} className="transition hover:text-amber-300">
                  {p.title}
                </Link>
              ))}
            </nav>
            <button
              onClick={() => setBooked(true)}
              style={{ backgroundColor: gold, color: dark }}
              className="rounded px-4 py-1.5 text-[11px] font-bold transition hover:brightness-110"
            >
              {booked ? 'Appointment Requested ✓' : content.navbarCta || 'Book Appointment'}
            </button>
          </div>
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

      {/* Hero — Full-bleed Bridal Heritage Banner */}
      {isVisible('s-hero') && (
        <section style={{ backgroundColor: '#2A221B' }} className="relative overflow-hidden text-white">
          <img
            src={content.heroImage || U.hero}
            alt="Kanak Jewels Bridal"
            className="absolute inset-0 hidden h-full w-full object-cover object-top lg:block"
          />
          <div
            className="pointer-events-none absolute inset-0 hidden lg:block"
            style={{
              background:
                'linear-gradient(90deg, rgba(36,28,22,0.92) 0%, rgba(36,28,22,0.65) 36%, rgba(36,28,22,0.12) 58%, rgba(36,28,22,0.0) 100%)',
            }}
          />
          <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-28">
            <div className="max-w-lg">
              <p className="font-serif text-xs italic tracking-wider" style={{ color: gold }}>
                The Heritage Bridal Collection
              </p>
              <h1 className="mt-2 font-serif text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-[54px]">
                {content.heroHeading}
              </h1>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-stone-300">
                {content.heroDescription}
              </p>
              <img src={content.heroImage || U.hero} alt="Kanak Jewels" className="mt-6 h-64 w-full rounded-xl object-cover object-top shadow-xl lg:hidden" />
              <div className="mt-6 flex flex-wrap gap-3 lg:mt-8">
                <a
                  href="#featured"
                  style={{ backgroundColor: gold, color: dark }}
                  className="rounded px-6 py-2.5 text-xs font-bold tracking-wide shadow-lg hover:brightness-110"
                >
                  {content.heroCtaText || 'Explore Bridal Collection'}
                </a>
                <button
                  onClick={() => setBooked(true)}
                  className="rounded border border-white/35 bg-black/20 px-6 py-2.5 text-xs font-semibold text-white backdrop-blur-sm hover:bg-white/10"
                >
                  {content.heroSecondaryCta || 'Book Private Consultation'}
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Curated Categories */}
      {isVisible('s-categories') && (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl font-bold sm:text-3xl">Curated Categories / Collections</h2>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {[
              { img: U.cat1, t: 'Bridal Heritage', d: 'Royal Polki & Kundan sets' },
              { img: U.cat2, t: 'Solitaire & Diamonds', d: 'Certified fine diamond rings' },
              { img: U.cat3, t: 'Antique Gold', d: 'Temple & Nakshi necklaces' },
              { img: U.cat4, t: 'Contemporary Everyday', d: 'Minimalist 18K wearables' },
              { img: U.cat5, t: "Men's Luxury", d: 'Chains, cuffs & signets' },
            ].map((c) => (
              <div key={c.t} className="group relative h-52 overflow-hidden rounded-xl shadow-md">
                <img src={c.img} alt={c.t} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <h3 className="font-serif text-sm font-bold">{c.t}</h3>
                  <p className="text-[10px] text-stone-300">{c.d}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Featured Masterpieces */}
      {isVisible('s-featured') && (
        <section id="featured" className="border-t border-stone-200/80 bg-[#F4ECE0] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold sm:text-3xl">Featured Masterpieces / Best Sellers</h2>
            <div className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
              {[
                { img: U.prod1, name: 'The Aadya Royal Polki Choker', reviews: 14, price: '₹4,85,000' },
                { img: U.prod2, name: 'Mayura Diamond Drop Earrings', reviews: 21, price: '₹1,62,000' },
                { img: U.prod3, name: 'Vaikuntha Antique Gold Bangles', reviews: 12, price: '₹2,38,000' },
                { img: U.prod4, name: 'Solitaire Eternity Band', reviews: 9, price: '₹1,14,000' },
              ].map((p) => (
                <div key={p.name} className="group flex flex-col overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm transition hover:shadow-lg">
                  <div className="relative h-48 overflow-hidden bg-[#5B1422]">
                    <img src={p.img} alt={p.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                    <button
                      onClick={() => toggleLike(p.name)}
                      className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur hover:bg-black/60"
                    >
                      <Heart className={`h-4 w-4 ${liked.includes(p.name) ? 'fill-rose-500 text-rose-500' : ''}`} />
                    </button>
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="font-serif text-sm font-bold text-stone-900">{p.name}</h3>
                    <div className="mt-1 flex items-center gap-1 text-amber-500">
                      {[...Array(5)].map((_, i) => <Star key={i} className="h-3 w-3 fill-current" />)}
                      <span className="ml-1 text-[10px] text-stone-500">({p.reviews})</span>
                    </div>
                    <p className="mt-1.5 text-sm font-extrabold" style={{ color: dark }}>{p.price}</p>
                    <button
                      onClick={() => setCart((c) => c + 1)}
                      className="mt-3 w-full rounded border border-stone-300 py-2 text-[11px] font-bold text-stone-800 transition hover:bg-[#211B16] hover:text-white"
                    >
                      Add to Bag
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Art of Pure Craftsmanship */}
      {isVisible('s-craft') && (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <img src={U.craft} alt="Artisan Craftsmanship" className="h-72 w-full rounded-2xl object-cover shadow-xl" />
            </div>
            <div className="lg:col-span-6">
              <h2 className="font-serif text-3xl font-bold">The Art of Pure Craftsmanship</h2>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">
                Handcrafted by master karigars from Jaipur and Kolkata, every heirloom combines
                centuries-old royal artistry with certified modern precision.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4 text-xs">
                {[
                  { icon: Award, t: '22K BIS Hallmarked Gold' },
                  { icon: Gem, t: 'Ethically Sourced Diamonds' },
                  { icon: ShieldCheck, t: 'Certified Gemstones' },
                  { icon: Sparkles, t: 'Generational Antique Heritage' },
                ].map(({ icon: Icon, t }) => (
                  <div key={t} className="flex items-center gap-2.5 rounded-xl border border-stone-200 bg-white p-3.5 shadow-sm">
                    <Icon className="h-4 w-4 shrink-0" style={{ color: gold }} />
                    <span className="font-semibold text-stone-800">{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Design Your Dream Jewelry */}
      <section className="border-y border-stone-200 bg-[#F4ECE0] py-14 text-center">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="font-serif text-3xl font-bold">Design Your Dream Jewelry</h2>
          <p className="mt-2 text-xs text-stone-600">From your inspiration sketch to a certified heirloom in 4 seamless steps.</p>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 text-xs font-bold">
            {['1. Consult with Designer', '2. 3D CAD Sketching', '3. Handcrafting', '4. Insured Delivery'].map((s) => (
              <div key={s} className="rounded-xl border border-stone-200 bg-white px-3 py-4 shadow-sm">
                <Check className="mx-auto mb-1.5 h-4 w-4" style={{ color: gold }} />
                {s}
              </div>
            ))}
          </div>
          <button
            onClick={() => setBooked(true)}
            style={{ backgroundColor: gold, color: dark }}
            className="mt-8 rounded px-6 py-2.5 text-xs font-bold shadow hover:brightness-110"
          >
            Start Your Bespoke Journey
          </button>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-10 text-center text-xs sm:grid-cols-4">
        {[
          { icon: ShieldCheck, t: 'Lifetime Exchange' },
          { icon: Award, t: 'IGI & GIA Certified' },
          { icon: Sparkles, t: '100% Purity Guarantee' },
          { icon: Truck, t: 'Insured Express Delivery' },
        ].map(({ icon: Icon, t }) => (
          <div key={t} className="flex flex-col items-center">
            <Icon className="h-6 w-6" style={{ color: gold }} />
            <p className="mt-2 font-bold">{t}</p>
          </div>
        ))}
      </section>

      {/* Dark Luxury Footer */}
      <footer style={{ backgroundColor: dark }} className="py-12 text-xs text-stone-400">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-serif text-lg font-bold tracking-widest" style={{ color: gold }}>{business.logoText}</p>
            <p className="mt-2 leading-relaxed">Heritage craftsmanship, certified purity, and timeless royal elegance.</p>
          </div>
          <div>
            <h4 className="font-bold text-white">Collections</h4>
            <ul className="mt-2 space-y-1.5">
              {navItems.map((p) => (
                <li key={p.id}><Link to={`/business/${slug}/${p.slug}`} className="hover:text-amber-300">{p.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white">Customer Support</h4>
            <p className="mt-2 flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" style={{ color: gold }} /> {content.contactPhone}</p>
            <p className="mt-1 flex items-start gap-1.5"><MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: gold }} /> {content.address}</p>
          </div>
          <div>
            <h4 className="font-bold text-white">Join the Kanak Circle</h4>
            <div className="mt-2 flex gap-2">
              <input placeholder="Your email" className="w-full rounded border border-white/15 bg-white/5 px-3 py-2 text-xs text-white outline-none" />
              <button style={{ backgroundColor: gold, color: dark }} className="rounded px-3 py-2 text-xs font-bold">Join</button>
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
