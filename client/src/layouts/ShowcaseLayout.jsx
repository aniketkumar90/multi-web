import React from 'react';
import { Outlet } from 'react-router-dom';
import ShowcaseNavbar from '../components/showcase/ShowcaseNavbar';
import ShowcaseFooter from '../components/showcase/ShowcaseFooter';

export default function ShowcaseLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-100 text-slate-900">
      <ShowcaseNavbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <ShowcaseFooter />
    </div>
  );
}
