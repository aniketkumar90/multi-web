import React, { useState } from 'react';
import { Trash2, Upload, CheckCircle2, Cloud, AlertCircle } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function MediaLibrary() {
  const { businesses, mediaLibrary, addMedia, deleteMedia, updateBusinessContent } = usePlatform();
  const [filterBiz, setFilterBiz] = useState('all');
  const [uploadName, setUploadName] = useState('');
  const [uploadBiz, setUploadBiz] = useState(businesses[0]?.id || '');
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null); // { type: 'ok' | 'warn', text }

  const filtered =
    filterBiz === 'all' ? mediaLibrary : mediaLibrary.filter((m) => m.businessId === filterBiz);

  const showStatus = (type, text) => {
    setStatusMsg({ type, text });
    setTimeout(() => setStatusMsg(null), 4000);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('businessId', uploadBiz);

      const res = await fetch(`${API_URL}/upload`, {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Cloudinary upload failed');

      addMedia({
        businessId: uploadBiz,
        name: uploadName || file.name,
        url: data.url,
        publicId: data.public_id,
        section: 'Cloudinary',
      });
      setUploadName('');
      showStatus('ok', 'Uploaded to Cloudinary!');
    } catch (err) {
      // Fallback to local data URL so the UI keeps working even offline / before keys are added
      const reader = new FileReader();
      reader.onload = () => {
        addMedia({
          businessId: uploadBiz,
          name: uploadName || file.name,
          url: reader.result,
          section: 'Local Preview',
        });
        setUploadName('');
        showStatus('warn', `Saved locally (${err.message})`);
      };
      reader.readAsDataURL(file);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleDelete = async (item) => {
    if (item.publicId) {
      try {
        await fetch(`${API_URL}/upload`, {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ public_id: item.publicId }),
        });
      } catch {
        // Ignore network errors when deleting
      }
    }
    deleteMedia(item.id);
  };

  const assignAsHero = (item) => {
    updateBusinessContent(item.businessId, { heroImage: item.url });
    const biz = businesses.find((b) => b.id === item.businessId);
    showStatus('ok', `Assigned "${item.name}" as Hero Image for ${biz?.name || 'business'}!`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Media Library</h1>
          <p className="text-sm text-slate-400">
            Upload images to Cloudinary and assign them directly to any business hero or section.
          </p>
        </div>

        <select
          value={filterBiz}
          onChange={(e) => setFilterBiz(e.target.value)}
          className="rounded-xl border border-white/15 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white outline-none"
        >
          <option value="all">All Businesses</option>
          {businesses.map((b) => (
            <option key={b.id} value={b.id}>{b.name}</option>
          ))}
        </select>
      </div>

      {/* Upload bar */}
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-dashed border-indigo-500/40 bg-indigo-950/20 p-4">
        <input
          placeholder="Asset label (optional)"
          value={uploadName}
          onChange={(e) => setUploadName(e.target.value)}
          className="rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-xs text-white outline-none"
        />
        <select
          value={uploadBiz}
          onChange={(e) => setUploadBiz(e.target.value)}
          className="rounded-lg border border-white/10 bg-slate-950 px-3 py-2 text-xs text-white outline-none"
        >
          {businesses.map((b) => (
            <option key={b.id} value={b.id}>{b.name}</option>
          ))}
        </select>
        <label
          className={`inline-flex cursor-pointer items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500 ${
            uploading ? 'opacity-60 pointer-events-none' : ''
          }`}
        >
          {uploading ? <Cloud className="h-3.5 w-3.5 animate-pulse" /> : <Upload className="h-3.5 w-3.5" />}
          {uploading ? 'Uploading...' : 'Upload to Cloudinary'}
          <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
        </label>
        {statusMsg && (
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
              statusMsg.type === 'ok' ? 'text-emerald-400' : 'text-amber-300'
            }`}
          >
            {statusMsg.type === 'ok' ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : (
              <AlertCircle className="h-4 w-4" />
            )}
            {statusMsg.text}
          </span>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((item) => {
          const biz = businesses.find((b) => b.id === item.businessId);
          return (
            <div key={item.id} className="overflow-hidden rounded-xl border border-white/10 bg-slate-900/70">
              <div className="h-36 bg-slate-800">
                <img src={item.url} alt={item.name} className="h-full w-full object-cover object-top" />
              </div>
              <div className="p-3 space-y-2">
                <p className="truncate text-xs font-semibold text-white">{item.name}</p>
                <p className="text-[10px] text-slate-400">
                  {biz?.name || 'Unassigned'} • {item.section}
                </p>
                <div className="flex items-center justify-between pt-1">
                  <button
                    onClick={() => assignAsHero(item)}
                    className="rounded-md bg-white/10 px-2 py-1 text-[10px] font-semibold text-indigo-300 hover:bg-indigo-600 hover:text-white"
                  >
                    Set as Hero
                  </button>
                  <button
                    onClick={() => handleDelete(item)}
                    className="text-rose-400 hover:text-rose-300"
                    title="Delete asset"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
