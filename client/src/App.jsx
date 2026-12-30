import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PlatformProvider } from './context/PlatformContext';

import ShowcaseLayout from './layouts/ShowcaseLayout';
import BusinessLayout from './layouts/BusinessLayout';
import AdminLayout from './layouts/AdminLayout';

import Home from './pages/Home';
import Projects from './pages/Projects';
import About from './pages/About';
import Contact from './pages/Contact';
import AdminLogin from './pages/AdminLogin';

import AdminDashboard from './pages/admin/AdminDashboard';
import BusinessManager from './pages/admin/BusinessManager';
import ContentEditor from './pages/admin/ContentEditor';
import PageManager from './pages/admin/PageManager';
import MediaLibrary from './pages/admin/MediaLibrary';
import BannerEditor from './pages/admin/BannerEditor';
import LeadsManager from './pages/admin/LeadsManager';

import NotFound from './components/common/NotFound';

export default function App() {
  return (
    <PlatformProvider>
      <BrowserRouter>
        <Routes>
          {/* Main Showcase Platform */}
          <Route element={<ShowcaseLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin/login" element={<AdminLogin />} />
          </Route>

          {/* Standalone Individual Business Websites (no showcase chrome unless toolbar shown) */}
          <Route path="/business/:slug" element={<BusinessLayout />} />
          <Route path="/business/:slug/:pageSlug" element={<BusinessLayout />} />

          {/* Protected Admin Dashboard */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="banner" element={<BannerEditor />} />
            <Route path="leads" element={<LeadsManager />} />
            <Route path="businesses" element={<BusinessManager />} />
            <Route path="content" element={<ContentEditor />} />
            <Route path="pages" element={<PageManager />} />
            <Route path="media" element={<MediaLibrary />} />
          </Route>

          {/* 404 Fallback */}
          <Route
            path="*"
            element={
              <NotFound
                title="Page Not Found"
                message="The URL you requested does not match any showcase page or business website."
              />
            }
          />
        </Routes>
      </BrowserRouter>
    </PlatformProvider>
  );
}
