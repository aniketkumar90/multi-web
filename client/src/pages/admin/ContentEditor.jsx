import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Save,
  ExternalLink,
  CheckCircle2,
  Eye,
  EyeOff,
  Upload,
  Cloud,
  ChevronDown,
  ChevronUp,
  Image as ImageIcon,
  Plus,
  Trash2,
} from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Default section schemas for rich editing when a business doesn't have sectionData yet
function getDefaultSectionItems(biz, secId) {
  if (biz.sectionData?.[secId]?.items) return biz.sectionData[secId].items;
  const map = {
    's-standard': [
      { title: 'World-Class Iron', desc: 'Premium Eleiko & Hammer Strength platforms', image: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798620766/showcasehub/assets/apex-pack/02-iron-arena.jpg' },
      { title: 'Elite Youth Community', desc: 'Social networking, run clubs, and member events', image: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798620766/showcasehub/assets/apex-pack/05-youth-community.jpg' },
      { title: 'Luxury Bio-Recovery', desc: 'Ice baths, infrared sauna, and compression lounges', image: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798620765/showcasehub/assets/apex-pack/04-recovery.jpg' },
      { title: 'Next-Gen Tech App', desc: 'Biometric club access and wearable integration', image: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798620765/showcasehub/assets/apex-pack/09-member-app.jpg' },
    ],
    's-grounds': [
      { title: 'The Iron Arena', desc: 'Heavy lifting & functional platforms', image: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798620766/showcasehub/assets/apex-pack/02-iron-arena.jpg' },
      { title: 'The Performance Turf', desc: 'Agility, plyometrics & athletic training', image: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798620766/showcasehub/assets/apex-pack/03-performance-turf.jpg' },
      { title: 'Apex Studio', desc: 'Immersive high-tempo boxing and HIIT sessions', image: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798620765/showcasehub/assets/apex-pack/06-apex-studio.jpg' },
      { title: 'The Recovery Suite', desc: 'Cold plunge, sauna & smoothie lounge', image: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798620765/showcasehub/assets/apex-pack/04-recovery.jpg' },
    ],
    's-community': [
      { title: 'Community Social Events', desc: 'Evening member mixers & networking', image: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798620766/showcasehub/assets/apex-pack/05-youth-community.jpg' },
      { title: 'Run Clubs', desc: 'Weekly sunrise urban group runs', image: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798620765/showcasehub/assets/apex-pack/08-run-club.jpg' },
      { title: 'DJ Training Nights', desc: 'Live DJ sessions inside the studio', image: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798620765/showcasehub/assets/apex-pack/06-apex-studio.jpg' },
      { title: 'Social Cafe & Lounge', desc: 'Work, recover, and connect', image: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798620765/showcasehub/assets/apex-pack/07-social-cafe.jpg' },
      { title: 'Exclusive Merchandise', desc: 'Limited edition club apparel drops', image: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798620765/showcasehub/assets/apex-pack/10-merchandise.jpg' },
    ],
    's-services': [
      { title: 'Periodic Servicing', desc: 'Complete oil change, filters, and 40-point check', price: '', image: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798613991/showcasehub/assets/autofix-express/svc1.jpg' },
      { title: 'Brake & Clutch Repair', desc: 'Genuine brake pads, rotor resurfacing & clutch kits', price: '', image: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798613991/showcasehub/assets/autofix-express/svc2.jpg' },
      { title: 'AC & Heating Service', desc: 'Gas top-up, condenser cleaning & cooling diagnostics', price: '', image: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798613991/showcasehub/assets/autofix-express/svc3.jpg' },
    ],
    's-menu': [
      { title: 'Vanilla Oat Milk Latte', desc: 'House vanilla bean, velvety oat milk & espresso', price: '$5.50', image: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798614477/showcasehub/assets/brew-and-bloom/menu1.jpg' },
      { title: 'Ethiopian Pour-Over', desc: 'Bright floral notes with bergamot finish', price: '$5.00', image: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798614478/showcasehub/assets/brew-and-bloom/menu2.jpg' },
      { title: 'Almond Croissant', desc: 'Twice-baked flaky pastry filled with almond cream', price: '$4.75', image: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798614479/showcasehub/assets/brew-and-bloom/menu3.jpg' },
      { title: 'Avocado & Poached Egg Toast', desc: 'Sourdough, smashed avocado & microgreens', price: '$11.50', image: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798614481/showcasehub/assets/brew-and-bloom/menu4.jpg' },
      { title: 'Matcha Rose Latte', desc: 'Ceremonial Uji matcha steamed with rose milk', price: '$6.00', image: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798614482/showcasehub/assets/brew-and-bloom/menu5.jpg' },
    ],
    's-categories': [
      { title: 'Atta, Dal & Rice', desc: 'Daily staples', image: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798613996/showcasehub/assets/rationmart/cat1.jpg' },
      { title: 'Edible Oils & Ghee', desc: 'Pure cooking oils', image: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798613996/showcasehub/assets/rationmart/cat2.jpg' },
      { title: 'Fresh Fruits & Veggies', desc: 'Farm fresh produce', image: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798613996/showcasehub/assets/rationmart/cat3.jpg' },
      { title: 'Spices & Masalas', desc: 'Authentic Indian spices', image: 'https://res.cloudinary.com/dbwurlw7/image/upload/v1798613996/showcasehub/assets/rationmart/cat4.jpg' },
    ],
  };
  return map[secId] || [];
}

export default function ContentEditor() {
  const { businesses, updateBusiness, updateBusinessContent, addMedia } = usePlatform();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialId = searchParams.get('business') || businesses[0]?.id;
  const [selectedId, setSelectedId] = useState(initialId);
  const [activeTab, setActiveTab] = useState('s-hero');
  const [uploadingKey, setUploadingKey] = useState(null);
  const [savedMsg, setSavedMsg] = useState('');

  const biz = businesses.find((b) => b.id === selectedId) || businesses[0];

  const [general, setGeneral] = useState({});
  const [sections, setSections] = useState([]);
  const [sectionData, setSectionData] = useState({});

  useEffect(() => {
    if (!biz) return;
    setGeneral({
      name: biz.name || '',
      logoText: biz.logoText || '',
      category: biz.category || '',
      shortDescription: biz.shortDescription || '',
      websiteTitle: biz.content?.websiteTitle || '',
      heroHeading: biz.content?.heroHeading || '',
      heroDescription: biz.content?.heroDescription || '',
      heroCtaText: biz.content?.heroCtaText || '',
      heroSecondaryCta: biz.content?.heroSecondaryCta || '',
      heroImage: biz.content?.heroImage || '',
      bannerStat: biz.content?.bannerStat || '',
      navbarCta: biz.content?.navbarCta || '',
      contactEmail: biz.content?.contactEmail || '',
      contactPhone: biz.content?.contactPhone || '',
      address: biz.content?.address || '',
      hours: biz.content?.hours || '',
      footerText: biz.content?.footerText || '',
    });
    setSections(biz.sections || []);
    setSectionData(biz.sectionData || {});
    setActiveTab('s-hero');
  }, [selectedId, biz?.id]);

  if (!biz) return null;

  const notify = (text) => {
    setSavedMsg(text);
    setTimeout(() => setSavedMsg(''), 2800);
  };

  const handleSelectProject = (id) => {
    setSelectedId(id);
    setSearchParams({ business: id }, { replace: true });
  };

  // Upload any image directly to Cloudinary and return its secure_url
  const uploadToCloudinary = async (file, key, onUrl) => {
    if (!file) return;
    setUploadingKey(key);
    try {
      const fd = new FormData();
      fd.append('image', file);
      fd.append('businessId', biz.id);
      const res = await fetch(`${API_URL}/upload`, { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');
      onUrl(data.url);
      addMedia({ businessId: biz.id, name: `${biz.name} - ${key}`, url: data.url, publicId: data.public_id, section: key });
      notify('Image uploaded to Cloudinary! Click Save Changes.');
    } catch (err) {
      const reader = new FileReader();
      reader.onload = () => {
        onUrl(reader.result);
        notify(`Loaded locally (${err.message})`);
      };
      reader.readAsDataURL(file);
    } finally {
      setUploadingKey(null);
    }
  };

  const toggleSectionVisible = (secId) => {
    setSections((prev) => prev.map((s) => (s.id === secId ? { ...s, visible: !s.visible } : s)));
  };

  const moveSection = (index, dir) => {
    const next = [...sections];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setSections(next.map((s, i) => ({ ...s, order: i + 1 })));
  };

  const ensureSectionObj = (secId) => {
    const existing = sectionData[secId];
    if (existing) return existing;
    return {
      heading: sections.find((s) => s.id === secId)?.label || '',
      subheading: '',
      items: getDefaultSectionItems(biz, secId),
    };
  };

  const updateSectionField = (secId, field, value) => {
    const current = ensureSectionObj(secId);
    setSectionData((prev) => ({ ...prev, [secId]: { ...current, [field]: value } }));
  };

  const updateSectionItem = (secId, idx, field, value) => {
    const current = ensureSectionObj(secId);
    const items = [...(current.items || [])];
    items[idx] = { ...items[idx], [field]: value };
    setSectionData((prev) => ({ ...prev, [secId]: { ...current, items } }));
  };

  const addSectionItem = (secId) => {
    const current = ensureSectionObj(secId);
    const items = [...(current.items || []), { title: 'New Item', desc: 'Description here', price: '', image: '' }];
    setSectionData((prev) => ({ ...prev, [secId]: { ...current, items } }));
  };

  const removeSectionItem = (secId, idx) => {
    const current = ensureSectionObj(secId);
    const items = (current.items || []).filter((_, i) => i !== idx);
    setSectionData((prev) => ({ ...prev, [secId]: { ...current, items } }));
  };

  const handleSaveAll = () => {
    updateBusiness(biz.id, {
      name: general.name,
      logoText: general.logoText,
      category: general.category,
      shortDescription: general.shortDescription,
      sections,
      sectionData,
    });
    updateBusinessContent(biz.id, {
      websiteTitle: general.websiteTitle,
      heroHeading: general.heroHeading,
      heroDescription: general.heroDescription,
      heroCtaText: general.heroCtaText,
      heroSecondaryCta: general.heroSecondaryCta,
      heroImage: general.heroImage,
      bannerStat: general.bannerStat,
      navbarCta: general.navbarCta,
      contactEmail: general.contactEmail,
      contactPhone: general.contactPhone,
      address: general.address,
      hours: general.hours,
      footerText: general.footerText,
    });
    notify(`All sections saved for ${biz.name}!`);
  };

  const activeSec = sections.find((s) => s.id === activeTab);
  const currentSecObj = activeTab !== 's-hero' && activeTab !== 's-brand' && activeTab !== 's-footer'
    ? ensureSectionObj(activeTab)
    : null;

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">All-Sections Visual Editor</h1>
          <p className="text-xs text-slate-400">
            Select any project below, pick any section, replace images via Cloudinary, edit text & save live.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          {savedMsg && (
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" /> {savedMsg}
            </span>
          )}
          <Link
            to={`/business/${biz.slug}`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/10"
          >
            <ExternalLink className="h-3.5 w-3.5" /> View Live
          </Link>
          <button
            onClick={handleSaveAll}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2 text-xs font-bold text-white shadow-lg shadow-indigo-600/25 hover:bg-indigo-500"
          >
            <Save className="h-3.5 w-3.5" /> Save Changes
          </button>
        </div>
      </div>

      {/* Horizontal Project Selector */}
      <div className="flex gap-2.5 overflow-x-auto pb-2">
        {businesses.map((b) => {
          const active = b.id === biz.id;
          return (
            <button
              key={b.id}
              onClick={() => handleSelectProject(b.id)}
              className={`flex shrink-0 items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition ${
                active
                  ? 'border-indigo-500 bg-indigo-600/20 text-white shadow-lg'
                  : 'border-white/10 bg-slate-900/70 text-slate-300 hover:bg-white/5'
              }`}
            >
              <img src={b.thumbnail} alt="" className="h-8 w-12 rounded object-cover object-top" />
              <div className="leading-tight">
                <p className="text-xs font-bold">{b.name}</p>
                <p className="text-[10px] text-slate-400">{b.category}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Two-column Editor: Sections List + Active Section Form */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Sections Navigation */}
        <aside className="space-y-1.5 rounded-2xl border border-white/10 bg-slate-900/70 p-3 lg:col-span-4 lg:sticky lg:top-0 lg:self-start">
          <p className="px-2 pb-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            {biz.name} — Sections
          </p>

          <button
            onClick={() => setActiveTab('s-brand')}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold transition ${
              activeTab === 's-brand' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-white/5'
            }`}
          >
            <span>Brand & Navbar Settings</span>
          </button>

          {sections.map((s, idx) => (
            <div
              key={s.id}
              className={`flex items-center gap-1 rounded-xl px-2 py-1.5 transition ${
                activeTab === s.id ? 'bg-indigo-600 text-white' : 'bg-white/[0.02] text-slate-300 hover:bg-white/5'
              }`}
            >
              <button
                onClick={() => setActiveTab(s.id)}
                className="flex-1 truncate px-1.5 py-1 text-left text-xs font-semibold"
              >
                {idx + 1}. {s.label}
              </button>
              <button
                onClick={() => moveSection(idx, -1)}
                title="Move up"
                className="rounded p-1 opacity-70 hover:bg-white/10 hover:opacity-100"
              >
                <ChevronUp className="h-3 w-3" />
              </button>
              <button
                onClick={() => moveSection(idx, 1)}
                title="Move down"
                className="rounded p-1 opacity-70 hover:bg-white/10 hover:opacity-100"
              >
                <ChevronDown className="h-3 w-3" />
              </button>
              <button
                onClick={() => toggleSectionVisible(s.id)}
                title={s.visible ? 'Hide section' : 'Show section'}
                className={`rounded p-1 ${s.visible ? 'text-emerald-300' : 'text-slate-500'}`}
              >
                {s.visible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              </button>
            </div>
          ))}

          <button
            onClick={() => setActiveTab('s-footer')}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold transition ${
              activeTab === 's-footer' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-white/5'
            }`}
          >
            <span>Contact & Footer</span>
          </button>
        </aside>

        {/* Right: Active Section Editor */}
        <section className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 lg:col-span-8 space-y-5">
          {activeTab === 's-brand' && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-white">Brand & Navbar Settings</h2>
              <div className="grid gap-4 sm:grid-cols-2 text-xs">
                <div>
                  <label className="mb-1 block text-slate-300">Business Name</label>
                  <input value={general.name} onChange={(e) => setGeneral({ ...general, name: e.target.value })} className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white outline-none focus:border-indigo-500" />
                </div>
                <div>
                  <label className="mb-1 block text-slate-300">Logo Text</label>
                  <input value={general.logoText} onChange={(e) => setGeneral({ ...general, logoText: e.target.value })} className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white outline-none focus:border-indigo-500" />
                </div>
                <div>
                  <label className="mb-1 block text-slate-300">Category</label>
                  <input value={general.category} onChange={(e) => setGeneral({ ...general, category: e.target.value })} className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white outline-none focus:border-indigo-500" />
                </div>
                <div>
                  <label className="mb-1 block text-slate-300">Navbar CTA Button</label>
                  <input value={general.navbarCta} onChange={(e) => setGeneral({ ...general, navbarCta: e.target.value })} className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white outline-none focus:border-indigo-500" />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-slate-300">Showcase Card Description</label>
                  <textarea rows={2} value={general.shortDescription} onChange={(e) => setGeneral({ ...general, shortDescription: e.target.value })} className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white outline-none focus:border-indigo-500" />
                </div>
              </div>
            </div>
          )}

          {activeTab === 's-hero' && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-white">Hero Section</h2>
              {general.heroImage && (
                <div className="overflow-hidden rounded-xl border border-white/10 bg-slate-950">
                  <img src={general.heroImage} alt="Hero Preview" className="h-44 w-full object-cover" />
                </div>
              )}
              <div className="grid gap-4 sm:grid-cols-2 text-xs">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-slate-300">Hero Heading</label>
                  <input value={general.heroHeading} onChange={(e) => setGeneral({ ...general, heroHeading: e.target.value })} className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white outline-none focus:border-indigo-500" />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-slate-300">Hero Description</label>
                  <textarea rows={2} value={general.heroDescription} onChange={(e) => setGeneral({ ...general, heroDescription: e.target.value })} className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white outline-none focus:border-indigo-500" />
                </div>
                <div>
                  <label className="mb-1 block text-slate-300">Primary CTA Text</label>
                  <input value={general.heroCtaText} onChange={(e) => setGeneral({ ...general, heroCtaText: e.target.value })} className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white outline-none" />
                </div>
                <div>
                  <label className="mb-1 block text-slate-300">Secondary CTA Text</label>
                  <input value={general.heroSecondaryCta} onChange={(e) => setGeneral({ ...general, heroSecondaryCta: e.target.value })} className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white outline-none" />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-slate-300">Trust / Banner Stat Line</label>
                  <input value={general.bannerStat} onChange={(e) => setGeneral({ ...general, bannerStat: e.target.value })} className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white outline-none" />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-slate-300">Hero Background Image (URL or Upload to Cloudinary)</label>
                  <div className="flex gap-2">
                    <input value={general.heroImage} onChange={(e) => setGeneral({ ...general, heroImage: e.target.value })} className="flex-1 rounded-xl border border-white/10 bg-slate-950 px-3 py-2 font-mono text-[11px] text-white outline-none" />
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-500">
                      {uploadingKey === 'hero' ? <Cloud className="h-3.5 w-3.5 animate-pulse" /> : <Upload className="h-3.5 w-3.5" />}
                      Upload
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => uploadToCloudinary(e.target.files?.[0], 'hero', (url) => setGeneral((g) => ({ ...g, heroImage: url })))}
                      />
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 's-footer' && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-white">Contact & Footer</h2>
              <div className="grid gap-4 sm:grid-cols-2 text-xs">
                <div>
                  <label className="mb-1 block text-slate-300">Email</label>
                  <input value={general.contactEmail} onChange={(e) => setGeneral({ ...general, contactEmail: e.target.value })} className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white outline-none" />
                </div>
                <div>
                  <label className="mb-1 block text-slate-300">Phone</label>
                  <input value={general.contactPhone} onChange={(e) => setGeneral({ ...general, contactPhone: e.target.value })} className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white outline-none" />
                </div>
                <div>
                  <label className="mb-1 block text-slate-300">Address</label>
                  <input value={general.address} onChange={(e) => setGeneral({ ...general, address: e.target.value })} className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white outline-none" />
                </div>
                <div>
                  <label className="mb-1 block text-slate-300">Hours</label>
                  <input value={general.hours} onChange={(e) => setGeneral({ ...general, hours: e.target.value })} className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white outline-none" />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-slate-300">Footer Copyright Text</label>
                  <input value={general.footerText} onChange={(e) => setGeneral({ ...general, footerText: e.target.value })} className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white outline-none" />
                </div>
              </div>
            </div>
          )}

          {currentSecObj && activeSec && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-white">{activeSec.label}</h2>
                <button
                  onClick={() => addSectionItem(activeSec.id)}
                  className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-600"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Card / Item
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 text-xs">
                <div>
                  <label className="mb-1 block text-slate-300">Section Heading</label>
                  <input
                    value={currentSecObj.heading || ''}
                    onChange={(e) => updateSectionField(activeSec.id, 'heading', e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-slate-300">Section Subheading</label>
                  <input
                    value={currentSecObj.subheading || ''}
                    onChange={(e) => updateSectionField(activeSec.id, 'subheading', e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-white outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="space-y-3">
                {(currentSecObj.items || []).map((item, idx) => {
                  const upKey = `${activeSec.id}-${idx}`;
                  return (
                    <div key={idx} className="rounded-xl border border-white/10 bg-slate-950/70 p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-300">
                          Card #{idx + 1}
                        </span>
                        <button
                          onClick={() => removeSectionItem(activeSec.id, idx)}
                          className="text-rose-400 hover:text-rose-300"
                          title="Delete card"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="flex flex-col gap-3 sm:flex-row">
                        {/* Image thumbnail */}
                        <div className="flex h-20 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-slate-900 text-slate-500">
                          {item.image ? (
                            <img src={item.image} alt="" className="h-full w-full object-cover" />
                          ) : (
                            <ImageIcon className="h-5 w-5" />
                          )}
                        </div>

                        <div className="flex-1 grid gap-2 sm:grid-cols-2 text-xs">
                          <input
                            placeholder="Title"
                            value={item.title || ''}
                            onChange={(e) => updateSectionItem(activeSec.id, idx, 'title', e.target.value)}
                            className="rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-white outline-none focus:border-indigo-500"
                          />
                          <input
                            placeholder="Price / Badge (optional)"
                            value={item.price || ''}
                            onChange={(e) => updateSectionItem(activeSec.id, idx, 'price', e.target.value)}
                            className="rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-white outline-none"
                          />
                          <input
                            placeholder="Description"
                            value={item.desc || ''}
                            onChange={(e) => updateSectionItem(activeSec.id, idx, 'desc', e.target.value)}
                            className="sm:col-span-2 rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 text-white outline-none"
                          />
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <input
                          placeholder="Paste Image URL or upload to Cloudinary →"
                          value={item.image || ''}
                          onChange={(e) => updateSectionItem(activeSec.id, idx, 'image', e.target.value)}
                          className="flex-1 rounded-lg border border-white/10 bg-slate-900 px-3 py-1.5 font-mono text-[11px] text-white outline-none"
                        />
                        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-indigo-500">
                          {uploadingKey === upKey ? <Cloud className="h-3.5 w-3.5 animate-pulse" /> : <Upload className="h-3.5 w-3.5" />}
                          Upload
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                              uploadToCloudinary(e.target.files?.[0], upKey, (url) =>
                                updateSectionItem(activeSec.id, idx, 'image', url)
                              )
                            }
                          />
                        </label>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
