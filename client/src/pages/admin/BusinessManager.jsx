import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Trash2, Star, Eye, EyeOff, ExternalLink, X } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';

export default function BusinessManager() {
  const { businesses, addBusiness, updateBusiness, deleteBusiness } = usePlatform();
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    name: '',
    slug: '',
    category: 'Business',
    shortDescription: '',
    componentKey: 'apex-athletic',
    primary: '#6366F1',
  });

  const handleCreate = (e) => {
    e.preventDefault();
    addBusiness({
      name: form.name,
      slug: form.slug || form.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      category: form.category,
      shortDescription: form.shortDescription,
      componentKey: form.componentKey,
      colors: {
        primary: form.primary,
        secondary: '#0F172A',
        accent: form.primary,
        background: '#F8FAFC',
        text: '#0F172A',
      },
    });
    setShowModal(false);
    setForm({
      name: '',
      slug: '',
      category: 'Business',
      shortDescription: '',
      componentKey: 'apex-athletic',
      primary: '#6366F1',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Business Management</h1>
          <p className="text-sm text-slate-400">
            Add, toggle active state, feature, change slugs, or delete showcased businesses.
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-indigo-500"
        >
          <Plus className="h-4 w-4" /> Add New Business
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {businesses.map((b) => (
          <div key={b.id} className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70">
            <div className="relative h-36 bg-slate-800">
              <img src={b.thumbnail} alt={b.name} className="h-full w-full object-cover object-top" />
              <div className="absolute right-2 top-2 flex gap-1.5">
                <button
                  onClick={() => updateBusiness(b.id, { featured: !b.featured })}
                  title="Toggle Featured"
                  className={`rounded-lg p-1.5 backdrop-blur ${
                    b.featured ? 'bg-amber-500 text-slate-950' : 'bg-black/50 text-white'
                  }`}
                >
                  <Star className="h-3.5 w-3.5 fill-current" />
                </button>
                <button
                  onClick={() => updateBusiness(b.id, { active: !b.active })}
                  title="Toggle Active"
                  className={`rounded-lg p-1.5 backdrop-blur ${
                    b.active ? 'bg-emerald-500 text-slate-950' : 'bg-black/60 text-slate-300'
                  }`}
                >
                  {b.active ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                </button>
              </div>
            </div>

            <div className="p-4 space-y-3">
              <div>
                <h3 className="text-base font-bold text-white">{b.name}</h3>
                <p className="text-xs text-slate-400">{b.category}</p>
              </div>

              <div className="flex items-center gap-2 text-[11px]">
                <span className="text-slate-500">Slug:</span>
                <input
                  value={b.slug}
                  onChange={(e) => updateBusiness(b.id, { slug: e.target.value })}
                  className="flex-1 rounded border border-white/10 bg-slate-950 px-2 py-1 font-mono text-indigo-300 outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-3">
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={b.colors?.primary || '#6366F1'}
                    onChange={(e) =>
                      updateBusiness(b.id, {
                        colors: { ...b.colors, primary: e.target.value },
                      })
                    }
                    title="Primary Brand Color"
                    className="h-7 w-7 cursor-pointer rounded border-0 bg-transparent"
                  />
                  <Link
                    to={`/business/${b.slug}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs text-slate-200 hover:bg-white/10"
                  >
                    <ExternalLink className="h-3 w-3" /> Preview
                  </Link>
                </div>

                <button
                  onClick={() => {
                    if (window.confirm(`Delete "${b.name}" from showcase?`)) {
                      deleteBusiness(b.id);
                    }
                  }}
                  className="rounded-lg p-1.5 text-rose-400 hover:bg-rose-500/10"
                  title="Delete business"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-900 p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">Add New Business</h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleCreate} className="mt-5 space-y-4 text-xs">
              <div>
                <label className="mb-1 block text-slate-300">Business Name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-white outline-none focus:border-indigo-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-slate-300">Slug</label>
                  <input
                    placeholder="auto-generated"
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    className="w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-2 font-mono text-white outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-slate-300">Category</label>
                  <input
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-white outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-slate-300">Base Website Design Module</label>
                <select
                  value={form.componentKey}
                  onChange={(e) => setForm({ ...form, componentKey: e.target.value })}
                  className="w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-white outline-none"
                >
                  <option value="apex-athletic">Apex Athletic Club (Fitness)</option>
                  <option value="hostelease">HostelEase SaaS</option>
                  <option value="autofix-express">AutoFix Express (Automotive)</option>
                  <option value="pharmaquick">PharmaQuick (Pharmacy)</option>
                  <option value="glow-and-grace">Glow & Grace (Salon & Spa)</option>
                  <option value="rationmart">RationMart (Grocery)</option>
                  <option value="brew-and-bloom">Brew & Bloom (Cafe)</option>
                  <option value="kanak-jewels">Kanak Jewels (Jewelry)</option>
                  <option value="the-spice-table">The Spice Table (Restaurant)</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-slate-300">Short Description</label>
                <textarea
                  rows={2}
                  value={form.shortDescription}
                  onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
                  className="w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-white outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500"
              >
                Create Business Website
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
