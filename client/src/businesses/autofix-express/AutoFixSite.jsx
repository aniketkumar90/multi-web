import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Wrench,
  Car,
  Bike,
  Phone,
  ShieldCheck,
  Star,
  Calendar,
  Truck,
  Video,
  FileText,
  BadgePercent,
  Check,
  MapPin,
} from 'lucide-react';

export default function AutoFixSite({ business }) {
  const [vehicleTab, setVehicleTab] = useState('car');
  const [estimateShown, setEstimateShown] = useState(false);
  const { content, colors, slug } = business;
  const amber = colors?.primary || '#F5A623';
  const dark = colors?.secondary || '#171D26';

  const isVisible = (id) => {
    const sec = business.sections?.find((s) => s.id === id);
    return sec ? sec.visible : true;
  };

  const navItems = (business.pages || []).filter((p) => p.enabled && p.slug !== '');

  return (
    <div className="min-h-screen bg-[#F4F6F8] font-sans text-slate-900">
      {/* Top Bar */}
      <header style={{ backgroundColor: dark }} className="sticky top-[var(--biz-nav-top,0px)] z-40 text-white shadow-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to={`/business/${slug}`} className="flex items-center gap-2">
            <Wrench className="h-5 w-5" style={{ color: amber }} />
            <span className="text-base font-extrabold tracking-tight">{business.logoText}</span>
          </Link>

          <div className="flex items-center gap-4 text-xs">
            <span className="hidden items-center gap-1.5 text-slate-300 sm:flex">
              <Phone className="h-3.5 w-3.5" style={{ color: amber }} />
              24/7 Hotline: <strong className="text-white">{content.contactPhone}</strong>
            </span>
            <a
              href="#packages"
              style={{ backgroundColor: amber, color: dark }}
              className="rounded-md px-3.5 py-1.5 text-xs font-bold transition hover:brightness-110"
            >
              {content.navbarCta || 'Schedule Service'}
            </a>
          </div>
        </div>
        <div className="hidden border-t border-white/10 bg-[#1d2430] sm:block">
          <nav className="mx-auto flex max-w-7xl items-center gap-6 px-4 py-2 text-[11px] font-medium text-slate-300 sm:px-6 lg:px-8">
            {navItems.map((p) => (
              <Link key={p.id} to={`/business/${slug}/${p.slug}`} className="hover:text-white">
                {p.title}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* Hero — Full-bleed workshop photo fading into dark slate */}
      {isVisible('s-hero') && (
        <section style={{ backgroundColor: dark }} className="relative overflow-hidden text-white">
          <img
            src={content.heroImage || 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798613725/showcasehub/assets/autofix-express/hero.jpg'}
            alt="AutoFix Workshop"
            className="absolute inset-y-0 right-0 hidden h-full w-full object-cover opacity-95 lg:block lg:w-[68%]"
          />
          <div
            className="pointer-events-none absolute inset-0 hidden lg:block"
            style={{
              background: `linear-gradient(90deg, ${dark} 0%, ${dark} 34%, rgba(23,29,38,0.68) 54%, rgba(23,29,38,0.12) 100%)`,
            }}
          />
          <div className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-12 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
            <div className="max-w-xl">
              <span
                className="inline-block rounded-full border px-3 py-1 text-[11px] font-semibold"
                style={{ borderColor: `${amber}66`, color: amber, backgroundColor: `${amber}1a` }}
              >
                Autocare Center & Repair Workshop
              </span>
              <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-5xl">
                {content.heroHeading}
              </h1>
              <p className="mt-4 max-w-md text-sm text-slate-300">{content.heroDescription}</p>
              <img
                src={content.heroImage || 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798613725/showcasehub/assets/autofix-express/hero.jpg'}
                alt="AutoFix Workshop"
                className="mt-6 h-56 w-full rounded-xl border border-white/10 object-cover shadow-2xl sm:h-72 lg:hidden"
              />
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#packages"
                  style={{ backgroundColor: amber, color: dark }}
                  className="rounded-md px-5 py-2.5 text-xs font-bold hover:brightness-110"
                >
                  {content.heroCtaText || 'Book Service Now'}
                </a>
                <a
                  href="#packages"
                  className="rounded-md border border-white/25 bg-black/25 px-5 py-2.5 text-xs font-semibold hover:bg-white/10"
                >
                  {content.heroSecondaryCta || 'Check Prices'}
                </a>
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-4 text-[11px] text-slate-300 lg:mt-8">
                <span className="flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> 4.8/5 Rated (11k+ Reviews)
                </span>
                <span className="flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-amber-400" /> 90-Day Service Warranty
                </span>
                <span className="flex items-center gap-1">
                  <Truck className="h-3.5 w-3.5 text-amber-400" /> Free Pick & Drop
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Floating Estimate Bar */}
      {isVisible('s-estimate') && (
        <section className="mx-auto -mt-10 max-w-5xl px-4 relative z-20">
          <div style={{ backgroundColor: '#1E2633' }} className="rounded-xl border border-white/10 p-5 text-white shadow-2xl">
            <div className="mb-4 flex gap-4 border-b border-white/10 pb-3 text-xs font-bold">
              <button
                onClick={() => setVehicleTab('car')}
                className="flex items-center gap-1.5 pb-1"
                style={{ color: vehicleTab === 'car' ? amber : '#94a3b8' }}
              >
                <Car className="h-4 w-4" /> Car
              </button>
              <button
                onClick={() => setVehicleTab('bike')}
                className="flex items-center gap-1.5 pb-1"
                style={{ color: vehicleTab === 'bike' ? amber : '#94a3b8' }}
              >
                <Bike className="h-4 w-4" /> Bike
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-4">
              <select className="rounded-lg border border-white/15 bg-slate-900 px-3 py-2.5 text-xs text-white outline-none">
                <option>Select Make / Model</option>
                <option>{vehicleTab === 'car' ? 'Hyundai Creta' : 'Royal Enfield Classic'}</option>
                <option>{vehicleTab === 'car' ? 'Honda City' : 'Yamaha MT-15'}</option>
              </select>
              <select className="rounded-lg border border-white/15 bg-slate-900 px-3 py-2.5 text-xs text-white outline-none">
                <option>Select Service Type</option>
                <option>Periodic Servicing</option>
                <option>Brake & Clutch Repair</option>
                <option>AC & Cooling Service</option>
              </select>
              <input
                type="tel"
                placeholder="Enter Phone Number"
                className="rounded-lg border border-white/15 bg-slate-900 px-3 py-2.5 text-xs text-white outline-none"
              />
              <button
                onClick={() => setEstimateShown(true)}
                style={{ backgroundColor: amber, color: dark }}
                className="rounded-lg px-4 py-2.5 text-xs font-bold hover:brightness-110"
              >
                {estimateShown ? 'Est: ₹2,499 – ₹3,999' : 'Get Instant Estimate'}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Core Services */}
      {isVisible('s-services') && (
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-extrabold sm:text-3xl">
            Core Services & Specialized Care
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622831/showcasehub/assets/autofix-pack/02-periodic.jpg', title: 'Periodic Servicing', desc: 'Complete oil change, filters, and 40-point check.' },
              { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622831/showcasehub/assets/autofix-pack/03-brake.jpg', title: 'Brake & Clutch Repair', desc: 'Genuine brake pads, rotor resurfacing & clutch kits.' },
              { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622831/showcasehub/assets/autofix-pack/04-ac.jpg', title: 'AC & Heating Service', desc: 'Gas top-up, condenser cleaning & cooling diagnostics.' },
              { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622831/showcasehub/assets/autofix-pack/05-alignment.jpg', title: 'Wheel Alignment & Balancing', desc: 'Laser 3D alignment for smooth, safe highway drives.' },
              { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622831/showcasehub/assets/autofix-pack/06-engine.jpg', title: 'Engine Diagnosis & Tuning', desc: 'OBD computer scanning and precision tuning.' },
              { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622831/showcasehub/assets/autofix-pack/07-paint.jpg', title: 'Denting & Painting', desc: 'Factory-matched paint booth and panel restoration.' },
              { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622831/showcasehub/assets/autofix-pack/02-periodic.jpg', title: 'Battery & Electricals', desc: 'Amaron/Exide replacements and wiring checks.' },
            ].map((s) => (
              <div key={s.title} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <img src={s.img} alt={s.title} className="h-32 w-full object-cover" />
                <div className="p-4">
                  <h3 className="text-sm font-bold text-slate-900">{s.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Dark Pricing Packages */}
      {isVisible('s-packages') && (
        <section id="packages" style={{ backgroundColor: dark }} className="py-16 text-white">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center text-2xl font-extrabold sm:text-3xl">
              Standard Pricing Packages
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {[
                { name: 'Basic Servicing', price: '₹2,499', features: ['Engine Oil Change', 'Oil Filter Replacement', 'Coolant Top-Up', 'Car Wash & Vacuum'] },
                { name: 'Comprehensive Care', price: '₹4,299', popular: true, features: ['Synthetic Oil Change', 'Brake Pad Cleaning', 'AC Filter Check', 'Wheel Alignment', 'Full OBD Scan'] },
                { name: 'Elite Performance', price: '₹6,499', features: ['Full Ceramic Wash', 'AC Gas Refill', 'Injector Cleaning', 'Suspension Check', '90-Day Warranty'] },
              ].map((pkg) => (
                <div
                  key={pkg.name}
                  className="flex flex-col rounded-xl border p-6"
                  style={{
                    backgroundColor: '#1E2532',
                    borderColor: pkg.popular ? amber : 'rgba(255,255,255,0.12)',
                  }}
                >
                  <h3 className="text-base font-bold">{pkg.name}</h3>
                  <p className="mt-1 text-2xl font-extrabold" style={{ color: amber }}>{pkg.price}</p>
                  <ul className="mt-5 flex-1 space-y-2 text-xs text-slate-300">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5" style={{ color: amber }} /> {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    style={{
                      backgroundColor: pkg.popular ? amber : 'transparent',
                      color: pkg.popular ? dark : '#fff',
                      borderColor: amber,
                    }}
                    className="mt-6 w-full rounded-lg border py-2.5 text-xs font-bold hover:brightness-110"
                  >
                    Book Package
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* How It Works */}
      {isVisible('s-steps') && (
        <section className="mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold">How It Works (4 Steps)</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-4">
            {[
              { icon: Calendar, t: '1. Book Online' },
              { icon: Truck, t: '2. Free Pickup' },
              { icon: Video, t: '3. Live Video Approval' },
              { icon: ShieldCheck, t: '4. Delivered Fresh' },
            ].map(({ icon: Icon, t }) => (
              <div key={t} className="flex flex-col items-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-amber-400">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-3 text-xs font-bold">{t}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 24/7 Roadside Banner */}
      {isVisible('s-roadside') && (
        <section className="mx-auto max-w-5xl px-4 pb-16">
          <div
            style={{ backgroundColor: dark }}
            className="grid overflow-hidden rounded-2xl text-white md:grid-cols-12 shadow-xl"
          >
            <div className="p-8 md:col-span-7 flex flex-col justify-center">
              <h3 className="text-2xl font-extrabold">24/7 Roadside Assistance & Emergency Towing</h3>
              <p className="mt-2 text-xs text-slate-300">
                Flat tyre, dead battery, fuel delivery, or breakdown towing — our rescue unit reaches you in under 30 minutes.
              </p>
              <a
                href={`tel:${content.contactPhone}`}
                style={{ backgroundColor: amber, color: dark }}
                className="mt-5 inline-flex w-fit items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-bold"
              >
                <Phone className="h-4 w-4" /> Call {content.contactPhone}
              </a>
            </div>
            <div className="md:col-span-5">
              <img
                src="https://res.cloudinary.com/dbwurlw7/image/upload/v1798622831/showcasehub/assets/autofix-pack/08-roadside.jpg"
                alt="Roadside Assistance"
                className="h-full min-h-[200px] w-full object-cover"
              />
            </div>
          </div>
        </section>
      )}

      {/* Why Choose AutoFix */}
      {isVisible('s-why') && (
        <section className="border-t border-slate-200 bg-white py-14">
          <div className="mx-auto max-w-6xl px-4 text-center">
            <h2 className="text-2xl font-extrabold">Why Choose AutoFix</h2>
            <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-5">
              {[
                { icon: Car, t: 'Multi-Brand Expertise' },
                { icon: Wrench, t: 'Genuine OEM Spares' },
                { icon: Video, t: 'Live Video Updates' },
                { icon: FileText, t: 'Digital Invoicing' },
                { icon: BadgePercent, t: '100% Fixed Price' },
              ].map(({ icon: Icon, t }) => (
                <div key={t} className="flex flex-col items-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-900">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="mt-2.5 text-xs font-bold text-slate-800">{t}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Customer Reviews & Live Ratings */}
      {isVisible('s-reviews') && (
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-extrabold text-slate-900">
            Customer Reviews & Live Ratings
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-900">Vikram Singh</p>
                  <p className="text-[10px] text-slate-500">Hyundai Creta • Periodic Service</p>
                </div>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">Verified</span>
              </div>
              <div className="mt-2 flex text-amber-400">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                “Transparent upfront pricing and live video updates from the mechanic. Best doorstep car service experience!”
              </p>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <img
                src="https://res.cloudinary.com/dbwurlw7/image/upload/v1798622831/showcasehub/assets/autofix-pack/07-paint.jpg"
                alt="Before and after service"
                className="h-36 w-full object-cover"
              />
              <div className="flex items-center justify-between px-4 py-2.5 text-[11px]">
                <span className="font-bold text-slate-900">Denting & Ceramic Finish</span>
                <span className="font-semibold text-amber-600">Before / After</span>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-900">Google & Trustpilot</p>
                  <p className="text-[10px] text-slate-500">11,400+ Verified Reviews</p>
                </div>
                <span className="text-sm font-extrabold text-slate-900">4.8/5</span>
              </div>
              <div className="mt-2 flex text-amber-400">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                “Emergency roadside rescue arrived in 22 minutes at midnight and got us back on the road safely.”
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer style={{ backgroundColor: dark }} className="py-12 text-xs text-slate-400">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-4 sm:px-6 lg:px-8">
          <div>
            <p className="flex items-center gap-2 text-base font-extrabold text-white">
              <Wrench className="h-4 w-4" style={{ color: amber }} /> {business.logoText}
            </p>
            <p className="mt-3 flex items-start gap-1.5">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: amber }} />
              {content.address}
            </p>
          </div>
          <div>
            <h4 className="font-bold text-white">Workshop Locations</h4>
            <img src="https://res.cloudinary.com/dbwurlw7/image/upload/v1798614587/showcasehub/assets/autofix-express/map.jpg" alt="Workshop Map" className="mt-2 h-24 w-full rounded-lg border border-white/10 object-cover" />
          </div>
          <div>
            <h4 className="font-bold text-white">Quick Links</h4>
            <ul className="mt-3 space-y-1.5">
              {navItems.map((p) => (
                <li key={p.id}>
                  <Link to={`/business/${slug}/${p.slug}`} className="hover:text-white">{p.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white">Brand Partners</h4>
            <p className="mt-3 font-bold text-slate-200 tracking-wide">BOSCH • Castrol • Mobil 1</p>
          </div>
          <div>
            <h4 className="font-bold text-white">24/7 Hotline</h4>
            <p className="mt-2 text-lg font-extrabold" style={{ color: amber }}>{content.contactPhone}</p>
            <p className="mt-1">{content.hours}</p>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-7xl border-t border-white/10 px-4 pt-6 text-center text-[11px]">
          {content.footerText}
        </div>
      </footer>
    </div>
  );
}
