import React, { useState, useEffect } from 'react';
import {
  Users,
  Sliders,
  Trash2,
  RefreshCw,
  Search,
  CheckCircle2,
  RotateCcw,
  Download,
  MousePointerClick,
  Mail,
  Phone,
  Calendar,
} from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';

const STATUS_STYLES = {
  new: 'bg-sky-500/20 text-sky-300 border-sky-500/30',
  contacted: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  qualified: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  closed: 'bg-slate-700/60 text-slate-300 border-white/10',
};

const TRIGGER_OPTIONS = [
  { key: 'heroSecondary', label: 'Hero "Book a Demo" Button', desc: 'Opens popup instead of going to /contact' },
  { key: 'heroPrimary', label: 'Hero "Explore All Sites" Button', desc: 'Opens popup instead of going to /projects' },
  { key: 'navDemo', label: 'Navbar "Book a Demo" Button', desc: 'Desktop & mobile top navbar button' },
  { key: 'navExplore', label: 'Navbar "Explore Sites" Button', desc: 'Desktop orange navbar CTA button' },
  { key: 'footerCta', label: 'Footer "Book a Demo / Contact" Link', desc: 'Opens popup from the site footer' },
  { key: 'floatingBtn', label: 'Floating Bottom-Right Button', desc: 'Sticky quick-demo button on all main pages' },
];

