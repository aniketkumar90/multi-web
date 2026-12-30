import React from 'react';
import { Outlet } from 'react-router-dom';
import { MessageSquarePlus } from 'lucide-react';
import ShowcaseNavbar from '../components/showcase/ShowcaseNavbar';
import ShowcaseFooter from '../components/showcase/ShowcaseFooter';
import DemoPopupModal from '../components/showcase/DemoPopupModal';
import { usePlatform } from '../context/PlatformContext';

export default function ShowcaseLayout() {
  const { leadFormConfig, openDemoModal } = usePlatform();

  return (
    <div className="flex min-h-screen flex-col bg-slate-100 text-slate-900">
      <ShowcaseNavbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <ShowcaseFooter />

      {leadFormConfig.enabled && leadFormConfig.triggers?.floatingBtn && (
        <button
          onClick={() => openDemoModal('Floating Demo Button')}
          style={{ backgroundColor: leadFormConfig.submitBtnColor || '#F97316' }}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-bold text-white shadow-2xl transition hover:-translate-y-0.5 hover:brightness-110"
        >
          <MessageSquarePlus className="h-4 w-4" />
          <span>{leadFormConfig.floatingBtnText || 'Book Demo'}</span>
        </button>
      )}

      <DemoPopupModal />
    </div>
  );
}
