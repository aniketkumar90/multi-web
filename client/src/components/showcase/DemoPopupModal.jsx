import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Send, Loader2, Sparkles } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';

export default function DemoPopupModal() {
  const { leadFormConfig, demoModal, closeDemoModal, submitLead, businesses } = usePlatform();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    businessType: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (demoModal.open) {
      setSubmitted(false);
      setError('');
    }
  }, [demoModal.open]);

  useEffect(() => {
    if (!demoModal.open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeDemoModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [demoModal.open, closeDemoModal]);

  if (!demoModal.open || !leadFormConfig.enabled) return null;

  const categories = [...new Set(businesses.map((b) => b.category))];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      setError('Please enter your name and email address.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await submitLead({
        ...form,
        sourceButton: demoModal.source || 'Book a Demo',
      });
      setSubmitted(true);
      setForm({ name: '', email: '', phone: '', businessType: '', message: '' });
    } catch (err) {
      setError(err.message || 'Could not submit request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
      onClick={closeDemoModal}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-fadeIn relative w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
      >
        {/* Top Gradient Header */}
        <div className="relative bg-gradient-to-r from-emerald-600 via-teal-600 to-sky-600 px-6 py-6 text-white">
          <button
            onClick={closeDemoModal}
            aria-label="Close popup"
            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
            <Sparkles className="h-3 w-3" /> {demoModal.source || 'Book a Demo'}
          </div>
          <h3 className="mt-2 text-2xl font-extrabold leading-tight">
            {leadFormConfig.title}
          </h3>
          <p className="mt-1 text-xs text-emerald-50/90 leading-relaxed">
            {leadFormConfig.subtitle}
          </p>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="py-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h4 className="mt-4 text-xl font-bold text-slate-900">
                {leadFormConfig.successTitle}
              </h4>
              <p className="mt-2 text-sm text-slate-600">
                {leadFormConfig.successMessage}
              </p>
              <button
                onClick={closeDemoModal}
                className="mt-6 rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-slate-800"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                  {error}
                </div>
              )}

              <div className="grid gap-3.5 sm:grid-cols-2">
                <label className="block space-y-1 text-xs">
                  <span className="font-semibold text-slate-700">Full Name *</span>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:bg-white"
                  />
                </label>

                <label className="block space-y-1 text-xs">
                  <span className="font-semibold text-slate-700">Email Address *</span>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:bg-white"
                  />
                </label>
              </div>

              {(leadFormConfig.showPhone || leadFormConfig.showBusinessType) && (
                <div className="grid gap-3.5 sm:grid-cols-2">
                  {leadFormConfig.showPhone && (
                    <label className="block space-y-1 text-xs">
                      <span className="font-semibold text-slate-700">Phone / WhatsApp</span>
                      <input
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:bg-white"
                      />
                    </label>
                  )}

                  {leadFormConfig.showBusinessType && (
                    <label className="block space-y-1 text-xs">
                      <span className="font-semibold text-slate-700">Business Type</span>
                      <select
                        value={form.businessType}
                        onChange={(e) => setForm({ ...form, businessType: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:bg-white"
                      >
                        <option value="">Select category...</option>
                        {categories.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                        <option value="Other / Custom Website">Other / Custom Website</option>
                      </select>
                    </label>
                  )}
                </div>
              )}

              {leadFormConfig.showMessage && (
                <label className="block space-y-1 text-xs">
                  <span className="font-semibold text-slate-700">Requirements (Optional)</span>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share what kind of website or features you need..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:bg-white"
                  />
                </label>
              )}

              <button
                type="submit"
                disabled={submitting}
                style={{ backgroundColor: leadFormConfig.submitBtnColor || '#F97316' }}
                className="flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold text-white shadow-lg transition hover:brightness-110 disabled:opacity-70"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Submitting...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" /> {leadFormConfig.submitBtnText}
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