export default function LeadsManager() {
  const {
    leads,
    refreshLeads,
    updateLead,
    deleteLead,
    leadFormConfig,
    updateLeadFormConfig,
    resetLeadFormConfig,
  } = usePlatform();

  const [tab, setTab] = useState('leads'); // 'leads' | 'config'
  const [filterStatus, setFilterStatus] = useState('all');
  const [search, setSearch] = useState('');
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    refreshLeads();
  }, []);

  const flash = () => {
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 1800);
  };

  const filteredLeads = leads.filter((l) => {
    const matchStatus = filterStatus === 'all' || l.status === filterStatus;
    const q = search.trim().toLowerCase();
    const matchQuery =
      !q ||
      (l.name || '').toLowerCase().includes(q) ||
      (l.email || '').toLowerCase().includes(q) ||
      (l.phone || '').toLowerCase().includes(q) ||
      (l.businessType || '').toLowerCase().includes(q);
    return matchStatus && matchQuery;
  });

  const exportCsv = () => {
    const headers = ['Name', 'Email', 'Phone', 'Business Type', 'Source Button', 'Status', 'Message', 'Date'];
    const rows = filteredLeads.map((l) => [
      l.name || '',
      l.email || '',
      l.phone || '',
      l.businessType || '',
      l.sourceButton || '',
      l.status || 'new',
      (l.message || '').replace(/\n/g, ' '),
      l.createdAt ? new Date(l.createdAt).toLocaleString() : '',
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `anyweb-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const toggleTrigger = (key) => {
    updateLeadFormConfig({
      triggers: {
        ...leadFormConfig.triggers,
        [key]: !leadFormConfig.triggers?.[key],
      },
    });
    flash();
  };

  const counts = {
    all: leads.length,
    new: leads.filter((l) => (l.status || 'new') === 'new').length,
    contacted: leads.filter((l) => l.status === 'contacted').length,
    qualified: leads.filter((l) => l.status === 'qualified').length,
    closed: leads.filter((l) => l.status === 'closed').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Leads & Demo Popup Studio</h1>
          <p className="text-xs text-slate-400">
            Manage MongoDB leads, customize the popup demo form, and choose which buttons open it.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {savedToast && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" /> Saved & Synced!
            </span>
          )}
          <button
            onClick={() => setTab('leads')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
              tab === 'leads'
                ? 'bg-indigo-600 text-white'
                : 'border border-white/10 bg-slate-900 text-slate-300 hover:bg-white/5'
            }`}
          >
            <Users className="h-3.5 w-3.5" /> Leads ({leads.length})
          </button>
          <button
            onClick={() => setTab('config')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
              tab === 'config'
                ? 'bg-indigo-600 text-white'
                : 'border border-white/10 bg-slate-900 text-slate-300 hover:bg-white/5'
            }`}
          >
            <Sliders className="h-3.5 w-3.5" /> Form & Button Controls
          </button>
        </div>
      </div>

      {/* TAB 1: LEADS INBOX */}
      {tab === 'leads' && (
        <div className="space-y-4">
          {/* Stats / Filter Strip */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {['all', 'new', 'contacted', 'qualified', 'closed'].map((st) => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`rounded-2xl border p-3.5 text-left transition ${
                  filterStatus === st
                    ? 'border-indigo-500 bg-indigo-600/20 text-white'
                    : 'border-white/10 bg-slate-900/70 text-slate-300 hover:border-white/20'
                }`}
              >
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {st}
                </p>
                <p className="mt-1 text-2xl font-extrabold">{counts[st]}</p>
              </button>
            ))}
          </div>

          {/* Search & Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[220px] max-w-md">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, email, phone or category..."
                className="w-full rounded-xl border border-white/10 bg-slate-900 pl-10 pr-4 py-2 text-xs text-white placeholder:text-slate-500 outline-none focus:border-indigo-500"
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={refreshLeads}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-white/5"
              >
                <RefreshCw className="h-3.5 w-3.5" /> Refresh
              </button>
              <button
                onClick={exportCsv}
                disabled={filteredLeads.length === 0}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-500 disabled:opacity-40"
              >
                <Download className="h-3.5 w-3.5" /> Export CSV
              </button>
            </div>
          </div>

          {/* Leads Table / Cards */}
          {filteredLeads.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-12 text-center">
              <Users className="mx-auto h-10 w-10 text-slate-600" />
              <p className="mt-3 text-sm font-semibold text-slate-300">No leads found yet</p>
              <p className="mt-1 text-xs text-slate-500">
                Submit the popup demo form on the main website to see leads appear here live.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredLeads.map((lead) => {
                const id = lead._id || lead.id;
                const status = lead.status || 'new';
                return (
                  <div
                    key={id}
                    className="rounded-2xl border border-white/10 bg-slate-900/75 p-5 transition hover:border-white/20"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="space-y-1.5 min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base font-bold text-white">{lead.name}</h3>
                          <span className="rounded-full border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-0.5 text-[10px] font-bold text-indigo-300">
                            {lead.sourceButton || 'Book a Demo'}
                          </span>
                          {lead.businessType && (
                            <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-medium text-slate-200">
                              {lead.businessType}
                            </span>
                          )}
                          {lead.localOnly && (
                            <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-medium text-amber-300">
                              Local Cache
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
                          <a href={`mailto:${lead.email}`} className="inline-flex items-center gap-1 hover:text-white">
                            <Mail className="h-3.5 w-3.5" /> {lead.email}
                          </a>
                          {lead.phone && (
                            <a href={`tel:${lead.phone}`} className="inline-flex items-center gap-1 hover:text-white">
                              <Phone className="h-3.5 w-3.5" /> {lead.phone}
                            </a>
                          )}
                          {lead.createdAt && (
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="h-3.5 w-3.5" />
                              {new Date(lead.createdAt).toLocaleString()}
                            </span>
                          )}
                        </div>

                        {lead.message && (
                          <p className="mt-2 rounded-xl bg-slate-950/70 p-3 text-xs leading-relaxed text-slate-300">
                            {lead.message}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <select
                          value={status}
                          onChange={(e) => {
                            updateLead(id, { status: e.target.value });
                            flash();
                          }}
                          className={`rounded-xl border px-3 py-1.5 text-xs font-bold capitalize outline-none ${
                            STATUS_STYLES[status] || STATUS_STYLES.new
                          }`}
                        >
                          <option value="new" className="bg-slate-900 text-white">New</option>
                          <option value="contacted" className="bg-slate-900 text-white">Contacted</option>
                          <option value="qualified" className="bg-slate-900 text-white">Qualified</option>
                          <option value="closed" className="bg-slate-900 text-white">Closed</option>
                        </select>
                        <button
                          onClick={() => {
                            deleteLead(id);
                            flash();
                          }}
                          title="Delete lead"
                          className="rounded-xl border border-rose-500/25 bg-rose-500/10 p-2 text-rose-300 hover:bg-rose-500/20"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: FORM & BUTTON CONNECTIONS */}
      {tab === 'config' && (
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Button Connections */}
          <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <MousePointerClick className="h-4 w-4 text-indigo-400" /> Connected Buttons (Popup Triggers)
              </div>
              <button
                onClick={() => {
                  updateLeadFormConfig({ enabled: !leadFormConfig.enabled });
                  flash();
                }}
                className={`rounded-lg px-3 py-1 text-[11px] font-bold ${
                  leadFormConfig.enabled
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'bg-rose-500/20 text-rose-300'
                }`}
              >
                Popup: {leadFormConfig.enabled ? 'ENABLED' : 'DISABLED'}
              </button>
            </div>
            <p className="text-xs text-slate-400">
              Toggle which buttons across the main website should open the Demo Popup Form.
            </p>
            <div className="space-y-2.5">
              {TRIGGER_OPTIONS.map(({ key, label, desc }) => {
                const active = Boolean(leadFormConfig.triggers?.[key]);
                return (
                  <button
                    key={key}
                    onClick={() => toggleTrigger(key)}
                    className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition ${
                      active
                        ? 'border-emerald-500/40 bg-emerald-500/10'
                        : 'border-white/10 bg-slate-950/70 hover:border-white/20'
                    }`}
                  >
                    <div>
                      <p className="text-xs font-bold text-white">{label}</p>
                      <p className="text-[11px] text-slate-400">{desc}</p>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        active ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {active ? 'CONNECTED' : 'OFF'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Form Copy & Field Controls */}
          <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <Sliders className="h-4 w-4 text-indigo-400" /> Popup Form Content & Fields
              </div>
              <button
                onClick={() => {
                  resetLeadFormConfig();
                  flash();
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-300 hover:bg-amber-500/20"
              >
                <RotateCcw className="h-3 w-3" /> Reset
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <label className="block space-y-1">
                <span className="text-slate-300">Popup Title</span>
                <input
                  value={leadFormConfig.title}
                  onChange={(e) => {
                    updateLeadFormConfig({ title: e.target.value });
                    flash();
                  }}
                  className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2 text-white outline-none focus:border-indigo-500"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-slate-300">Popup Subtitle</span>
                <textarea
                  rows={2}
                  value={leadFormConfig.subtitle}
                  onChange={(e) => {
                    updateLeadFormConfig({ subtitle: e.target.value });
                    flash();
                  }}
                  className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2 text-white outline-none focus:border-indigo-500"
                />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-slate-300">Submit Button Text</span>
                  <input
                    value={leadFormConfig.submitBtnText}
                    onChange={(e) => {
                      updateLeadFormConfig({ submitBtnText: e.target.value });
                      flash();
                    }}
                    className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2 text-white outline-none focus:border-indigo-500"
                  />
                </label>

                <label className="flex items-center justify-between self-end rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2">
                  <span className="text-slate-300">Button Color</span>
                  <input
                    type="color"
                    value={leadFormConfig.submitBtnColor || '#F97316'}
                    onChange={(e) => {
                      updateLeadFormConfig({ submitBtnColor: e.target.value });
                      flash();
                    }}
                    className="h-6 w-8 cursor-pointer bg-transparent"
                  />
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-slate-300">Floating Button Label</span>
                <input
                  value={leadFormConfig.floatingBtnText || ''}
                  onChange={(e) => {
                    updateLeadFormConfig({ floatingBtnText: e.target.value });
                    flash();
                  }}
                  className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2 text-white outline-none focus:border-indigo-500"
                />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-slate-300">Success Heading</span>
                  <input
                    value={leadFormConfig.successTitle}
                    onChange={(e) => {
                      updateLeadFormConfig({ successTitle: e.target.value });
                      flash();
                    }}
                    className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2 text-white outline-none focus:border-indigo-500"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-slate-300">Success Message</span>
                  <input
                    value={leadFormConfig.successMessage}
                    onChange={(e) => {
                      updateLeadFormConfig({ successMessage: e.target.value });
                      flash();
                    }}
                    className="w-full rounded-xl border border-white/10 bg-slate-950 px-3.5 py-2 text-white outline-none focus:border-indigo-500"
                  />
                </label>
              </div>

              <div className="pt-2 space-y-2">
                <p className="font-semibold text-slate-300">Optional Form Fields</p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { key: 'showPhone', label: 'Phone Field' },
                    { key: 'showBusinessType', label: 'Business Type' },
                    { key: 'showMessage', label: 'Message Box' },
                  ].map(({ key, label }) => (
                    <button
                      key={key}
                      onClick={() => {
                        updateLeadFormConfig({ [key]: !leadFormConfig[key] });
                        flash();
                      }}
                      className={`rounded-xl border py-2 text-[11px] font-bold transition ${
                        leadFormConfig[key]
                          ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                          : 'border-white/10 bg-slate-950 text-slate-500'
                      }`}
                    >
                      {label}: {leadFormConfig[key] ? 'ON' : 'OFF'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
