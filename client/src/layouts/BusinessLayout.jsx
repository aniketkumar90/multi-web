import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { usePlatform } from '../context/PlatformContext';
import PreviewToolbar from '../components/common/PreviewToolbar';
import NotFound from '../components/common/NotFound';
import BusinessSubpageView from '../components/common/BusinessSubpageView';
import { renderBusinessWebsite } from '../businesses/registry';

export default function BusinessLayout() {
  const { slug, pageSlug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const { getBusinessBySlug } = usePlatform();

  const [device, setDevice] = useState('desktop');
  const [showReference, setShowReference] = useState(false);

  const fullView = searchParams.get('fullview') === 'true';
  const isEmbed = searchParams.get('embed') === 'true';
  const business = getBusinessBySlug(slug);

  useEffect(() => {
    if (business) {
      document.title = business.content?.websiteTitle || business.name;
    }
    return () => {
      document.title = 'ShowcaseHub — Multi-Business Website Showcase Platform';
    };
  }, [business]);

  const toggleFullView = () => {
    const next = new URLSearchParams(searchParams);
    if (fullView) {
      next.delete('fullview');
    } else {
      next.set('fullview', 'true');
      setDevice('desktop');
      setShowReference(false);
    }
    setSearchParams(next, { replace: true });
  };

  if (!business || !business.active) {
    return (
      <NotFound
        title="Business Website Not Found"
        message={`No active website exists for "/business/${slug}". It may have been deactivated or renamed in the Admin Dashboard.`}
      />
    );
  }

  // Inside the responsive preview iframe, render ONLY the pure standalone website
  // so Tailwind CSS media queries (sm/md/lg) match the real device width (390px / 768px).
  if (isEmbed) {
    return (
      <div className="min-h-screen w-full overflow-x-clip" style={{ '--biz-nav-top': '0px' }}>
        {pageSlug ? (
          <BusinessSubpageView business={business} pageSlug={pageSlug} navTop="0px" />
        ) : (
          renderBusinessWebsite(business, '', true)
        )}
      </div>
    );
  }

  const embedUrl = `/business/${slug}${pageSlug ? `/${pageSlug}` : ''}?embed=true`;
  const useIframePreview = !fullView && !showReference && (device === 'tablet' || device === 'mobile');

  return (
    <div className={`min-h-screen ${fullView ? 'bg-white' : 'bg-slate-900'}`}>
      <PreviewToolbar
        business={business}
        device={device}
        setDevice={setDevice}
        fullView={fullView}
        onToggleFullView={toggleFullView}
        showReference={showReference}
        setShowReference={setShowReference}
      />

      {showReference && business.referenceImage ? (
        <div className="bg-slate-950 p-4 sm:p-8 flex flex-col items-center">
          <p className="mb-4 text-xs uppercase tracking-widest text-amber-300">
            Original Uploaded Gemini Reference — {business.name}
          </p>
          <img
            src={business.referenceImage}
            alt={`${business.name} original reference`}
            className="max-w-3xl w-full rounded-xl shadow-2xl border border-white/10"
          />
        </div>
      ) : useIframePreview ? (
        <div className="flex min-h-[calc(100vh-3rem)] flex-col items-center px-3 py-6">
          <div className="mb-3 flex items-center gap-2 text-[11px] font-medium text-slate-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Live {device === 'mobile' ? 'Mobile (390 × 844)' : 'Tablet (768 × 1024)'} Viewport
          </div>
          <div
            className={`overflow-hidden bg-white shadow-2xl transition-all duration-300 ${
              device === 'mobile'
                ? 'w-[390px] max-w-full rounded-[2.25rem] border-[8px] border-slate-800 ring-1 ring-white/15'
                : 'w-[768px] max-w-full rounded-2xl border-[6px] border-slate-800 ring-1 ring-white/15'
            }`}
          >
            <iframe
              key={`${slug}-${pageSlug || 'home'}-${device}`}
              src={embedUrl}
              title={`${business.name} ${device} preview`}
              className="block w-full border-0 bg-white"
              style={{ height: device === 'mobile' ? '760px' : '820px' }}
            />
          </div>
        </div>
      ) : (
        <div
          className="w-full overflow-x-clip"
          style={{ '--biz-nav-top': fullView ? '0px' : '3rem' }}
        >
          {pageSlug ? (
            <BusinessSubpageView
              business={business}
              pageSlug={pageSlug}
              navTop={fullView ? '0px' : '3rem'}
            />
          ) : (
            renderBusinessWebsite(business, '', fullView)
          )}
        </div>
      )}
    </div>
  );
}
