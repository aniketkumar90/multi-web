import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Play,
  Star,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import BusinessCard from '../components/showcase/BusinessCard';

export default function Home() {
  const { businesses, heroConfig, leadFormConfig, openDemoModal } = usePlatform();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeSlide, setActiveSlide] = useState(0);

  const activeBusinesses = businesses
    .filter((b) => b.active)
    .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

  const ov = heroConfig.carouselOverrides || {};
  const customCarouselList = [
    { biz: activeBusinesses.find((b) => b.slug === heroConfig.carouselCard1), slot: 'card1' },
    { biz: activeBusinesses.find((b) => b.slug === heroConfig.carouselCard2), slot: 'card2' },
    { biz: activeBusinesses.find((b) => b.slug === heroConfig.carouselCard3), slot: 'card3' },
  ]
    .filter((entry) => Boolean(entry.biz))
    .map(({ biz, slot }) => {
      const o = ov[slot] || {};
      return {
        key: `${slot}-${biz.id}`,
        biz,
        image: o.image || biz.content?.heroImage || biz.thumbnail,
        heading: o.heading || biz.name,
        category: o.category || biz.category,
        btnText: o.buttonText || `Explore ${biz.name.split(' ')[0]}`,
        btnLink: o.buttonLink || `/business/${biz.slug}`,
      };
    });

  const carouselPool =
    heroConfig.carouselMode === 'custom' && customCarouselList.length >= 1
      ? customCarouselList
      : activeBusinesses.map((biz) => ({
          key: biz.id,
          biz,
          image: biz.content?.heroImage || biz.thumbnail,
          heading: biz.name,
          category: biz.category,
          btnText: `Explore ${biz.name.split(' ')[0]}`,
          btnLink: `/business/${biz.slug}`,
        }));

  useEffect(() => {
    if (carouselPool.length < 2 || !heroConfig.showCarousel || heroConfig.carouselAutoPlay === false) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % carouselPool.length);
    }, heroConfig.slideSpeed || 2600);
    return () => clearInterval(timer);
  }, [carouselPool.length, heroConfig.slideSpeed, heroConfig.showCarousel, heroConfig.carouselAutoPlay]);

  useEffect(() => {
    if (heroConfig.carouselMode === 'custom' && customCarouselList.length >= 2) {
      setActiveSlide(1);
    } else {
      setActiveSlide(0);
    }
  }, [heroConfig.carouselMode, heroConfig.carouselCard1, heroConfig.carouselCard2, heroConfig.carouselCard3]);

  const categories = ['All', ...new Set(activeBusinesses.map((b) => b.category))];
  const filtered =
    selectedCategory === 'All'
      ? activeBusinesses
      : activeBusinesses.filter((b) => b.category === selectedCategory);

  const total = carouselPool.length || 1;
  const centerIdx = activeSlide % total;

  const centerH = heroConfig.carouselHeight || 360;
  const centerW = heroConfig.carouselWidth || 300;
  const sideOpacity = (heroConfig.carouselSideOpacity ?? 80) / 100;

  return (
    <div>
      {/* Customizable Gradient Hero (Controlled via /admin/banner) */}
      <section
        className="relative overflow-hidden text-white"
        style={{
          background: `linear-gradient(115deg, ${heroConfig.gradStart} 0%, ${heroConfig.gradMid} 45%, ${heroConfig.gradEnd} 100%)`,
        }}
      >
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/4 h-80 w-80 rounded-full bg-emerald-300/15 blur-3xl" />

        <div className="relative mx-auto flex max-w-7xl flex-col gap-10 px-4 py-14 sm:px-6 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8 lg:py-24">
          {/* Headline + Subtext */}
          {heroConfig.showText && (
            <div className="order-1 lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:self-end">
              <h1
                className="font-black uppercase leading-[1.08] tracking-tight break-words"
                style={{
                  fontSize: `clamp(1.85rem, 4.2vw, ${heroConfig.headingSize}px)`,
                  color: heroConfig.headingColor,
                }}
              >
                {heroConfig.heading}
              </h1>
              <p
                className="mt-5 max-w-lg leading-relaxed"
                style={{
                  fontSize: `${heroConfig.descSize}px`,
                  color: heroConfig.descColor,
                }}
              >
                {heroConfig.description}
              </p>
            </div>
          )}

          {/* Right Interactive 3D Stacked Card Carousel (Smooth Continuous Glide) */}
          {heroConfig.showCarousel && carouselPool.length > 0 && (
            <div
              className="hero-carousel-wrap relative order-2 flex items-center justify-center lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1"
              style={{ minHeight: `${Math.max(300, centerH + 24)}px` }}
            >
              {carouselPool.map((item, idx) => {
                let offset = idx - centerIdx;
                if (total > 2) {
                  if (offset > total / 2) offset -= total;
                  if (offset < -total / 2) offset += total;
                } else if (total === 2 && offset === -1) {
                  offset = 1;
                }

                const isCenter = offset === 0;
                const isLeft = offset === -1;
                const isRight = offset === 1;

                const transform = isCenter
                  ? 'translate3d(0, 0, 0) scale(1)'
                  : isLeft
                    ? 'translate3d(calc(var(--hero-shift) * -1), 0, 0) scale(var(--hero-side-scale))'
                    : isRight
                      ? 'translate3d(var(--hero-shift), 0, 0) scale(var(--hero-side-scale))'
                      : offset < -1
                        ? 'translate3d(-24%, 0, 0) scale(0.62)'
                        : 'translate3d(24%, 0, 0) scale(0.62)';

                const opacity = isCenter ? 1 : isLeft || isRight ? sideOpacity : 0;
                const zIndex = isCenter ? 30 : isLeft || isRight ? 20 : 10;

                return (
                  <div
                    key={item.key}
                    onClick={() => {
                      if (!isCenter) setActiveSlide(idx);
                    }}
                    style={{
                      height: `${centerH}px`,
                      width: `${centerW}px`,
                      maxWidth: 'var(--hero-max-w)',
                      transform,
                      opacity,
                      zIndex,
                      pointerEvents: isCenter || isLeft || isRight ? 'auto' : 'none',
                      transition:
                        'transform 750ms cubic-bezier(0.22, 1, 0.36, 1), opacity 600ms ease, box-shadow 600ms ease',
                      willChange: 'transform, opacity',
                    }}
                    className={`absolute overflow-hidden rounded-3xl bg-slate-900 ${
                      isCenter
                        ? 'border border-white/40 shadow-[0_30px_70px_rgba(0,0,0,0.42)]'
                        : 'cursor-pointer border border-white/25 shadow-2xl hover:!opacity-100'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.heading}
                      className="h-full w-full object-cover object-center"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-t transition-opacity duration-500 ${
                        isCenter
                          ? 'from-slate-950/90 via-slate-950/25 to-transparent'
                          : 'from-slate-950/90 via-slate-950/30 to-transparent'
                      }`}
                    />
                    <div className="absolute bottom-5 left-5 right-5">
                      <span
                        className="block text-[10px] font-bold uppercase tracking-widest transition-opacity duration-500"
                        style={{
                          color: heroConfig.carouselCatColor || '#5EEAD4',
                          opacity: isCenter ? 1 : 0,
                        }}
                      >
                        {item.category}
                      </span>
                      <h3
                        className={`mt-0.5 truncate font-extrabold leading-tight transition-all duration-500 ${
                          isCenter ? 'text-xl' : 'text-sm'
                        }`}
                        style={{ color: heroConfig.carouselTitleColor || '#FFFFFF' }}
                      >
                        {item.heading}
                      </h3>
                      <div
                        className="overflow-hidden transition-all duration-500"
                        style={{
                          maxHeight: isCenter ? '56px' : '0px',
                          opacity: isCenter ? 1 : 0,
                          marginTop: isCenter ? '12px' : '0px',
                        }}
                      >
                        <Link
                          to={item.btnLink}
                          onClick={(e) => e.stopPropagation()}
                          className="flex w-full items-center justify-between rounded-xl border border-white/30 bg-white/15 px-4 py-2.5 text-xs font-bold text-white backdrop-blur-md transition hover:border-orange-500 hover:bg-orange-500"
                        >
                          <span>{item.btnText}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Buttons + Rating */}
          {heroConfig.showActions && (
            <div className="order-3 lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:self-start">
              <div className="flex flex-wrap items-center gap-3.5">
                {leadFormConfig.enabled && leadFormConfig.triggers?.heroPrimary ? (
                  <button
                    onClick={() => openDemoModal(heroConfig.primaryBtnText || 'Hero Primary Button')}
                    style={{ backgroundColor: heroConfig.primaryBtnColor }}
                    className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white shadow-xl transition hover:brightness-110"
                  >
                    {heroConfig.primaryBtnText}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <Link
                    to="/projects"
                    style={{ backgroundColor: heroConfig.primaryBtnColor }}
                    className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white shadow-xl transition hover:brightness-110"
                  >
                    {heroConfig.primaryBtnText}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}

                {leadFormConfig.enabled && leadFormConfig.triggers?.heroSecondary ? (
                  <button
                    onClick={() => openDemoModal(heroConfig.secondaryBtnText || 'Hero Book a Demo')}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-slate-950/90 px-6 py-3.5 text-sm font-bold text-white shadow-xl transition hover:bg-slate-900"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    {heroConfig.secondaryBtnText}
                  </button>
                ) : (
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-slate-950/90 px-6 py-3.5 text-sm font-bold text-white shadow-xl transition hover:bg-slate-900"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    {heroConfig.secondaryBtnText}
                  </Link>
                )}
              </div>

              {/* Trust Avatar Chips + Rating */}
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <div className="flex -space-x-2">
                  {[
                    { label: 'AX', bg: 'bg-slate-900' },
                    { label: 'HE', bg: 'bg-orange-500' },
                    { label: 'AF', bg: 'bg-slate-800' },
                    { label: 'PQ', bg: 'bg-amber-500' },
                  ].map((a) => (
                    <span
                      key={a.label}
                      className={`flex h-8 w-8 items-center justify-center rounded-full text-[10px] font-black text-white ring-2 ring-white ${a.bg}`}
                    >
                      {a.label}
                    </span>
                  ))}
                </div>
                <div className="leading-tight">
                  <div className="flex items-center gap-1 text-amber-300">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                    <span className="ml-1 text-xs font-bold text-white">{heroConfig.ratingText}</span>
                  </div>
                  <p className="text-[11px] text-emerald-50/85">
                    {activeBusinesses.length} {heroConfig.ratingSubtext}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Light Gray Showcase Grid */}
      <section className="bg-slate-100">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-teal-600">
                Live Portfolio
              </p>
              <h2 className="mt-1.5 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                Featured Business Websites
              </h2>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    selectedCategory === cat
                      ? 'bg-teal-600 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((biz) => (
              <BusinessCard key={biz.id} business={biz} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Strip (Icons removed — Admin Image Upload Controlled via /admin/banner) */}
      <section className="border-t border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-500">
              {heroConfig.featuresSection?.eyebrow || 'Built for Client Presentations'}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
              {heroConfig.featuresSection?.heading || 'Everything You Need to Demo Multiple Brands'}
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {(heroConfig.featuresSection?.items || []).map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md"
              >
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="mb-4 h-14 w-14 rounded-xl border border-slate-200 bg-white object-cover shadow-sm"
                  />
                )}
                <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
