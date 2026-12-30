import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle2, MessageSquare } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F8FAFC]">
      {/* Branded Gradient Header */}
      <section
        className="text-white"
        style={{
          background: 'linear-gradient(115deg, #059669 0%, #0D9488 50%, #0284C7 100%)',
        }}
      >
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white">
            <MessageSquare className="h-3 w-3" /> Contact Us
          </span>
          <h1 className="mt-3 text-3xl font-black uppercase tracking-tight sm:text-5xl">
            Let’s Build Your Next Website
          </h1>
          <p className="mt-3 max-w-xl text-sm text-emerald-50/90 sm:text-base">
            Want to customize one of the showcased business websites or launch a brand-new design?
            Reach out and we’ll respond quickly.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          {/* Left Contact Cards */}
          <div className="space-y-4 lg:col-span-5">
            {[
              { icon: Mail, label: 'Email Us', value: 'hello@showcasehub.studio' },
              { icon: Phone, label: 'Call / WhatsApp', value: '+91 98100 12345' },
              { icon: MapPin, label: 'Location', value: 'Cyber City, Gurugram • Remote Worldwide' },
            ].map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">{label}</p>
                  <p className="text-sm font-semibold text-slate-900">{value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Form Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle2 className="h-12 w-12 text-emerald-500" />
                <h3 className="mt-4 text-xl font-extrabold text-slate-900">Inquiry Received!</h3>
                <p className="mt-2 text-sm text-slate-600">
                  Thank you for reaching out. Our team will contact you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-xl border border-slate-300 px-5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-slate-700">Your Name</label>
                    <input
                      required
                      type="text"
                      placeholder="Alex Sharma"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-slate-700">Email Address</label>
                    <input
                      required
                      type="email"
                      placeholder="alex@company.com"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:bg-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-700">Interested Design</label>
                  <select className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:bg-white">
                    <option>Apex Athletic Club</option>
                    <option>HostelEase</option>
                    <option>AutoFix Express</option>
                    <option>PharmaQuick</option>
                    <option>Glow & Grace</option>
                    <option>RationMart</option>
                    <option>Brew & Bloom</option>
                    <option>Custom Website</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-700">Message</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about your project..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-teal-500 focus:bg-white"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white shadow-md shadow-orange-500/25 transition hover:bg-orange-600"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
