import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Coffee,
  ShoppingBag,
  Star,
  Clock,
  Leaf,
  Flame,
  CupSoda,
  Laptop,
  Croissant,
  Music,
  Dog,
} from 'lucide-react';

export default function BrewAndBloomSite({ business }) {
  const [activeTab, setActiveTab] = useState('Espresso & Lattes');
  const [cart, setCart] = useState(0);
  const { content, colors, slug } = business;
  const forest = colors?.primary || '#263B32';
  const cream = colors?.background || '#F8F5F0';

  const tabs = ['Espresso & Lattes', 'Pour-Over & Brews', 'Fresh Bakery', 'All-Day Brunch', 'Seasonal Specials'];

  const menuItems = [
    { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798614590/showcasehub/assets/brew-and-bloom/menu1.jpg', name: 'Vanilla Oat Milk Latte', price: '$5.50', desc: 'House vanilla bean, velvety oat milk & double espresso.' },
    { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798614590/showcasehub/assets/brew-and-bloom/menu2.jpg', name: 'Ethiopian Pour-Over', price: '$5.00', desc: 'Bright floral notes with bergamot & honey finish.' },
    { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798614591/showcasehub/assets/brew-and-bloom/menu3.jpg', name: 'Almond Croissant', price: '$4.75', desc: 'Twice-baked flaky pastry filled with almond frangipane.' },
    { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798614591/showcasehub/assets/brew-and-bloom/menu4.jpg', name: 'Avocado & Poached Egg Toast', price: '$11.50', desc: 'Sourdough, smashed avocado, heirloom tomato & microgreens.' },
    { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798614591/showcasehub/assets/brew-and-bloom/menu5.jpg', name: 'Matcha Rose Latte', price: '$6.00', desc: 'Ceremonial Uji matcha steamed with organic rose milk.' },
  ];

  const isVisible = (id) => {
    const sec = business.sections?.find((s) => s.id === id);
    return sec ? sec.visible : true;
  };

  const navItems = (business.pages || []).filter((p) => p.enabled && p.slug !== '');

  return (
    <div style={{ backgroundColor: cream, color: '#1F2421' }} className="min-h-screen font-sans">
      {/* Header */}
      <header className="sticky top-[var(--biz-nav-top,0px)] z-40 border-b border-stone-200/80 bg-[#F8F5F0]/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to={`/business/${slug}`} className="flex items-center gap-2">
            <Coffee className="h-6 w-6" style={{ color: forest }} />
            <div className="leading-none">
              <span className="block font-serif text-lg font-bold">{business.logoText}</span>
              <span className="block text-[9px] uppercase tracking-widest text-stone-500">{business.logoSubtext}</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-stone-700">
            {navItems.map((p) => (
              <Link key={p.id} to={`/business/${slug}/${p.slug}`} className="hover:text-stone-950">
                {p.title}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="#menu"
              style={{ backgroundColor: forest }}
              className="rounded-md px-4 py-2 text-xs font-bold text-white hover:opacity-90"
            >
              {content.navbarCta || 'Order Online'}
            </a>
            <button className="relative rounded-md border border-stone-300 p-2 text-stone-700">
              <ShoppingBag className="h-4 w-4" />
              {cart > 0 && (
                <span style={{ backgroundColor: forest }} className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold text-white">
                  {cart}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero — Full-bleed edge-to-edge barista banner with warm espresso gradient */}
      {isVisible('s-hero') && (
        <section style={{ backgroundColor: '#2E2A25' }} className="relative overflow-hidden text-white">
          <img
            src={content.heroImage || 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798613727/showcasehub/assets/brew-and-bloom/hero.jpg'}
            alt="Brew & Bloom Barista"
            className="absolute inset-0 hidden h-full w-full object-cover object-right lg:block"
          />
          <div
            className="pointer-events-none absolute inset-0 hidden lg:block"
            style={{
              background:
                'linear-gradient(90deg, rgba(35,30,24,0.96) 0%, rgba(35,30,24,0.86) 36%, rgba(35,30,24,0.38) 58%, rgba(35,30,24,0.0) 100%)',
            }}
          />
          <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-28">
            <div className="max-w-lg">
              <h1 className="font-serif text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-[56px]">
                {content.heroHeading}
              </h1>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-stone-200 sm:text-base">
                {content.heroDescription}
              </p>
              <img
                src={content.heroImage || 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798613727/showcasehub/assets/brew-and-bloom/hero.jpg'}
                alt="Brew & Bloom Barista"
                className="mt-6 h-60 w-full rounded-xl object-cover shadow-2xl sm:h-72 lg:hidden"
              />
              <div className="mt-6 flex flex-wrap gap-3 lg:mt-8">
                <a
                  href="#menu"
                  className="rounded-md bg-white px-6 py-3 text-xs font-bold text-stone-900 shadow-lg transition hover:bg-stone-100"
                >
                  {content.heroCtaText || 'Order Ahead for Pickup'}
                </a>
                <a
                  href="#menu"
                  className="rounded-md border border-white/40 bg-black/20 px-6 py-3 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-white/15"
                >
                  {content.heroSecondaryCta || 'Explore Seasonal Menu'}
                </a>
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-5 text-xs text-stone-200 lg:mt-9">
                <span className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" /> {content.hours}
                </span>
                <span className="flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> 4.9 Local Favorite
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Core Offerings */}
      {isVisible('s-highlights') && (
        <section className="mx-auto max-w-6xl px-4 py-14 text-center">
          <h2 className="font-serif text-3xl font-bold">Core Offerings & Highlights</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3 text-left">
            {[
              { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622830/showcasehub/assets/brew-pack/02-beans.jpg', t: 'Sustainably Sourced Beans', d: 'Direct-trade single-origin harvests roasted fresh every morning.' },
              { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622830/showcasehub/assets/brew-pack/03-bakery.jpg', t: 'In-House Bakery', d: 'Warm sourdough, flaky croissants, and seasonal tarts baked daily.' },
              { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622830/showcasehub/assets/brew-pack/04-workspace.jpg', t: 'Workspace Friendly', d: 'High-speed Wi-Fi, abundant outlets, and calm sunlit nooks.' },
            ].map(({ img, t, d }) => (
              <div key={t} className="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm">
                <img src={img} alt={t} className="h-36 w-full object-cover" />
                <div className="p-5">
                  <h3 className="font-serif text-lg font-bold">{t}</h3>
                  <p className="mt-1.5 text-xs text-stone-600">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Menu Explorer */}
      {isVisible('s-menu') && (
        <section id="menu" className="bg-[#EFEAE1] py-16">
          <div className="mx-auto max-w-6xl px-4 text-center">
            <h2 className="font-serif text-3xl font-bold">Menu Explorer</h2>
            <div className="mt-6 flex flex-wrap justify-center gap-4 border-b border-stone-300 pb-3 text-xs font-semibold">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-1 transition ${
                    activeTab === tab
                      ? 'border-b-2 text-stone-950 font-bold'
                      : 'text-stone-500 hover:text-stone-800'
                  }`}
                  style={{ borderColor: activeTab === tab ? forest : 'transparent' }}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 text-left">
              {menuItems.map((item) => (
                <div key={item.name} className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm transition hover:shadow-md">
                  <img src={item.img} alt={item.name} className="aspect-square w-full object-cover" />
                  <div className="flex flex-1 flex-col p-3.5">
                    <h3 className="font-serif text-sm font-bold leading-snug">{item.name}</h3>
                    <p className="mt-1 text-xs font-bold" style={{ color: forest }}>{item.price}</p>
                    <p className="mt-1 flex-1 text-[11px] text-stone-500">{item.desc}</p>
                    <button
                      onClick={() => setCart((c) => c + 1)}
                      style={{ backgroundColor: forest }}
                      className="mt-3 w-full rounded-md py-1.5 text-[11px] font-bold text-white hover:opacity-90"
                    >
                      Add to Order
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* From Farm to Cup */}
      {isVisible('s-roastery') && (
        <section className="mx-auto max-w-6xl px-4 py-16">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <img
                src="https://res.cloudinary.com/dbwurlw7/image/upload/v1798622830/showcasehub/assets/brew-pack/07-roastery.jpg"
                alt="Roastery"
                className="h-72 w-full rounded-2xl object-cover shadow-lg"
              />
            </div>
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                Our Roastery Story
              </p>
              <h2 className="mt-1 font-serif text-3xl font-bold">From Farm to Cup</h2>
              <p className="mt-3 text-xs leading-relaxed text-stone-600">
                We partner directly with small-holder growers in Ethiopia, Colombia, and Chikmagalur,
                roasting in small batches to highlight every bean’s natural sweetness.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                {[
                  { icon: Leaf, t: 'Ethical Sourcing' },
                  { icon: Flame, t: 'Precision Roasting' },
                  { icon: CupSoda, t: 'Fresh Brewing' },
                ].map(({ icon: Icon, t }) => (
                  <div key={t} className="rounded-xl bg-white p-3 shadow-sm">
                    <Icon className="mx-auto h-5 w-5" style={{ color: forest }} />
                    <p className="mt-1.5 text-[11px] font-bold">{t}</p>
                  </div>
                ))}
              </div>
              <button
                style={{ backgroundColor: forest }}
                className="mt-6 rounded-md px-5 py-2.5 text-xs font-bold text-white"
              >
                Shop Roasted Coffee Beans
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Order Ahead & App — Skip the Line, Earn Beans */}
      {isVisible('s-app') && (
        <section className="border-t border-stone-200/80 bg-[#F8F5F0] py-16">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-12">
            <div className="flex justify-center lg:col-span-5">
              <div className="w-60 rounded-[2.2rem] border-[8px] border-stone-900 bg-white p-3.5 shadow-2xl">
                <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-stone-200" />
                <p className="text-center font-serif text-xs font-bold text-stone-900">Order Ahead</p>
                <div className="mt-3 space-y-2.5">
                  {menuItems.slice(0, 3).map((m) => (
                    <div key={m.name} className="flex items-center gap-2.5 rounded-xl bg-[#F8F5F0] p-2">
                      <img src={m.img} alt={m.name} className="h-10 w-10 rounded-lg object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[10px] font-bold text-stone-900">{m.name}</p>
                        <p className="text-[10px] font-semibold" style={{ color: forest }}>{m.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  style={{ backgroundColor: forest }}
                  className="mt-3 w-full rounded-lg py-2 text-[10px] font-bold text-white"
                >
                  Express Pickup
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                Order Ahead & App
              </p>
              <h2 className="mt-1 font-serif text-3xl font-bold text-stone-900 sm:text-4xl">
                Skip the Line, Earn Beans
              </h2>
              <p className="mt-2 text-xs text-stone-600">
                Order your favorite single-origin brew before you arrive and earn rewards with every cup.
              </p>

              <div className="mt-7 grid gap-5 sm:grid-cols-3">
                {[
                  { n: '1', t: 'Select Location', d: 'Pick your nearest Brew & Bloom cafe.' },
                  { n: '2', t: 'Customize Drink', d: 'Oat milk, extra shot, or light ice.' },
                  { n: '3', t: 'Express Pickup', d: 'Grab straight from the pickup bar.' },
                ].map((s) => (
                  <div key={s.n}>
                    <span
                      style={{ backgroundColor: forest }}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white"
                    >
                      {s.n}
                    </span>
                    <h4 className="mt-2 font-serif text-sm font-bold text-stone-900">{s.t}</h4>
                    <p className="mt-0.5 text-[11px] text-stone-500">{s.d}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <div className="rounded-lg bg-stone-900 px-4 py-2 text-xs font-bold text-white">App Store</div>
                <div className="rounded-lg bg-stone-900 px-4 py-2 text-xs font-bold text-white">Google Play</div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Our Spaces */}
      {isVisible('s-spaces') && (
        <section className="bg-[#EFEAE1] py-14">
          <div className="mx-auto max-w-6xl px-4 text-center">
            <h2 className="font-serif text-3xl font-bold">Our Space is Your Space</h2>
            <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 text-left">
              {[
                { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622830/showcasehub/assets/brew-pack/06-drinks.jpg', t: 'Cozy Indoors', d: 'Warm natural wood and plush seating.' },
                { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622831/showcasehub/assets/brew-pack/08-outdoor.jpg', t: 'Pet-Friendly Patio', d: 'Sunlit garden space for furry friends.' },
                { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622830/showcasehub/assets/brew-pack/05-collab.jpg', t: 'Co-Working Nooks', d: 'Fast Wi-Fi and quiet focus tables.' },
                { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622830/showcasehub/assets/brew-pack/07-roastery.jpg', t: 'Weekend Live Acoustic', d: 'Soulful local artists every Saturday.' },
              ].map(({ img, t, d }) => (
                <div key={t} className="overflow-hidden rounded-xl bg-white shadow-sm">
                  <img src={img} alt={t} className="h-32 w-full object-cover" />
                  <div className="p-4">
                    <h3 className="font-serif text-sm font-bold">{t}</h3>
                    <p className="mt-1 text-[11px] text-stone-500">{d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Reviews */}
      {isVisible('s-reviews') && (
        <section className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-center font-serif text-3xl font-bold">Customer Love</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              { name: 'Hannah Miller', q: 'The Vanilla Oat Milk Latte and almond croissant are my daily morning ritual.' },
              { name: 'David Park', q: 'Best remote work cafe in town — fast Wi-Fi, calm acoustic music, incredible pour-overs.' },
              { name: 'Sofia Rossi', q: 'You can taste the care in every roast. Cozy interiors and the friendliest baristas!' },
            ].map((r) => (
              <div key={r.name} className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
                </div>
                <p className="mt-2 text-xs text-stone-600">“{r.q}”</p>
                <p className="mt-3 text-xs font-bold text-stone-900">{r.name}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-[#EFEAE1] py-12 text-xs text-stone-600">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="flex items-center gap-2 font-serif text-lg font-bold text-stone-900">
              <Coffee className="h-5 w-5" style={{ color: forest }} /> {business.logoText}
            </p>
            <p className="mt-2">{content.address}</p>
          </div>
          <div>
            <h4 className="font-bold text-stone-900">Opening Hours</h4>
            <p className="mt-2">{content.hours}</p>
            <p className="mt-1">{content.contactPhone}</p>
          </div>
          <div>
            <h4 className="font-bold text-stone-900">Quick Links</h4>
            <ul className="mt-2 space-y-1.5">
              {navItems.map((p) => (
                <li key={p.id}><Link to={`/business/${slug}/${p.slug}`}>{p.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-stone-900">Join Our Coffee Club</h4>
            <div className="mt-2 flex gap-2">
              <input placeholder="Email address" className="w-full rounded border border-stone-300 bg-white px-3 py-2 text-xs outline-none" />
              <button style={{ backgroundColor: forest }} className="rounded px-3 py-2 text-xs font-bold text-white">
                Sign Up
              </button>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-7xl border-t border-stone-300/60 px-4 pt-5 text-center text-[11px]">
          {content.footerText}
        </div>
      </footer>
    </div>
  );
}
