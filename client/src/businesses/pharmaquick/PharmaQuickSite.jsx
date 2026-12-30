import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Search,
  ShoppingCart,
  MapPin,
  Upload,
  FileText,
  Truck,
  FlaskConical,
  Stethoscope,
  Baby,
  HeartPulse,
  ShieldCheck,
  Clock,
  Percent,
  Star,
} from 'lucide-react';

export default function PharmaQuickSite({ business }) {
  const [cartCount, setCartCount] = useState(0);
  const { content, colors, slug } = business;
  const teal = colors?.primary || '#0D9488';

  const isVisible = (id) => {
    const sec = business.sections?.find((s) => s.id === id);
    return sec ? sec.visible : true;
  };

  const navItems = (business.pages || []).filter((p) => p.enabled && p.slug !== '');

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {/* Top strip */}
      <div style={{ backgroundColor: teal }} className="py-1.5 text-center text-[11px] font-medium text-white px-4">
        Emergency Medicine Delivery 24/7 &nbsp;|&nbsp; Free Doctor Consultation on First Order &nbsp;|&nbsp; Upload Prescription to Order
      </div>

      {/* Header */}
      <header className="sticky top-[var(--biz-nav-top,0px)] z-40 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link to={`/business/${slug}`} className="flex items-center gap-2 shrink-0">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-lg text-white"
              style={{ backgroundColor: teal }}
            >
              <Plus className="h-5 w-5 stroke-[3]" />
            </span>
            <span className="text-lg font-extrabold tracking-tight" style={{ color: teal }}>
              {business.logoText}
            </span>
          </Link>

          <div className="hidden items-center gap-1 text-xs text-slate-600 lg:flex">
            <MapPin className="h-3.5 w-3.5" style={{ color: teal }} />
            <span>Delivering to <strong className="text-slate-900">Gurugram, Sector 45</strong></span>
          </div>

          <div className="relative hidden flex-1 max-w-md md:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search medicines, wellness products, baby care..."
              className="w-full rounded-full border border-slate-200 bg-slate-50 py-2 pl-9 pr-4 text-xs outline-none focus:border-teal-500"
            />
          </div>

          <div className="flex items-center gap-3">
            <button className="relative rounded-full p-2 text-slate-700 hover:bg-slate-100">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span
                  style={{ backgroundColor: teal }}
                  className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold text-white"
                >
                  {cartCount}
                </span>
              )}
            </button>
            <button
              style={{ backgroundColor: teal }}
              className="rounded-lg px-4 py-2 text-xs font-bold text-white hover:brightness-110"
            >
              {content.navbarCta || 'Login / Register'}
            </button>
          </div>
        </div>

        <nav className="hidden border-t border-slate-100 bg-white sm:block">
          <div className="mx-auto flex max-w-7xl items-center gap-6 px-4 py-2 text-xs font-medium text-slate-600 sm:px-6 lg:px-8">
            {navItems.map((p) => (
              <Link key={p.id} to={`/business/${slug}/${p.slug}`} className="hover:text-teal-700">
                {p.title}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      {/* Hero — Full-bleed soft mint banner fading smoothly into pharmacist photo */}
      {isVisible('s-hero') && (
        <section className="relative overflow-hidden bg-[#E6F7F5]">
          <img
            src={content.heroImage || 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798613733/showcasehub/assets/pharmaquick/hero.jpg'}
            alt="PharmaQuick Pharmacist"
            className="absolute inset-0 hidden h-full w-full object-cover object-right lg:block"
          />
          <div
            className="pointer-events-none absolute inset-0 hidden lg:block"
            style={{
              background:
                'linear-gradient(90deg, #E6F7F5 0%, #EDFBF8 36%, rgba(230,247,245,0.85) 52%, rgba(230,247,245,0.0) 76%)',
            }}
          />
          <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-24">
            <div className="max-w-xl">
              <h1 className="text-3xl font-extrabold leading-tight text-slate-900 sm:text-5xl">
                Genuine Medicines Delivered to Your Doorstep in{' '}
                <span style={{ color: teal }}>15 Minutes</span>
              </h1>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-700 sm:text-base">
                {content.heroDescription}
              </p>
              <img
                src={content.heroImage || 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798613733/showcasehub/assets/pharmaquick/hero.jpg'}
                alt="PharmaQuick Pharmacist"
                className="mt-6 h-60 w-full rounded-2xl object-cover shadow-lg sm:h-72 lg:hidden"
              />
              <div className="mt-6 flex flex-wrap gap-3 lg:mt-7">
                <a
                  href="#prescription"
                  style={{ backgroundColor: teal }}
                  className="inline-flex items-center gap-2 rounded-lg px-6 py-3 text-xs font-bold text-white shadow-lg transition hover:brightness-110"
                >
                  <Upload className="h-3.5 w-3.5" />
                  {content.heroCtaText || 'Upload Prescription'}
                </a>
                <a
                  href="#bestsellers"
                  className="rounded-lg border border-slate-300 bg-white/90 px-6 py-3 text-xs font-bold text-slate-700 backdrop-blur-sm transition hover:bg-white"
                >
                  {content.heroSecondaryCta || 'Browse Medicines'}
                </a>
              </div>
              <p className="mt-6 text-xs font-semibold text-slate-700 lg:mt-7">
                ✓ {content.bannerStat}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 3 Steps */}
      {isVisible('s-steps') && (
        <section className="mx-auto max-w-5xl px-4 py-14 text-center">
          <h2 className="text-2xl font-extrabold">How to Order Medicines in 3 Steps</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {[
              { n: '1', icon: FileText, t: 'Upload Prescription / Search' },
              { n: '2', icon: Stethoscope, t: 'Pharmacist Verifies Order' },
              { n: '3', icon: Truck, t: 'Express 15-Min Delivery' },
            ].map(({ n, icon: Icon, t }) => (
              <div key={n} className="flex flex-col items-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-50 text-teal-700 ring-1 ring-teal-200">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-3 text-xs font-bold">{t}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Categories */}
      {isVisible('s-categories') && (
        <section className="bg-[#F0FDFA] py-14">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="text-center text-2xl font-extrabold">Main Service Categories</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { icon: Plus, title: 'Order Medicines', desc: 'Rx & OTC certified drugs' },
                { icon: FlaskConical, title: 'Book Lab Tests', desc: 'Full body checkups at home' },
                { icon: Stethoscope, title: 'Consult Doctor Online', desc: 'Certified specialists 24/7' },
                { icon: HeartPulse, title: 'Wellness & Nutrition', desc: 'Vitamins, protein & supplements' },
                { icon: Baby, title: 'Baby & Mother Care', desc: 'Gentle essentials & nutrition' },
                { icon: ShieldCheck, title: 'Chronic Disease Care', desc: 'Diabetes & cardiac refill packs' },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex items-center gap-4 rounded-xl border border-teal-100 bg-white p-5 shadow-sm">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold">{title}</h3>
                    <p className="text-xs text-slate-500">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Best Sellers */}
      {isVisible('s-bestsellers') && (
        <section id="bestsellers" className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-center text-2xl font-extrabold">Best Sellers & Seasonal Essentials</h2>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {[
              { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798614597/showcasehub/assets/pharmaquick/prod1.jpg', name: 'Multivitamins & Minerals', qty: '60 tabs', price: '₹399' },
              { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798614597/showcasehub/assets/pharmaquick/prod2.jpg', name: 'Blood Pressure Monitor', qty: 'Digital', price: '₹1,499' },
              { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798614597/showcasehub/assets/pharmaquick/prod3.jpg', name: 'Paracetamol 650mg', qty: 'Strip of 15', price: '₹34' },
              { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798614597/showcasehub/assets/pharmaquick/prod4.jpg', name: 'Whey Protein Isolate', qty: '1 kg', price: '₹2,199' },
              { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798614597/showcasehub/assets/pharmaquick/prod5.jpg', name: 'First Aid Emergency Kit', qty: '24 items', price: '₹549' },
            ].map((item) => (
              <div key={item.name} className="flex flex-col rounded-xl border border-slate-200 bg-white p-3.5 text-center shadow-sm transition hover:shadow-md">
                <div className="mb-3 flex h-28 items-center justify-center overflow-hidden rounded-lg bg-white">
                  <img src={item.img} alt={item.name} className="h-full w-full object-contain" />
                </div>
                <p className="text-xs font-bold text-slate-900 line-clamp-2">{item.name}</p>
                <p className="text-[11px] text-slate-500">{item.qty}</p>
                <p className="mt-1 text-sm font-extrabold text-slate-900">{item.price}</p>
                <button
                  onClick={() => setCartCount((c) => c + 1)}
                  style={{ backgroundColor: teal }}
                  className="mt-3 rounded-lg py-1.5 text-[11px] font-bold text-white hover:brightness-110"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Lab Tests */}
      {isVisible('s-labs') && (
        <section className="bg-[#F0FDFA] py-14">
          <div className="mx-auto max-w-5xl px-4 text-center">
            <h2 className="text-2xl font-extrabold">Lab Tests & Health Packages</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3 text-left">
              {[
                { name: 'Full Body Checkup (72 tests)', price: '₹799' },
                { name: 'Diabetes Screening Package', price: '₹499' },
                { name: 'Cardiac Health Screening', price: '₹1,299' },
              ].map((t) => (
                <div key={t.name} className="rounded-xl border border-teal-100 bg-white p-5 shadow-sm">
                  <h3 className="text-sm font-bold">{t.name}</h3>
                  <p className="mt-1 text-xs text-slate-500">Free home sample collection & digital report in 12 hrs.</p>
                  <p className="mt-3 text-lg font-extrabold" style={{ color: teal }}>{t.price}</p>
                </div>
              ))}
            </div>
            <button
              style={{ backgroundColor: teal }}
              className="mt-7 rounded-lg px-6 py-2.5 text-xs font-bold text-white"
            >
              Book Home Sample Collection
            </button>
          </div>
        </section>
      )}

      {/* Why Trust */}
      {isVisible('s-trust') && (
        <section className="mx-auto max-w-5xl px-4 py-14 text-center">
          <h2 className="text-2xl font-extrabold">Why India Trusts PharmaQuick</h2>
          <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              { icon: ShieldCheck, t: '100% Certified Genuine Drugs' },
              { icon: Clock, t: '24/7 Express & Cold-Chain' },
              { icon: Stethoscope, t: 'Free Prescription Review' },
              { icon: Percent, t: 'Up to 25% Off Refills' },
            ].map(({ icon: Icon, t }) => (
              <div key={t} className="flex flex-col items-center">
                <Icon className="h-7 w-7" style={{ color: teal }} />
                <p className="mt-2.5 text-xs font-bold">{t}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Prescription Banner */}
      {isVisible('s-prescription') && (
        <section id="prescription" className="mx-auto max-w-5xl px-4 pb-14">
          <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-teal-200 bg-[#E6F7F5] p-7 sm:flex-row">
            <div>
              <h3 className="text-xl font-extrabold text-slate-900">Have a Prescription? Let Our Pharmacist Handle It</h3>
              <p className="mt-1 text-xs text-slate-600">Upload a photo or call {content.contactPhone}</p>
            </div>
            <button
              style={{ backgroundColor: teal }}
              className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-bold text-white"
            >
              <Upload className="h-4 w-4" /> Upload Prescription Now
            </button>
          </div>
        </section>
      )}

      {/* Download App & Customer Feedback */}
      <section className="border-t border-slate-200 bg-white py-14">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5">
            <h3 className="text-xl font-extrabold text-slate-900">Download PharmaQuick App</h3>
            <p className="mt-1.5 text-xs text-slate-600">
              Scan QR code for Android & iOS — unlock express 15-min delivery & chronic refill reminders.
            </p>
            <div className="mt-5 flex items-center gap-4">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border-2 border-slate-900 bg-white p-1.5 text-[9px] font-mono font-bold text-slate-800 text-center leading-tight">
                QR CODE<br />SCAN
              </div>
              <div className="space-y-2">
                <div className="rounded-lg bg-slate-900 px-4 py-2 text-[11px] font-bold text-white">App Store</div>
                <div className="rounded-lg bg-slate-900 px-4 py-2 text-[11px] font-bold text-white">Google Play</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h3 className="text-xl font-extrabold text-slate-900">Customer Feedback</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {[
                { name: 'Neha Verma', q: 'Got my mother’s prescription medicines in just 14 minutes at 11 PM. Truly life-saving!' },
                { name: 'Arjun Patel', q: 'Home lab sample collection was painless and reports came on WhatsApp the same evening.' },
              ].map((r) => (
                <div key={r.name} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
                  </div>
                  <p className="mt-2 text-xs text-slate-600">“{r.q}”</p>
                  <p className="mt-2 text-[11px] font-bold text-slate-900">{r.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 py-10 text-xs text-slate-600">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h4 className="font-bold text-slate-900">Medical Disclaimer</h4>
            <p className="mt-2 leading-relaxed text-[11px]">
              All medicines dispensed only through licensed pharmacies against valid prescriptions.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900">Links</h4>
            <ul className="mt-2 space-y-1.5">
              {navItems.map((p) => (
                <li key={p.id}><Link to={`/business/${slug}/${p.slug}`}>{p.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-900">Emergency Contacts</h4>
            <p className="mt-2 font-bold text-slate-900">{content.contactPhone}</p>
            <p className="mt-1">{content.address}</p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900">Customer Rating</h4>
            <div className="mt-2 flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
            </div>
            <p className="mt-1 text-[11px]">4.9 / 5 across 28,000+ orders</p>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-7xl border-t border-slate-200 px-4 pt-5 text-center text-[11px]">
          {content.footerText}
        </div>
      </footer>
    </div>
  );
}
