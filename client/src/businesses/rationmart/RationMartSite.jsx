import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingCart,
  Search,
  MapPin,
  Truck,
  Tag,
  RotateCcw,
  Store,
  Star,
  Plus,
  Minus,
  Trash2,
  X,
  CheckCircle2,
} from 'lucide-react';

const PRODUCTS = [
  { id: 'rm-1', img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798614599/showcasehub/assets/rationmart/deal1.jpg', name: 'Ashirvaad Shudh Chakki Atta', qty: '10 kg', priceNum: 405, price: '₹405', mrp: '₹490', off: '17% OFF' },
  { id: 'rm-2', img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798614599/showcasehub/assets/rationmart/deal2.jpg', name: 'Fortune Mustard Oil', qty: '1 L', priceNum: 135, price: '₹135', mrp: '₹168', off: '20% OFF' },
  { id: 'rm-3', img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798614599/showcasehub/assets/rationmart/deal3.jpg', name: 'Tata Salt', qty: '1 kg', priceNum: 24, price: '₹24', mrp: '₹28', off: '14% OFF' },
  { id: 'rm-4', img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798614600/showcasehub/assets/rationmart/deal4.jpg', name: 'Fresh Potato', qty: '2 kg', priceNum: 45, price: '₹45', mrp: '₹65', off: '30% OFF' },
  { id: 'rm-5', img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798614599/showcasehub/assets/rationmart/deal5.jpg', name: 'Premium Toor Dal', qty: '1 kg', priceNum: 140, price: '₹140', mrp: '₹180', off: '22% OFF' },
  { id: 'rm-6', img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622832/showcasehub/assets/ration-pack/04-kit.jpg', name: 'Smart Monthly Ration Kit', qty: 'Combo Pack', priceNum: 1999, price: '₹1,999', mrp: '₹2,499', off: '20% OFF' },
];

export default function RationMartSite({ business }) {
  const [cartItems, setCartItems] = useState([
    { ...PRODUCTS[0], count: 1 },
    { ...PRODUCTS[1], count: 1 },
  ]);
  const [cartOpen, setCartOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const { content, colors, slug } = business;
  const green = colors?.primary || '#059669';

  const cartCount = cartItems.reduce((sum, i) => sum + i.count, 0);
  const cartTotal = cartItems.reduce((sum, i) => sum + i.priceNum * i.count, 0);

  const addToCart = (item) => {
    setOrderPlaced(false);
    setCartItems((prev) => {
      const exists = prev.find((p) => p.id === item.id);
      if (exists) return prev.map((p) => (p.id === item.id ? { ...p, count: p.count + 1 } : p));
      return [...prev, { ...item, count: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((p) => (p.id === id ? { ...p, count: p.count + delta } : p))
        .filter((p) => p.count > 0)
    );
  };

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((p) => p.id !== id));
  };

  const searchResults = searchQuery.trim()
    ? PRODUCTS.filter((p) => p.name.toLowerCase().includes(searchQuery.trim().toLowerCase()))
    : [];

  const isVisible = (id) => {
    const sec = business.sections?.find((s) => s.id === id);
    return sec ? sec.visible : true;
  };

  const navItems = (business.pages || []).filter((p) => p.enabled && p.slug !== '');

  return (
    <div className="min-h-screen bg-[#F7FAF8] font-sans text-slate-900">
      {/* Top green strip */}
      <div style={{ backgroundColor: green }} className="px-4 py-1.5 text-center text-[11px] font-medium text-white">
        Fast 30-Minute Delivery &nbsp;|&nbsp; Free Shipping on orders above ₹499 &nbsp;|&nbsp; Daily Deals Up to 60% Off
      </div>

      {/* Header */}
      <header className="sticky top-[var(--biz-nav-top,0px)] z-40 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link to={`/business/${slug}`} className="flex items-center gap-2 shrink-0">
            <span
              style={{ backgroundColor: green }}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-white"
            >
              <ShoppingCart className="h-4 w-4" />
            </span>
            <span className="text-lg font-extrabold tracking-tight text-slate-900">
              {business.logoText}
            </span>
          </Link>

          <div className="hidden items-center gap-1 text-xs text-slate-600 lg:flex">
            <MapPin className="h-3.5 w-3.5" style={{ color: green }} />
            <span>Delivering to <strong className="text-slate-900">Sector 62, Noida</strong></span>
          </div>

          <div className="relative hidden flex-1 max-w-md md:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search groceries, atta, oil, dal, potato..."
              className="w-full rounded-full border border-slate-200 bg-slate-50 py-2 pl-9 pr-8 text-xs outline-none focus:border-emerald-500 focus:bg-white"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}

            {/* Live Search Results Dropdown */}
            {searchQuery.trim() && (
              <div className="absolute left-0 right-0 top-11 z-50 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
                {searchResults.length === 0 ? (
                  <p className="p-4 text-center text-xs text-slate-500">
                    No products found for “{searchQuery}”
                  </p>
                ) : (
                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                    {searchResults.map((item) => (
                      <div key={item.id} className="flex items-center justify-between gap-3 p-3 hover:bg-emerald-50/50">
                        <div className="flex items-center gap-3 min-w-0">
                          <img src={item.img} alt={item.name} className="h-10 w-10 rounded-lg border border-slate-100 object-contain bg-white" />
                          <div className="min-w-0">
                            <p className="truncate text-xs font-bold text-slate-900">{item.name}</p>
                            <p className="text-[11px] text-slate-500">{item.qty} • <strong className="text-slate-900">{item.price}</strong></p>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            addToCart(item);
                            setCartOpen(true);
                          }}
                          style={{ backgroundColor: green }}
                          className="shrink-0 rounded-lg px-2.5 py-1 text-[11px] font-bold text-white"
                        >
                          + Add
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setCartOpen(true)}
              className="relative inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold transition hover:border-emerald-500"
            >
              <ShoppingCart className="h-4 w-4" style={{ color: green }} />
              <span>Cart</span>
              <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-amber-400 px-1 text-[10px] font-bold text-slate-950">
                {cartCount}
              </span>
            </button>
            <button
              style={{ backgroundColor: green }}
              className="rounded-lg px-4 py-2 text-xs font-bold text-white"
            >
              {content.navbarCta || 'Sign In'}
            </button>
          </div>
        </div>
        <nav className="hidden border-t border-slate-100 bg-white sm:block">
          <div className="mx-auto flex max-w-7xl items-center gap-6 px-4 py-2 text-xs font-medium text-slate-600 sm:px-6 lg:px-8">
            {navItems.map((p) => (
              <Link key={p.id} to={`/business/${slug}/${p.slug}`} className="hover:text-emerald-700">
                {p.title}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      {/* Hero — Full-bleed grocery banner with soft center scrim for crisp text */}
      {isVisible('s-hero') && (
        <section className="relative overflow-hidden bg-[#ECFDF5]">
          <img
            src={content.heroImage || 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798614600/showcasehub/assets/rationmart/hero.jpg'}
            alt="RationMart Groceries"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 48% 72% at center, rgba(255,255,255,0.78) 0%, rgba(255,255,255,0.38) 58%, rgba(255,255,255,0.0) 100%)',
            }}
          />
          <div className="relative z-10 mx-auto max-w-4xl px-4 py-16 text-center sm:py-24">
            <h1 className="text-3xl font-extrabold leading-tight text-slate-900 sm:text-5xl">
              {content.heroHeading}
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-sm font-medium text-slate-700 sm:text-base">
              {content.heroDescription}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50/95 px-4 py-1.5 text-xs font-bold text-amber-800 shadow-sm">
              Get ₹100 Off on First Order | Code: <span className="font-mono">FIRST100</span>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#deals"
                style={{ backgroundColor: green }}
                className="rounded-lg px-6 py-3 text-xs font-bold text-white shadow-lg hover:brightness-110"
              >
                {content.heroCtaText || 'Shop Now'}
              </a>
              <button className="rounded-lg border border-slate-300 bg-white/95 px-6 py-3 text-xs font-bold text-slate-700 shadow-sm">
                {content.heroSecondaryCta || 'Download App'}
              </button>
            </div>
            <div className="mt-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white/95 px-4 py-1.5 text-xs font-semibold text-emerald-800 shadow">
                ✓ {content.bannerStat || 'Trusted by 10 Lakh+ Families'}
              </span>
            </div>
          </div>
        </section>
      )}

      {/* Featured Categories */}
      {isVisible('s-categories') && (
        <section className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-center text-2xl font-extrabold">Featured Categories</h2>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622832/showcasehub/assets/ration-pack/02-grains.jpg', label: 'Atta, Dal & Rice' },
              { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622832/showcasehub/assets/ration-pack/06-deals.jpg', label: 'Edible Oils & Ghee' },
              { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622832/showcasehub/assets/ration-pack/03-produce.jpg', label: 'Fresh Fruits & Veggies' },
              { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622832/showcasehub/assets/ration-pack/02-grains.jpg', label: 'Spices & Masalas' },
              { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622832/showcasehub/assets/ration-pack/05-dairy.jpg', label: 'Dairy & Breakfast' },
              { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622832/showcasehub/assets/ration-pack/04-kit.jpg', label: 'Household & Cleaning' },
              { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622832/showcasehub/assets/ration-pack/06-deals.jpg', label: 'Snacks & Beverages' },
              { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798622832/showcasehub/assets/ration-pack/07-rider.jpg', label: 'Personal Care' },
            ].map((cat) => (
              <div
                key={cat.label}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white text-center shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-400"
              >
                <div className="flex h-28 items-center justify-center bg-white p-2">
                  <img src={cat.img} alt={cat.label} className="h-full w-full object-contain" />
                </div>
                <p className="px-2 py-2.5 text-xs font-bold text-slate-800">{cat.label}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Monthly Ration Subscription */}
      {isVisible('s-subscriptions') && (
        <section className="bg-[#ECFDF5] py-14">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="text-center text-2xl font-extrabold">Monthly Ration Subscription / Bulk Packages</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              <div className="rounded-2xl border-2 border-emerald-500 bg-white p-6 shadow-md">
                <span className="inline-block rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-bold text-slate-950">
                  Special Offer
                </span>
                <h3 className="mt-3 text-lg font-extrabold">Smart Monthly Ration Kit</h3>
                <p className="mt-1 text-xs text-slate-500">Atta 10kg, Rice 5kg, Dal 3kg, Cooking Oil 2L, Spices & Sugar.</p>
                <button
                  onClick={() => {
                    addToCart(PRODUCTS[5]);
                    setCartOpen(true);
                  }}
                  style={{ backgroundColor: green }}
                  className="mt-5 rounded-lg px-4 py-2 text-xs font-bold text-white"
                >
                  Subscribe & Save 20%
                </button>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-base font-extrabold">Family Essentials Pack</h3>
                <p className="mt-1 text-xs text-slate-500">Ideal for 4–6 members • Free scheduled monthly drop.</p>
                <p className="mt-4 text-xl font-extrabold" style={{ color: green }}>₹2,499</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-base font-extrabold">Mini Ration Pack</h3>
                <p className="mt-1 text-xs text-slate-500">Ideal for bachelors & couples • Core kitchen staples.</p>
                <p className="mt-4 text-xl font-extrabold" style={{ color: green }}>₹1,199</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Super Saving Deals */}
      {isVisible('s-deals') && (
        <section id="deals" className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-center text-2xl font-extrabold">Super Saving Deals of the Day</h2>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {PRODUCTS.slice(0, 5).map((item) => (
              <div key={item.id} className="flex flex-col rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm transition hover:shadow-md">
                <span style={{ backgroundColor: green }} className="w-fit rounded px-2 py-0.5 text-[10px] font-bold text-white">
                  {item.off}
                </span>
                <div className="my-2.5 flex h-24 items-center justify-center overflow-hidden rounded-lg bg-white">
                  <img src={item.img} alt={item.name} className="h-full w-full object-contain" />
                </div>
                <p className="text-xs font-bold line-clamp-2">{item.name}</p>
                <p className="text-[11px] text-slate-500">{item.qty}</p>
                <div className="mt-2 flex items-center justify-between">
                  <div>
                    <span className="text-sm font-extrabold">{item.price}</span>{' '}
                    <span className="text-[11px] text-slate-400 line-through">{item.mrp}</span>
                  </div>
                  <button
                    onClick={() => addToCart(item)}
                    style={{ backgroundColor: green }}
                    className="flex h-7 w-7 items-center justify-center rounded-lg text-white transition hover:scale-105"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Why Choose */}
      {isVisible('s-why') && (
        <section className="border-y border-slate-200 bg-white py-12">
          <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 px-4 text-center sm:grid-cols-4">
            {[
              { icon: Store, t: 'Direct from Mandi & Mills' },
              { icon: Tag, t: 'Unbeatable Wholesale Prices' },
              { icon: Truck, t: '30-Min Fast Delivery' },
              { icon: RotateCcw, t: 'Easy Return & Refund' },
            ].map(({ icon: Icon, t }) => (
              <div key={t} className="flex flex-col items-center">
                <Icon className="h-7 w-7" style={{ color: green }} />
                <p className="mt-2 text-xs font-bold">{t}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Testimonials */}
      {isVisible('s-reviews') && (
        <section className="mx-auto max-w-5xl px-4 py-14">
          <h2 className="text-center text-2xl font-extrabold">Customer Testimonials & Reviews</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798614600/showcasehub/assets/rationmart/rev1.jpg', name: 'Sunita Sharma', quote: 'Fresh grains at true wholesale prices — saves our family ₹1,800 every single month.' },
              { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798614600/showcasehub/assets/rationmart/rev2.jpg', name: 'Rajesh Verma', quote: 'Delivery always arrives in 25 minutes. Vegetables and dairy are farm fresh.' },
              { img: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798614601/showcasehub/assets/rationmart/rev3.jpg', name: 'Ananya Gupta', quote: 'The Smart Monthly Ration subscription makes stocking our kitchen completely effortless.' },
            ].map((r) => (
              <div key={r.name} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <img src={r.img} alt={r.name} className="h-14 w-14 shrink-0 rounded-xl object-cover" />
                <div>
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600">“{r.quote}”</p>
                  <p className="mt-2 text-xs font-bold text-slate-900">{r.name}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* App Download Banner */}
      <section className="mx-auto max-w-5xl px-4 pb-14">
        <div className="grid items-center gap-8 rounded-2xl border border-emerald-200 bg-gradient-to-r from-[#ECFDF5] to-white p-7 shadow-sm md:grid-cols-12">
          <div className="flex justify-center md:col-span-4">
            <div className="w-44 rounded-[1.75rem] border-[6px] border-slate-900 bg-white p-3 shadow-xl">
              <div className="rounded-xl bg-emerald-600 p-3 text-white text-center">
                <p className="text-[11px] font-extrabold">RationMart</p>
                <p className="mt-0.5 text-[9px] text-emerald-100">30-Min Delivery</p>
              </div>
              <div className="mt-2.5 space-y-1.5">
                <div className="h-2.5 w-full rounded bg-slate-100" />
                <div className="h-2.5 w-3/4 rounded bg-slate-100" />
                <div className="h-10 w-full rounded-lg bg-emerald-50" />
              </div>
            </div>
          </div>
          <div className="md:col-span-8">
            <h3 className="text-2xl font-extrabold text-slate-900">
              Download Our App for Special Discounts
            </h3>
            <p className="mt-2 text-xs text-slate-600">
              Extra ₹100 off your first app order, instant reorder for monthly rations, and live rider tracking.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <div className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-bold text-white">Google Play</div>
              <div className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-bold text-white">App Store</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 py-10 text-xs text-slate-600">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-base font-extrabold text-slate-900">{business.logoText}</p>
            <p className="mt-2">{content.address}</p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900">Grocery Categories</h4>
            <p className="mt-2 leading-relaxed">Atta & Grains • Oils & Ghee • Dairy • Fruits & Veggies • Personal Care</p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900">Help Desk</h4>
            <p className="mt-2">{content.contactPhone}</p>
            <p>{content.contactEmail}</p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900">Payment Partners</h4>
            <p className="mt-2 font-bold text-slate-800">UPI • Cards • Cash on Delivery</p>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-7xl border-t border-slate-200 px-4 pt-5 text-center text-[11px]">
          {content.footerText}
        </div>
      </footer>

      {/* Slide-out Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-[9995] flex justify-end">
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-[1px]"
            onClick={() => setCartOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-full max-w-sm flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5" style={{ color: green }} />
                <h3 className="text-base font-extrabold text-slate-900">Your Cart ({cartCount})</h3>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {orderPlaced ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <CheckCircle2 className="h-14 w-14 text-emerald-500" />
                  <h4 className="mt-3 text-lg font-extrabold text-slate-900">Order Placed!</h4>
                  <p className="mt-1 text-xs text-slate-500">Your fresh groceries will arrive in 30 minutes.</p>
                </div>
              ) : cartItems.length === 0 ? (
                <div className="py-16 text-center text-sm text-slate-500">
                  Your cart is empty. Add groceries from deals or search above!
                </div>
              ) : (
                cartItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 rounded-xl border border-slate-200 p-3">
                    <img src={item.img} alt={item.name} className="h-14 w-14 rounded-lg bg-slate-50 object-contain" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold text-slate-900">{item.name}</p>
                      <p className="text-[11px] text-slate-500">{item.qty}</p>
                      <p className="mt-0.5 text-xs font-extrabold text-slate-900">₹{item.priceNum * item.count}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5">
                      <button onClick={() => removeItem(item.id)} className="text-rose-400 hover:text-rose-600">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                      <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-1 py-0.5">
                        <button onClick={() => updateQty(item.id, -1)} className="p-0.5 text-slate-700 hover:text-black">
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[16px] text-center text-xs font-bold">{item.count}</span>
                        <button onClick={() => updateQty(item.id, 1)} className="p-0.5 text-slate-700 hover:text-black">
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {!orderPlaced && cartItems.length > 0 && (
              <div className="border-t border-slate-200 bg-slate-50 p-5 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-600">Subtotal</span>
                  <span className="text-lg font-extrabold text-slate-900">₹{cartTotal}</span>
                </div>
                <p className="text-[11px] text-emerald-700 font-semibold">
                  {cartTotal >= 499 ? '✓ Free 30-Min Delivery Unlocked!' : `Add ₹${499 - cartTotal} more for free delivery`}
                </p>
                <button
                  onClick={() => {
                    setOrderPlaced(true);
                    setCartItems([]);
                  }}
                  style={{ backgroundColor: green }}
                  className="w-full rounded-xl py-3 text-xs font-bold text-white shadow hover:brightness-110"
                >
                  Place Order • ₹{cartTotal}
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
