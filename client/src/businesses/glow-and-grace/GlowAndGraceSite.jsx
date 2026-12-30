import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Sparkles, ShieldCheck, Coffee, Flower2, Check, Phone, MapPin } from 'lucide-react';

export default function GlowAndGraceSite({ business }) {
  const [booked, setBooked] = useState(false);
  const { content, colors, slug } = business;
  const goldTan = colors?.primary || '#C8A27C';
  const espresso = colors?.secondary || '#4A3B34';
  const cream = colors?.background || '#FAF6F1';

  const isVisible = (id) => {
    const sec = business.sections?.find((s) => s.id === id);
    return sec ? sec.visible : true;
  };

  const navItems = (business.pages || []).filter((p) => p.enabled && p.slug !== '');

  return (
    <div style={{ backgroundColor: cream, color: espresso }} className="min-h-screen font-sans">
      {/* Top promo bar */}
      <div className="border-b border-stone-200/80 bg-[#F3ECE3] px-4 py-1.5 text-[11px]">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <span className="font-medium">Book Online & Get 15% Off Your First Visit</span>
          <span className="inline-flex items-center gap-1 font-semibold">
            <Phone className="h-3 w-3" /> {content.contactPhone}
          </span>
        </div>
      </div>

      {/* Navbar */}
      <header className="sticky top-[var(--biz-nav-top,0px)] z-40 border-b border-stone-200/80 bg-[#FAF6F1]/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to={`/business/${slug}`} className="flex items-center gap-2">
            <Flower2 className="h-6 w-6" style={{ color: goldTan }} />
            <span className="font-serif text-xl font-bold tracking-tight">{business.logoText}</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-stone-700">
            {navItems.map((p) => (
              <Link key={p.id} to={`/business/${slug}/${p.slug}`} className="hover:text-stone-950">
                {p.title}
              </Link>
            ))}
          </nav>

          <a
            href="#booking"
            style={{ backgroundColor: espresso }}
            className="rounded-md px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
          >
            {content.navbarCta || 'Book Appointment'}
          </a>
        </div>
      </header>

      {/* Hero — Full-bleed edge-to-edge spa banner with smooth taupe gradient */}
      {isVisible('s-hero') && (
        <section style={{ backgroundColor: '#564741' }} className="relative text-white">
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              src={content.heroImage || 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798624288/showcasehub/assets/glow-and-grace/hero-final.jpg'}
              alt="Glow & Grace Spa"
              className="hidden h-full w-full object-cover object-center lg:block lg:ml-[18%] lg:w-[82%]"
            />
            <div
              className="absolute inset-0 hidden lg:block"
              style={{
                background:
                  'linear-gradient(90deg, #564741 0%, #564741 26%, rgba(86,71,65,0.88) 42%, rgba(86,71,65,0.22) 64%, rgba(86,71,65,0.0) 100%)',
              }}
            />
          </div>
          <div className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 lg:px-8 lg:py-28">
            <div className="max-w-xl">
              <h1 className="font-serif text-3xl font-bold leading-[1.12] sm:text-5xl lg:text-[54px]">
                {content.heroHeading}
              </h1>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-stone-200 sm:text-base">
                {content.heroDescription}
              </p>
              <img
                src={content.heroImage || 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798624288/showcasehub/assets/glow-and-grace/hero-final.jpg'}
                alt="Glow & Grace Spa"
                className="mt-6 h-60 w-full rounded-xl object-cover object-center shadow-xl sm:h-72 lg:hidden"
              />
              <div className="mt-6 flex flex-wrap gap-3 lg:mt-8">
                <a
                  href="#booking"
                  style={{ backgroundColor: goldTan }}
                  className="rounded-md px-6 py-3 text-xs font-bold text-stone-950 shadow-lg transition hover:brightness-105"
                >
                  {content.heroCtaText || 'Book an Appointment'}
                </a>
                <a
                  href="#services"
                  className="rounded-md border border-white/40 bg-black/15 px-6 py-3 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-white/15"
                >
                  {content.heroSecondaryCta || 'Explore Services'}
                </a>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-4 left-1/2 z-20 -translate-x-1/2 rounded-full border border-stone-200 bg-white px-5 py-1.5 text-xs font-semibold text-stone-800 shadow-md whitespace-nowrap">
            <span className="text-amber-500">★</span> {content.bannerStat || 'Rated 4.9/5 by 2,560+ Happy Guests'}
          </div>
        </section>
      )}

      {/* Signature Services */}
      {isVisible('s-services') && (
        <section id="services" className="mx-auto max-w-6xl px-4 pb-16 pt-20 text-center">
          <h2 className="font-serif text-3xl font-bold">Our Signature Services</h2>
          <p className="mt-1 text-xs text-stone-500">Curated treatments designed for timeless beauty</p>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {[
              { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622827/showcasehub/assets/glow-pack/02-hair.jpg', title: 'Hair Styling & Coloring', desc: 'Balayage, Keratin, Cuts', price: '$120+' },
              { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622827/showcasehub/assets/glow-pack/03-facial.jpg', title: 'Luxury Facials & Skincare', desc: 'Hydra & Organic Glow', price: '$150+' },
              { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622827/showcasehub/assets/glow-pack/04-spa.jpg', title: 'Spa & Body Therapies', desc: 'Deep Tissue, Aromatherapy', price: '$140+' },
              { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622828/showcasehub/assets/glow-pack/05-bridal.jpg', title: 'Bridal & Occasion Makeover', desc: 'Editorial Hair & Makeup', price: '$280+' },
              { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622828/showcasehub/assets/glow-pack/06-nails.jpg', title: 'Grooming & Nails', desc: 'Manicure, Pedicure, Gel', price: '$50+' },
            ].map((s) => (
              <div key={s.title} className="overflow-hidden rounded-xl border border-stone-200 bg-white text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <img src={s.img} alt={s.title} className="h-28 w-full object-cover" />
                <div className="p-4">
                  <h3 className="font-serif text-sm font-bold leading-snug">{s.title}</h3>
                  <p className="mt-1 text-[11px] text-stone-500">{s.desc}</p>
                  <p className="mt-2.5 text-xs font-bold" style={{ color: espresso }}>{s.price}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Packages */}
      {isVisible('s-packages') && (
        <section className="bg-[#F3ECE3] py-16">
          <div className="mx-auto max-w-6xl px-4 text-center">
            <h2 className="font-serif text-3xl font-bold">Popular Packages & Curated Rituals</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3 text-left">
              {[
                { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622828/showcasehub/assets/glow-pack/05-bridal.jpg', name: 'The Bridal Glow Ritual', desc: 'Pre-bridal facial, hair spa, nail artistry & trial styling.' },
                { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622827/showcasehub/assets/glow-pack/04-spa.jpg', name: 'Weekend Rejuvenation', desc: '60-min aromatherapy massage, botanical facial & blow-dry.' },
                { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622827/showcasehub/assets/glow-pack/02-hair.jpg', name: 'Unisex Grooming Deluxe', desc: 'Precision haircut, scalp therapy, manicure & express facial.' },
              ].map((p) => (
                <div key={p.name} className="flex flex-col overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm">
                  <img src={p.img} alt={p.name} className="h-36 w-full object-cover" />
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-serif text-lg font-bold">{p.name}</h3>
                    <p className="mt-1.5 flex-1 text-xs leading-relaxed text-stone-600">{p.desc}</p>
                    <a
                      href="#booking"
                      style={{ backgroundColor: espresso }}
                      className="mt-4 inline-block w-fit rounded-md px-4 py-2 text-xs font-semibold text-white"
                    >
                      View Package Details
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Experience */}
      {isVisible('s-experience') && (
        <section className="mx-auto max-w-6xl px-4 py-16">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <img
                src="https://res.cloudinary.com/dbwurlw7/image/upload/v1798622828/showcasehub/assets/glow-pack/07-interior.jpg"
                alt="Glow & Grace Interior"
                className="h-72 w-full rounded-2xl object-cover shadow-lg"
              />
            </div>
            <div className="lg:col-span-6">
              <h2 className="font-serif text-3xl font-bold">The Glow & Grace Experience</h2>
              <ul className="mt-6 space-y-4 text-xs text-stone-700">
                {[
                  { icon: Flower2, t: '100% Organic & Luxury Botanical Products' },
                  { icon: Star, t: 'Master Stylists & Certified Wellness Therapists' },
                  { icon: ShieldCheck, t: 'Hospital-Grade Hygienic & Sterile Suites' },
                  { icon: Coffee, t: 'Complimentary Herbal Teas & Sanctuary Beverages' },
                ].map(({ icon: Icon, t }) => (
                  <li key={t} className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3ECE3]" style={{ color: goldTan }}>
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-semibold">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Master Stylists */}
      {isVisible('s-stylists') && (
        <section className="bg-[#F3ECE3] py-16">
          <div className="mx-auto max-w-6xl px-4 text-center">
            <h2 className="font-serif text-3xl font-bold">Meet Our Master Stylists & Therapists</h2>
            <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
              {[
                { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622828/showcasehub/assets/glow-pack/08-stylists.jpg', name: 'Elena Bennett', role: 'Creative Hair Director' },
                { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622828/showcasehub/assets/glow-pack/08-stylists.jpg', name: 'Maya Kapoor', role: 'Senior Aesthetician' },
                { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622828/showcasehub/assets/glow-pack/08-stylists.jpg', name: 'Clara Roberts', role: 'Bridal Makeup Artist' },
                { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622828/showcasehub/assets/glow-pack/08-stylists.jpg', name: 'Sana Mirza', role: 'Holistic Spa Lead' },
              ].map((s) => (
                <div key={s.name} className="overflow-hidden rounded-xl bg-white shadow-sm">
                  <img src={s.img} alt={s.name} className="h-44 w-full object-cover object-top" />
                  <div className="p-4">
                    <h3 className="font-serif text-base font-bold">{s.name}</h3>
                    <p className="text-[11px] text-stone-500">{s.role}</p>
                    <a
                      href="#booking"
                      style={{ backgroundColor: espresso }}
                      className="mt-3 block rounded-md py-2 text-[11px] font-semibold text-white"
                    >
                      Book with {s.name.split(' ')[0]}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Client Testimonials & Instagram Feed */}
      {isVisible('s-social') && (
        <section className="mx-auto max-w-6xl px-4 py-14">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-6">
              <h2 className="font-serif text-2xl font-bold">Client Testimonials</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {[
                  { name: 'Hannah Grant', q: 'The most serene spa experience. My hair and skin have never felt healthier!' },
                  { name: 'Aishwarya Rao', q: 'Bridal trial was perfection. Everyone loved the natural luminous finish.' },
                ].map((r) => (
                  <div key={r.name} className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-stone-600">“{r.q}”</p>
                    <p className="mt-3 text-xs font-bold text-stone-900">{r.name}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6">
              <h2 className="font-serif text-2xl font-bold">Instagram</h2>
              <div className="mt-5 grid grid-cols-3 gap-2.5">
                {['ig1', 'ig2', 'ig3', 'ig4', 'ig5', 'ig6'].map((k) => (
                  <img
                    key={k}
                    src={`/assets/glow-and-grace/${k}.jpg`}
                    alt="Glow & Grace Instagram"
                    className="h-24 w-full rounded-lg object-cover shadow-sm"
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Appointment Booking */}
      {isVisible('s-booking') && (
        <section id="booking" className="mx-auto max-w-5xl px-4 py-16">
          <div className="rounded-2xl border border-stone-200 bg-white p-7 shadow-lg sm:p-9">
            <h2 className="text-center font-serif text-2xl font-bold sm:text-3xl">
              Appointment Booking Form
            </h2>
            <p className="mt-1 text-center text-xs text-stone-500">Simple 3-step inline reservation</p>
            {booked ? (
              <div className="mt-6 flex flex-col items-center text-center">
                <Check className="h-10 w-10 text-emerald-600" />
                <p className="mt-2 font-serif text-lg font-bold">Reservation Confirmed!</p>
                <p className="text-xs text-stone-500">We look forward to welcoming you at Glow & Grace.</p>
              </div>
            ) : (
              <div className="mt-7 grid gap-4 sm:grid-cols-4">
                <select className="rounded-lg border border-stone-300 bg-[#FAF6F1] px-3 py-2.5 text-xs outline-none">
                  <option>Select Service</option>
                  <option>Hair Styling & Coloring</option>
                  <option>Luxury Facial</option>
                  <option>Bridal Makeover</option>
                </select>
                <select className="rounded-lg border border-stone-300 bg-[#FAF6F1] px-3 py-2.5 text-xs outline-none">
                  <option>Choose Stylist</option>
                  <option>Elena Bennett</option>
                  <option>Maya Kapoor</option>
                  <option>Clara Roberts</option>
                </select>
                <input
                  type="date"
                  className="rounded-lg border border-stone-300 bg-[#FAF6F1] px-3 py-2.5 text-xs outline-none"
                />
                <button
                  onClick={() => setBooked(true)}
                  style={{ backgroundColor: goldTan }}
                  className="rounded-lg px-4 py-2.5 text-xs font-bold text-stone-950 hover:brightness-105"
                >
                  Confirm Booking
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-stone-200 bg-[#F3ECE3] py-12 text-xs text-stone-600">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="flex items-center gap-2 font-serif text-lg font-bold text-stone-900">
              <Flower2 className="h-5 w-5" style={{ color: goldTan }} /> {business.logoText}
            </p>
            <p className="mt-2">{content.contactPhone}</p>
            <p>{content.contactEmail}</p>
          </div>
          <div>
            <h4 className="font-bold text-stone-900">Hours & Location</h4>
            <p className="mt-2">{content.hours}</p>
            <p className="mt-1 flex items-start gap-1">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {content.address}
            </p>
          </div>
          <div>
            <h4 className="font-bold text-stone-900">Service Menu</h4>
            <ul className="mt-2 space-y-1.5">
              {navItems.map((p) => (
                <li key={p.id}><Link to={`/business/${slug}/${p.slug}`}>{p.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-stone-900">Newsletter</h4>
            <div className="mt-2 flex gap-2">
              <input placeholder="Email address" className="w-full rounded border border-stone-300 bg-white px-3 py-2 text-xs outline-none" />
              <button style={{ backgroundColor: espresso }} className="rounded px-3 py-2 text-xs font-semibold text-white">
                Subscribe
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
