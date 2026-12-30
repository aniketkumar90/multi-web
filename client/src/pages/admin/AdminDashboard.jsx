import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Eye, Star, Images, ArrowUpRight, FileEdit } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';

export default function AdminDashboard() {
  const { businesses, mediaLibrary } = usePlatform();
  const activeCount = businesses.filter((b) => b.active).length;
  const featuredCount = businesses.filter((b) => b.featured).length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">Dashboard Overview</h1>
        <p className="mt-1 text-sm text-slate-400">
          Central control panel for all showcased business websites.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Businesses', value: businesses.length, icon: Building2, color: 'text-indigo-400 bg-indigo-500/15' },
          { label: 'Active Websites', value: activeCount, icon: Eye, color: 'text-emerald-400 bg-emerald-500/15' },
          { label: 'Featured', value: featuredCount, icon: Star, color: 'text-amber-400 bg-amber-500/15' },
          { label: 'Media Assets', value: mediaLibrary.length, icon: Images, color: 'text-fuchsia-400 bg-fuchsia-500/15' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
            <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${color}`}>
              <Icon className="h-5 w-5" />
            </div>
            <p className="mt-4 text-3xl font-extrabold text-white">{value}</p>
            <p className="mt-1 text-xs text-slate-400">{label}</p>
          </div>
        ))}
      </div>

      {/* Quick Business Table */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <h2 className="text-base font-bold text-white">Managed Websites</h2>
          <Link to="/admin/businesses" className="text-xs font-semibold text-indigo-400 hover:underline">
            Manage All →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-white/10 bg-white/[0.02] text-slate-400">
              <tr>
                <th className="px-6 py-3">Business</th>
                <th className="px-6 py-3">Category</th>
                <th className="px-6 py-3">Route</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {businesses.map((b) => (
                <tr key={b.id} className="hover:bg-white/[0.02]">
                  <td className="px-6 py-3.5 font-semibold text-white">
                    <div className="flex items-center gap-3">
                      <img src={b.thumbnail} alt="" className="h-9 w-14 rounded object-cover" />
                      <span>{b.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-3.5 text-slate-300">{b.category}</td>
                  <td className="px-6 py-3.5 font-mono text-indigo-300">/business/{b.slug}</td>
                  <td className="px-6 py-3.5">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                        b.active
                          ? 'bg-emerald-500/15 text-emerald-300'
                          : 'bg-slate-500/20 text-slate-400'
                      }`}
                    >
                      {b.active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-6 py-3.5 text-right">
                    <div className="inline-flex items-center gap-2">
                      <Link
                        to={`/admin/content?business=${b.id}`}
                        className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1 text-slate-200 hover:bg-white/10"
                      >
                        <FileEdit className="h-3 w-3" /> Edit
                      </Link>
                      <Link
                        to={`/business/${b.slug}`}
                        className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1 font-semibold text-white hover:bg-indigo-500"
                      >
                        Open <ArrowUpRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
