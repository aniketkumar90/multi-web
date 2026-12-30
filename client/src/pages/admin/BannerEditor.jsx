import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { RotateCcw, ExternalLink, CheckCircle2, Eye, EyeOff, Palette, Type, Sliders, Layers, Upload } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const PRESETS = [
  { name: 'Emerald Ocean', start: '#059669', mid: '#0D9488', end: '#0284C7' },
  { name: 'Royal Indigo', start: '#312E81', mid: '#4F46E5', end: '#7C3AED' },
  { name: 'Sunset Orange', start: '#EA580C', mid: '#F97316', end: '#E11D48' },
  { name: 'Midnight Dark', start: '#0F172A', mid: '#1E293B', end: '#020617' },
  { name: 'Luxury Gold', start: '#1C1917', mid: '#44403C', end: '#92400E' },
];

export default function BannerEditor() {
  const { businesses, heroConfig, updateHeroConfig, resetHeroConfig, addMedia } = usePlatform();
  const [savedToast, setSavedToast] = useState(false);
  const [uploadingSlot, setUploadingSlot] = useState(null);

  const activeBiz = businesses.filter((b) => b.active);
  const ov = heroConfig.carouselOverrides || {};

  const resolveCard = (slotKey, bizSlug, fallbackBiz) => {
    const biz =
      heroConfig.carouselMode === 'custom'
        ? activeBiz.find((b) => b.slug === bizSlug) || fallbackBiz
        : fallbackBiz;
    if (!biz) return null;
    const o = heroConfig.carouselMode === 'custom' ? ov[slotKey] || {} : {};
    return {
      image: o.image || biz.content?.heroImage || biz.thumbnail,
      heading: o.heading || biz.name,
      category: o.category || biz.category,
      btnText: o.buttonText || `Explore ${biz.name.split(' ')[0]}`,
    };
  };

  const previewLeft = resolveCard('card1', heroConfig.carouselCard1, activeBiz[activeBiz.length - 1] || activeBiz[0]);
  const previewCenter = resolveCard('card2', heroConfig.carouselCard2, activeBiz[0]);
  const previewRight = resolveCard('card3', heroConfig.carouselCard3, activeBiz[1] || activeBiz[0]);

  const flash = () => {
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  const updateOverride = (slotKey, field, value) => {
    const prevAll = heroConfig.carouselOverrides || {};
    const prevSlot = prevAll[slotKey] || {};
    updateHeroConfig({
      carouselMode: 'custom',
      carouselOverrides: {
        ...prevAll,
        [slotKey]: { ...prevSlot, [field]: value },
      },
    });
    flash();
  };

  const handleCardImageUpload = async (file, slotKey) => {
    if (!file) return;
    setUploadingSlot(slotKey);
    try {
      const fd = new FormData();
      fd.append('image', file);
      fd.append('businessId', 'anyweb-banner');
      const res = await fetch(`${API_URL}/upload`, { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');
      updateOverride(slotKey, 'image', data.url);
      addMedia?.({
        businessId: 'anyweb-banner',
        name: `Banner ${slotKey} image`,
        url: data.url,
        publicId: data.public_id,
        section: 'hero-carousel',
      });
    } catch {
      const reader = new FileReader();
      reader.onload = () => updateOverride(slotKey, 'image', reader.result);
      reader.readAsDataURL(file);
    } finally {
      setUploadingSlot(null);
    }
  };

  const defaultFeatureItems = [
    { title: 'Independent Identities', desc: 'Every business keeps its own navbar, hero, typography, palette, and footer.', image: '' },
    { title: 'Distraction-Free Full View', desc: 'Hide the showcase toolbar so clients browse as if on a live domain.', image: '' },
    { title: 'Live Device Switcher', desc: 'Preview real Desktop, Tablet (768px), and Mobile (390px) viewports.', image: '' },
    { title: 'All-Sections Admin CMS', desc: 'Select any project, edit sections, and upload images straight to Cloudinary.', image: '' },
  ];

  const featuresSec = heroConfig.featuresSection || {
    eyebrow: 'Built for Client Presentations',
    heading: 'Everything You Need to Demo Multiple Brands',
    items: defaultFeatureItems,
  };

  const updateFeaturesField = (field, value) => {
    updateHeroConfig({
      featuresSection: {
        ...featuresSec,
        [field]: value,
      },
    });
    flash();
  };

  const updateFeatureItem = (idx, field, value) => {
    const items = [...(featuresSec.items || defaultFeatureItems)];
    items[idx] = { ...items[idx], [field]: value };
    updateHeroConfig({
      featuresSection: {
        ...featuresSec,
        items,
      },
    });
    flash();
  };

  const handleFeatureImageUpload = async (file, idx) => {
    if (!file) return;
    const key = `feature-${idx}`;
    setUploadingSlot(key);
    try {
      const fd = new FormData();
      fd.append('image', file);
      fd.append('businessId', 'anyweb-features');
      const res = await fetch(`${API_URL}/upload`, { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');
      updateFeatureItem(idx, 'image', data.url);
      addMedia?.({
        businessId: 'anyweb-features',
        name: `Feature Card ${idx + 1}`,
        url: data.url,
        publicId: data.public_id,
        section: 'home-features',
      });
    } catch {
      const reader = new FileReader();
      reader.onload = () => updateFeatureItem(idx, 'image', reader.result);
      reader.readAsDataURL(file);
    } finally {
      setUploadingSlot(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Banner & Hero Studio</h1>
          <p className="text-xs text-slate-400">
            Control the main homepage banner colors, heading size/color, buttons, carousel speed & section visibility live.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          {savedToast && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" /> Auto-Saved!
            </span>
          )}
          <button
            onClick={() => {
              resetHeroConfig();
              flash();
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2 text-xs font-semibold text-amber-300 hover:bg-amber-500/20"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-500"
          >
            <ExternalLink className="h-3.5 w-3.5" /> View Live Home
          </Link>
        </div>
      </div>

      {/* Live Mini Preview */}
      <div
        className="overflow-hidden rounded-2xl border border-white/15 p-6 sm:p-10 shadow-2xl transition-all"
        style={{
          background: `linear-gradient(115deg, ${heroConfig.gradStart} 0%, ${heroConfig.gradMid} 48%, ${heroConfig.gradEnd} 100%)`,
        }}
      >
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            {heroConfig.showText && (
              <>
                <h2
                  className="font-black uppercase leading-[1.08] tracking-tight break-words"
                  style={{
                    fontSize: `clamp(1.5rem, 3.2vw, ${heroConfig.headingSize}px)`,
                    color: heroConfig.headingColor,
                  }}
                >
                  {heroConfig.heading}
                </h2>
                <p
                  className="max-w-lg leading-relaxed"
                  style={{
                    fontSize: `${heroConfig.descSize}px`,
                    color: heroConfig.descColor,
                  }}
                >
                  {heroConfig.description}
                </p>
              </>
            )}

            {heroConfig.showActions && (
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <span
                  style={{ backgroundColor: heroConfig.primaryBtnColor }}
                  className="rounded-xl px-5 py-2.5 text-xs font-bold text-white shadow"
                >
                  {heroConfig.primaryBtnText} →
                </span>
                <span className="rounded-xl border border-white/25 bg-slate-950/90 px-5 py-2.5 text-xs font-bold text-white">
                  ▶ {heroConfig.secondaryBtnText}
                </span>
              </div>
            )}
          </div>

          {heroConfig.showCarousel && previewCenter && (
            <div className="relative flex h-56 items-center justify-center lg:col-span-5">
              {previewLeft && (
                <div
                  style={{ opacity: (heroConfig.carouselSideOpacity ?? 80) / 100 }}
                  className="absolute left-2 h-40 w-28 overflow-hidden rounded-xl border border-white/25 bg-slate-900 shadow-lg"
                >
                  <img
                    src={previewLeft.image}
                    alt={previewLeft.heading}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 to-transparent" />
                  <p
                    className="absolute bottom-2 left-2 right-2 truncate text-[9px] font-bold"
                    style={{ color: heroConfig.carouselTitleColor || '#FFFFFF' }}
                  >
                    {previewLeft.heading}
                  </p>
                </div>
              )}
              {previewRight && (
                <div
                  style={{ opacity: (heroConfig.carouselSideOpacity ?? 80) / 100 }}
                  className="absolute right-2 h-40 w-28 overflow-hidden rounded-xl border border-white/25 bg-slate-900 shadow-lg"
                >
                  <img
                    src={previewRight.image}
                    alt={previewRight.heading}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 to-transparent" />
                  <p
                    className="absolute bottom-2 left-2 right-2 truncate text-[9px] font-bold"
                    style={{ color: heroConfig.carouselTitleColor || '#FFFFFF' }}
                  >
                    {previewRight.heading}
                  </p>
                </div>
              )}
              <div className="relative z-10 h-48 w-36 overflow-hidden rounded-2xl border border-white/40 bg-slate-900 shadow-2xl">
                <img
                  src={previewCenter.image}
                  alt={previewCenter.heading}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p
                    className="truncate text-[8px] font-bold uppercase tracking-wider"
                    style={{ color: heroConfig.carouselCatColor || '#5EEAD4' }}
                  >
                    {previewCenter.category}
                  </p>
                  <p
                    className="truncate text-xs font-extrabold"
                    style={{ color: heroConfig.carouselTitleColor || '#FFFFFF' }}
                  >
                    {previewCenter.heading}
                  </p>
                  <span className="mt-1.5 block truncate rounded-md border border-white/25 bg-white/15 px-2 py-1 text-[8px] font-bold text-white">
                    {previewCenter.btnText} →
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Controls Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* 1. Banner Background Colors */}
        <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Palette className="h-4 w-4 text-indigo-400" /> Banner Background Gradient
          </div>
          <div className="grid grid-cols-3 gap-3 text-xs">
            {[
              { label: 'Start', key: 'gradStart' },
              { label: 'Middle', key: 'gradMid' },
              { label: 'End', key: 'gradEnd' },
            ].map(({ label, key }) => (
              <label key={key} className="space-y-1.5">
                <span className="text-slate-400">{label}</span>
                <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-slate-950 px-2 py-1.5">
                  <input
                    type="color"
                    value={heroConfig[key]}
                    onChange={(e) => {
                      updateHeroConfig({ [key]: e.target.value });
                      flash();
                    }}
                    className="h-6 w-6 cursor-pointer rounded border-0 bg-transparent"
                  />
                  <span className="font-mono text-[10px] text-slate-300">{heroConfig[key]}</span>
                </div>
              </label>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            {PRESETS.map((p) => (
              <button
                key={p.name}
                onClick={() => {
                  updateHeroConfig({ gradStart: p.start, gradMid: p.mid, gradEnd: p.end });
                  flash();
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-200 hover:bg-white/10"
              >
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ background: `linear-gradient(90deg, ${p.start}, ${p.end})` }}
                />
                {p.name}
              </button>
            ))}
          </div>
        </div>

        {/* 2. All 3 Banner Sections Visibility + Speed */}
        <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Sliders className="h-4 w-4 text-indigo-400" /> Banner 3 Sections Control
          </div>
          <div className="space-y-2.5 text-xs">
            {[
              { key: 'showText', label: '1. Headline & Description Section' },
              { key: 'showCarousel', label: '2. 3D Stacked Card Carousel Section' },
              { key: 'showActions', label: '3. Buttons & Rating Bar Section' },
            ].map(({ key, label }) => (
              <div key={key} className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-950 px-4 py-2.5">
                <span className="font-medium text-white">{label}</span>
                <button
                  onClick={() => {
                    updateHeroConfig({ [key]: !heroConfig[key] });
                    flash();
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                    heroConfig[key] ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-500'
                  }`}
                >
                  {heroConfig[key] ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                  {heroConfig[key] ? 'Visible' : 'Hidden'}
                </button>
              </div>
            ))}
          </div>
          <label className="block space-y-1 text-xs">
            <div className="flex justify-between text-slate-300">
              <span>Carousel Slide Speed</span>
              <span className="font-mono text-indigo-300">{(heroConfig.slideSpeed / 1000).toFixed(1)}s</span>
            </div>
            <input
              type="range"
              min="1200"
              max="7000"
              step="200"
              value={heroConfig.slideSpeed}
              onChange={(e) => {
                updateHeroConfig({ slideSpeed: Number(e.target.value) });
                flash();
              }}
              className="w-full accent-indigo-500"
            />
          </label>
        </div>

        {/* 3. 3D Stacked Carousel Cards Control (Left / Center / Right) */}
        <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 space-y-4 lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <Layers className="h-4 w-4 text-indigo-400" /> 3D Carousel Cards Control (Left, Center, Right)
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <button
                onClick={() => {
                  updateHeroConfig({ carouselAutoPlay: heroConfig.carouselAutoPlay === false });
                  flash();
                }}
                className={`rounded-lg px-3 py-1.5 font-semibold transition ${
                  heroConfig.carouselAutoPlay !== false
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                Auto-Slide: {heroConfig.carouselAutoPlay !== false ? 'ON' : 'OFF'}
              </button>
              <button
                onClick={() => {
                  updateHeroConfig({ carouselMode: 'auto' });
                  flash();
                }}
                className={`rounded-lg px-3 py-1.5 font-semibold transition ${
                  (heroConfig.carouselMode || 'auto') === 'auto'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                All Active Sites
              </button>
              <button
                onClick={() => {
                  updateHeroConfig({ carouselMode: 'custom' });
                  flash();
                }}
                className={`rounded-lg px-3 py-1.5 font-semibold transition ${
                  heroConfig.carouselMode === 'custom'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                Pin 3 Specific Cards
              </button>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-3 text-xs">
            {[
              { label: 'Left Card (1)', key: 'carouselCard1', slot: 'card1' },
              { label: 'Center Card (2)', key: 'carouselCard2', slot: 'card2' },
              { label: 'Right Card (3)', key: 'carouselCard3', slot: 'card3' },
            ].map(({ label, key, slot }) => {
              const slotOv = ov[slot] || {};
              const selectedBiz = activeBiz.find((b) => b.slug === heroConfig[key]);
              const thumbSrc = slotOv.image || selectedBiz?.content?.heroImage || selectedBiz?.thumbnail;
              return (
                <div
                  key={key}
                  className="space-y-3 rounded-2xl border border-white/10 bg-slate-950/80 p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-indigo-300">{label}</span>
                    {Object.values(slotOv).some(Boolean) && (
                      <button
                        onClick={() => {
                          const prevAll = heroConfig.carouselOverrides || {};
                          updateHeroConfig({
                            carouselOverrides: {
                              ...prevAll,
                              [slot]: { image: '', heading: '', category: '', buttonText: '', buttonLink: '' },
                            },
                          });
                          flash();
                        }}
                        className="text-[10px] font-semibold text-amber-300 hover:underline"
                      >
                        Reset Card
                      </button>
                    )}
                  </div>

                  {/* Select Business */}
                  <label className="block space-y-1">
                    <span className="text-slate-400">Website</span>
                    <select
                      value={heroConfig[key] || ''}
                      onChange={(e) => {
                        updateHeroConfig({ carouselMode: 'custom', [key]: e.target.value });
                        flash();
                      }}
                      className="w-full rounded-xl border border-white/10 bg-slate-900 px-3 py-2 text-white outline-none focus:border-indigo-500"
                    >
                      {activeBiz.map((b) => (
                        <option key={b.slug} value={b.slug}>
                          {b.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  {/* Image Preview + Upload + URL */}
                  <div className="space-y-1.5">
                    <span className="text-slate-400">Card Image (Optional Override)</span>
                    <div className="flex items-center gap-2.5">
                      {thumbSrc && (
                        <img
                          src={thumbSrc}
                          alt={label}
                          className="h-12 w-12 shrink-0 rounded-lg border border-white/15 object-cover"
                        />
                      )}
                      <label className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-dashed border-indigo-400/40 bg-indigo-500/10 px-3 py-2.5 text-[11px] font-semibold text-indigo-200 transition hover:bg-indigo-500/20">
                        <Upload className="h-3.5 w-3.5" />
                        <span>{uploadingSlot === slot ? 'Uploading...' : 'Upload Image'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleCardImageUpload(e.target.files?.[0], slot)}
                        />
                      </label>
                    </div>
                    <input
                      value={slotOv.image || ''}
                      onChange={(e) => updateOverride(slot, 'image', e.target.value)}
                      placeholder="Or paste Image URL..."
                      className="w-full rounded-xl border border-white/10 bg-slate-900 px-3 py-1.5 text-[11px] text-white placeholder:text-slate-500 outline-none focus:border-indigo-500"
                    />
                  </div>

                  {/* Custom Heading */}
                  <label className="block space-y-1">
                    <span className="text-slate-400">Card Heading</span>
                    <input
                      value={slotOv.heading || ''}
                      onChange={(e) => updateOverride(slot, 'heading', e.target.value)}
                      placeholder={selectedBiz?.name || 'Custom heading...'}
                      className="w-full rounded-xl border border-white/10 bg-slate-900 px-3 py-1.5 text-white placeholder:text-slate-500 outline-none focus:border-indigo-500"
                    />
                  </label>

                  {/* Custom Category */}
                  <label className="block space-y-1">
                    <span className="text-slate-400">Category Label</span>
                    <input
                      value={slotOv.category || ''}
                      onChange={(e) => updateOverride(slot, 'category', e.target.value)}
                      placeholder={selectedBiz?.category || 'Custom tag...'}
                      className="w-full rounded-xl border border-white/10 bg-slate-900 px-3 py-1.5 text-white placeholder:text-slate-500 outline-none focus:border-indigo-500"
                    />
                  </label>

                  {/* Custom Button Text & Link */}
                  <div className="grid grid-cols-2 gap-2">
                    <label className="space-y-1">
                      <span className="text-slate-400">Button Text</span>
                      <input
                        value={slotOv.buttonText || ''}
                        onChange={(e) => updateOverride(slot, 'buttonText', e.target.value)}
                        placeholder={selectedBiz ? `Explore ${selectedBiz.name.split(' ')[0]}` : 'Explore'}
                        className="w-full rounded-xl border border-white/10 bg-slate-900 px-2.5 py-1.5 text-white placeholder:text-slate-500 outline-none focus:border-indigo-500"
                      />
                    </label>
                    <label className="space-y-1">
                      <span className="text-slate-400">Button Link</span>
                      <input
                        value={slotOv.buttonLink || ''}
                        onChange={(e) => updateOverride(slot, 'buttonLink', e.target.value)}
                        placeholder={selectedBiz ? `/business/${selectedBiz.slug}` : '/projects'}
                        className="w-full rounded-xl border border-white/10 bg-slate-900 px-2.5 py-1.5 text-white placeholder:text-slate-500 outline-none focus:border-indigo-500"
                      />
                    </label>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 text-xs pt-1">
            <div className="space-y-1.5">
              <div className="flex justify-between text-slate-300">
                <span>Card Width</span>
                <span className="font-mono text-indigo-300">{heroConfig.carouselWidth || 300}px</span>
              </div>
              <input
                type="range"
                min="220"
                max="360"
                value={heroConfig.carouselWidth || 300}
                onChange={(e) => updateHeroConfig({ carouselWidth: Number(e.target.value) })}
                className="w-full accent-indigo-500"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-slate-300">
                <span>Card Height</span>
                <span className="font-mono text-indigo-300">{heroConfig.carouselHeight || 360}px</span>
              </div>
              <input
                type="range"
                min="260"
                max="440"
                value={heroConfig.carouselHeight || 360}
                onChange={(e) => updateHeroConfig({ carouselHeight: Number(e.target.value) })}
                className="w-full accent-indigo-500"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-slate-300">
                <span>Side Opacity</span>
                <span className="font-mono text-indigo-300">{heroConfig.carouselSideOpacity ?? 80}%</span>
              </div>
              <input
                type="range"
                min="30"
                max="100"
                value={heroConfig.carouselSideOpacity ?? 80}
                onChange={(e) => updateHeroConfig({ carouselSideOpacity: Number(e.target.value) })}
                className="w-full accent-indigo-500"
              />
            </div>

            <label className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2">
              <span className="text-slate-300">Category Color</span>
              <input
                type="color"
                value={heroConfig.carouselCatColor || '#5EEAD4'}
                onChange={(e) => updateHeroConfig({ carouselCatColor: e.target.value })}
                className="h-6 w-8 cursor-pointer bg-transparent"
              />
            </label>

            <label className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2">
              <span className="text-slate-300">Title Color</span>
              <input
                type="color"
                value={heroConfig.carouselTitleColor || '#FFFFFF'}
                onChange={(e) => updateHeroConfig({ carouselTitleColor: e.target.value })}
                className="h-6 w-8 cursor-pointer bg-transparent"
              />
            </label>
          </div>
        </div>

        {/* 4. Text, Size & Color Controls */}
        <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 space-y-4 lg:col-span-2">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Type className="h-4 w-4 text-indigo-400" /> Text Content, Size & Color Controls
          </div>
          <div className="grid gap-4 md:grid-cols-2 text-xs">
            <div className="space-y-2 md:col-span-2">
              <label className="text-slate-300">Headline Text</label>
              <input
                value={heroConfig.heading}
                onChange={(e) => updateHeroConfig({ heading: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2 text-white outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-slate-300">
                <span>Headline Size</span>
                <span className="font-mono text-indigo-300">{heroConfig.headingSize}px</span>
              </div>
              <input
                type="range"
                min="28"
                max="76"
                value={heroConfig.headingSize}
                onChange={(e) => updateHeroConfig({ headingSize: Number(e.target.value) })}
                className="w-full accent-indigo-500"
              />
            </div>

            <label className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2">
              <span className="text-slate-300">Headline Color</span>
              <input
                type="color"
                value={heroConfig.headingColor}
                onChange={(e) => updateHeroConfig({ headingColor: e.target.value })}
                className="h-6 w-8 cursor-pointer bg-transparent"
              />
            </label>

            <div className="space-y-2 md:col-span-2">
              <label className="text-slate-300">Description Text</label>
              <textarea
                rows={2}
                value={heroConfig.description}
                onChange={(e) => updateHeroConfig({ description: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2 text-white outline-none focus:border-indigo-500"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-slate-300">
                <span>Description Size</span>
                <span className="font-mono text-indigo-300">{heroConfig.descSize}px</span>
              </div>
              <input
                type="range"
                min="12"
                max="24"
                value={heroConfig.descSize}
                onChange={(e) => updateHeroConfig({ descSize: Number(e.target.value) })}
                className="w-full accent-indigo-500"
              />
            </div>

            <label className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2">
              <span className="text-slate-300">Description Color</span>
              <input
                type="color"
                value={heroConfig.descColor}
                onChange={(e) => updateHeroConfig({ descColor: e.target.value })}
                className="h-6 w-8 cursor-pointer bg-transparent"
              />
            </label>

            <div className="space-y-1.5">
              <label className="text-slate-300">Primary Button Text</label>
              <input
                value={heroConfig.primaryBtnText}
                onChange={(e) => updateHeroConfig({ primaryBtnText: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2 text-white outline-none"
              />
            </div>

            <label className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2">
              <span className="text-slate-300">Primary Button Color</span>
              <input
                type="color"
                value={heroConfig.primaryBtnColor}
                onChange={(e) => updateHeroConfig({ primaryBtnColor: e.target.value })}
                className="h-6 w-8 cursor-pointer bg-transparent"
              />
            </label>

            <div className="space-y-1.5">
              <label className="text-slate-300">Secondary Button Text</label>
              <input
                value={heroConfig.secondaryBtnText}
                onChange={(e) => updateHeroConfig({ secondaryBtnText: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2 text-white outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-slate-300">Rating Text</label>
              <input
                value={heroConfig.ratingText}
                onChange={(e) => updateHeroConfig({ ratingText: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2 text-white outline-none"
              />
            </div>
          </div>
        </div>

        {/* 5. Features / Why Choose Us (4 Cards — No Icons, Image Upload) */}
        <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 space-y-5 lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-white">Features Section (4 Cards — Image Upload)</h3>
              <p className="text-xs text-slate-400">
                Icons removed from homepage cards. Upload custom images for each card below.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 text-xs">
            <label className="space-y-1.5">
              <span className="text-slate-300">Section Eyebrow</span>
              <input
                value={featuresSec.eyebrow || ''}
                onChange={(e) => updateFeaturesField('eyebrow', e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2 text-white outline-none focus:border-indigo-500"
              />
            </label>
            <label className="space-y-1.5">
              <span className="text-slate-300">Section Heading</span>
              <input
                value={featuresSec.heading || ''}
                onChange={(e) => updateFeaturesField('heading', e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2 text-white outline-none focus:border-indigo-500"
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 text-xs">
            {(featuresSec.items || defaultFeatureItems).map((item, idx) => {
              const slotKey = `feature-${idx}`;
              return (
                <div
                  key={idx}
                  className="space-y-3 rounded-2xl border border-white/10 bg-slate-950/80 p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-indigo-300">Card {idx + 1}</span>
                    {item.image && (
                      <button
                        onClick={() => updateFeatureItem(idx, 'image', '')}
                        className="text-[10px] font-semibold text-rose-300 hover:underline"
                      >
                        Remove Img
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-2.5">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-12 w-12 shrink-0 rounded-xl border border-white/15 bg-white object-cover"
                      />
                    ) : (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-dashed border-white/20 bg-slate-900 text-[9px] text-slate-500">
                        No Img
                      </div>
                    )}
                    <label className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-dashed border-indigo-400/40 bg-indigo-500/10 px-2.5 py-2.5 text-[11px] font-semibold text-indigo-200 transition hover:bg-indigo-500/20">
                      <Upload className="h-3.5 w-3.5" />
                      <span>{uploadingSlot === slotKey ? 'Uploading...' : 'Upload'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleFeatureImageUpload(e.target.files?.[0], idx)}
                      />
                    </label>
                  </div>

                  <input
                    value={item.image || ''}
                    onChange={(e) => updateFeatureItem(idx, 'image', e.target.value)}
                    placeholder="Or paste Image URL..."
                    className="w-full rounded-xl border border-white/10 bg-slate-900 px-3 py-1.5 text-[11px] text-white placeholder:text-slate-500 outline-none focus:border-indigo-500"
                  />

                  <input
                    value={item.title || ''}
                    onChange={(e) => updateFeatureItem(idx, 'title', e.target.value)}
                    placeholder="Card title"
                    className="w-full rounded-xl border border-white/10 bg-slate-900 px-3 py-1.5 text-white outline-none focus:border-indigo-500"
                  />

                  <textarea
                    rows={2}
                    value={item.desc || ''}
                    onChange={(e) => updateFeatureItem(idx, 'desc', e.target.value)}
                    placeholder="Short description"
                    className="w-full rounded-xl border border-white/10 bg-slate-900 px-3 py-1.5 text-white outline-none focus:border-indigo-500"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
