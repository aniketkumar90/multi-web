import React, { useState } from 'react';
import { Plus, Trash2, Eye, EyeOff } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';

export default function PageManager() {
  const { businesses, updateBusiness } = usePlatform();
  const [selectedId, setSelectedId] = useState(businesses[0]?.id);
  const [newPageTitle, setNewPageTitle] = useState('');
  const [newPageSlug, setNewPageSlug] = useState('');

  const biz = businesses.find((b) => b.id === selectedId) || businesses[0];
  if (!biz) return null;

  const toggleSection = (secId) => {
    const next = (biz.sections || []).map((s) =>
      s.id === secId ? { ...s, visible: !s.visible } : s
    );
    updateBusiness(biz.id, { sections: next });
  };

  const togglePage = (pageId) => {
    const next = (biz.pages || []).map((p) =>
      p.id === pageId ? { ...p, enabled: !p.enabled } : p
    );
    updateBusiness(biz.id, { pages: next });
  };

  const addPage = (e) => {
    e.preventDefault();
    if (!newPageTitle.trim()) return;
    const slug = newPageSlug.trim() || newPageTitle.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const next = [
      ...(biz.pages || []),
      { id: `p-${Date.now()}`, title: newPageTitle.trim(), slug, enabled: true, order: (biz.pages?.length || 0) + 1 },
    ];
    updateBusiness(biz.id, { pages: next });
    setNewPageTitle('');
    setNewPageSlug('');
  };

  const deletePage = (pageId) => {
    updateBusiness(biz.id, { pages: (biz.pages || []).filter((p) => p.id !== pageId) });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Pages & Section Visibility</h1>
          <p className="text-sm text-slate-400">
            Manage navigation menu items and toggle individual sections live.
          </p>
        </div>
        <select
          value={selectedId}
          onChange={(e) => setSelectedId(e.target.value)}
          className="rounded-xl border border-white/15 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white outline-none"
        >
          {businesses.map((b) => (
            <option key={b.id} value={b.id}>{b.name}</option>
          ))}
        </select>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Pages */}
        <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 space-y-4">
          <h2 className="text-base font-bold text-white">Navigation Pages</h2>
          <div className="space-y-2">
            {(biz.pages || []).map((p) => (
              <div key={p.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-950 px-4 py-2.5 text-xs">
                <div>
                  <span className="font-semibold text-white">{p.title}</span>
                  <span className="ml-2 font-mono text-slate-500">/{p.slug}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => togglePage(p.id)}
                    className={`rounded-lg px-2 py-1 text-[11px] font-semibold ${
                      p.enabled ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-700 text-slate-400'
                    }`}
                  >
                    {p.enabled ? 'Enabled' : 'Hidden'}
                  </button>
                  {p.slug !== '' && (
                    <button onClick={() => deletePage(p.id)} className="text-rose-400 hover:text-rose-300">
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={addPage} className="flex gap-2 pt-2">
            <input
              placeholder="New page title"
              value={newPageTitle}
              onChange={(e) => setNewPageTitle(e.target.value)}
              className="flex-1 rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-xs text-white outline-none"
            />
            <input
              placeholder="slug"
              value={newPageSlug}
              onChange={(e) => setNewPageSlug(e.target.value)}
              className="w-24 rounded-lg border border-white/10 bg-slate-950 px-3 py-2 font-mono text-xs text-white outline-none"
            />
            <button type="submit" className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white">
              <Plus className="h-3.5 w-3.5" /> Add
            </button>
          </form>
        </div>

        {/* Sections */}
        <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 space-y-4">
          <h2 className="text-base font-bold text-white">Homepage Sections Visibility</h2>
          <p className="text-xs text-slate-400">Hide or show sections immediately on {biz.name}.</p>
          <div className="space-y-2">
            {(biz.sections || []).map((s) => (
              <div key={s.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-950 px-4 py-2.5 text-xs">
                <span className="font-medium text-white">{s.label}</span>
                <button
                  onClick={() => toggleSection(s.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                    s.visible ? 'bg-indigo-500/20 text-indigo-300' : 'bg-slate-800 text-slate-500'
                  }`}
                >
                  {s.visible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                  {s.visible ? 'Visible' : 'Hidden'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
