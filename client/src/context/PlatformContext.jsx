import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialBusinesses, initialMediaLibrary } from '../data/initialBusinesses';

const PlatformContext = createContext(null);

const STORAGE_KEY_BIZ = 'showcasehub_businesses_v13';
const STORAGE_KEY_MEDIA = 'showcasehub_media_v5';
const STORAGE_KEY_AUTH = 'showcasehub_admin_auth_v1';
const STORAGE_KEY_HERO = 'anyweb_hero_config_v1';
const STORAGE_KEY_LEAD_FORM = 'anyweb_lead_form_config_v1';
const STORAGE_KEY_LEADS = 'anyweb_leads_v1';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const defaultLeadFormConfig = {
  enabled: true,
  title: 'Book a Live Demo',
  subtitle: 'Tell us about your business and we will walk you through a tailored website demo.',
  submitBtnText: 'Request Demo Callback',
  submitBtnColor: '#F97316',
  successTitle: 'Thank You! Request Received',
  successMessage: 'Our team will contact you shortly with your custom website demo.',
  showPhone: true,
  showBusinessType: true,
  showMessage: true,
  floatingBtnText: 'Book Demo',
  triggers: {
    heroSecondary: true,
    heroPrimary: false,
    navDemo: true,
    navExplore: false,
    footerCta: true,
    floatingBtn: true,
  },
};

export const defaultHeroConfig = {
  gradStart: '#059669',
  gradMid: '#0D9488',
  gradEnd: '#0284C7',
  heading: 'Our Digital Business Websites Showcase',
  headingSize: 56,
  headingColor: '#FFFFFF',
  description:
    'From luxury athletic clubs and specialty cafes to SaaS dashboards, pharmacies, and salons — explore complete standalone websites built with React, Tailwind & Cloudinary.',
  descSize: 16,
  descColor: '#ECFDF5',
  showText: true,
  showCarousel: true,
  showActions: true,
  slideSpeed: 2600,
  carouselAutoPlay: true,
  carouselMode: 'auto',
  carouselCard1: 'the-spice-table',
  carouselCard2: 'apex-athletic',
  carouselCard3: 'hostelease',
  carouselOverrides: {
    card1: { image: '', heading: '', category: '', buttonText: '', buttonLink: '' },
    card2: { image: '', heading: '', category: '', buttonText: '', buttonLink: '' },
    card3: { image: '', heading: '', category: '', buttonText: '', buttonLink: '' },
  },
  carouselCatColor: '#5EEAD4',
  carouselTitleColor: '#FFFFFF',
  carouselHeight: 360,
  carouselWidth: 300,
  carouselSideOpacity: 80,
  primaryBtnText: 'Explore All Sites',
  primaryBtnColor: '#F97316',
  secondaryBtnText: 'Book a Demo',
  ratingText: '4.9/5',
  ratingSubtext: 'Live Websites • Full View • Admin CMS',
  featuresSection: {
    eyebrow: 'Built for Client Presentations',
    heading: 'Everything You Need to Demo Multiple Brands',
    items: [
      {
        title: 'Independent Identities',
        desc: 'Every business keeps its own navbar, hero, typography, palette, and footer.',
        image: '',
      },
      {
        title: 'Distraction-Free Full View',
        desc: 'Hide the showcase toolbar so clients browse as if on a live domain.',
        image: '',
      },
      {
        title: 'Live Device Switcher',
        desc: 'Preview real Desktop, Tablet (768px), and Mobile (390px) viewports.',
        image: '',
      },
      {
        title: 'All-Sections Admin CMS',
        desc: 'Select any project, edit sections, and upload images straight to Cloudinary.',
        image: '',
      },
    ],
  },
};

function sanitizeUrl(url) {
  if (typeof url !== 'string') return url;
  const idx = url.lastIndexOf('https://res.cloudinary.com/');
  return idx > 0 ? url.slice(idx) : url;
}

function sanitizeBusinessList(list) {
  const existingIds = new Set(list.map((b) => b.id));
  const missing = initialBusinesses.filter((ib) => !existingIds.has(ib.id));
  const merged = [...list, ...missing];
  return merged.map((b) => {
    const def = initialBusinesses.find((ib) => ib.id === b.id);
    const cleanedHero = sanitizeUrl(b.content?.heroImage);
    const useHero =
      cleanedHero && !cleanedHero.includes('-pack/01-hero')
        ? cleanedHero
        : def?.content?.heroImage || cleanedHero;
    return {
      ...b,
      thumbnail: sanitizeUrl(b.thumbnail),
      referenceImage: sanitizeUrl(b.referenceImage),
      content: b.content
        ? {
            ...b.content,
            heroImage: useHero,
            favicon: sanitizeUrl(b.content.favicon),
          }
        : b.content,
    };
  });
}

export function PlatformProvider({ children }) {
  const [businesses, setBusinesses] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_BIZ);
      return sanitizeBusinessList(saved ? JSON.parse(saved) : initialBusinesses);
    } catch {
      return initialBusinesses;
    }
  });

  const [mediaLibrary, setMediaLibrary] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_MEDIA);
      return saved ? JSON.parse(saved) : initialMediaLibrary;
    } catch {
      return initialMediaLibrary;
    }
  });

  const [adminUser, setAdminUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_AUTH);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [heroConfig, setHeroConfig] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_HERO);
      return saved ? { ...defaultHeroConfig, ...JSON.parse(saved) } : defaultHeroConfig;
    } catch {
      return defaultHeroConfig;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_HERO, JSON.stringify(heroConfig));
    } catch {
      // Ignore
    }
  }, [heroConfig]);

  const updateHeroConfig = (patch) => {
    setHeroConfig((prev) => ({ ...prev, ...patch }));
  };

  const resetHeroConfig = () => {
    setHeroConfig(defaultHeroConfig);
    localStorage.removeItem(STORAGE_KEY_HERO);
  };

  // --- Lead Form Config & Leads Management (MongoDB + localStorage fallback) ---
  const [leadFormConfig, setLeadFormConfig] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_LEAD_FORM);
      if (!saved) return defaultLeadFormConfig;
      const parsed = JSON.parse(saved);
      return {
        ...defaultLeadFormConfig,
        ...parsed,
        triggers: { ...defaultLeadFormConfig.triggers, ...(parsed.triggers || {}) },
      };
    } catch {
      return defaultLeadFormConfig;
    }
  });

  const [leads, setLeads] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_LEADS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [demoModal, setDemoModal] = useState({ open: false, source: 'Book a Demo' });

  const openDemoModal = (source = 'Book a Demo') => {
    if (!leadFormConfig.enabled) return false;
    setDemoModal({ open: true, source });
    return true;
  };

  const closeDemoModal = () => setDemoModal((prev) => ({ ...prev, open: false }));

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_LEAD_FORM, JSON.stringify(leadFormConfig));
    } catch {
      // Ignore
    }
  }, [leadFormConfig]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_LEADS, JSON.stringify(leads));
    } catch {
      // Ignore
    }
  }, [leads]);

  const refreshLeads = async () => {
    try {
      const res = await fetch(`${API_URL}/leads`);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) setLeads(data);
      }
    } catch {
      // Keep localStorage cache when backend offline
    }
  };

  // Load saved form config from backend on mount
  useEffect(() => {
    let active = true;
    fetch(`${API_URL}/settings/lead-form`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data && typeof data === 'object') {
          setLeadFormConfig((prev) => ({
            ...defaultLeadFormConfig,
            ...prev,
            ...data,
            triggers: { ...defaultLeadFormConfig.triggers, ...(data.triggers || {}) },
          }));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Load leads when admin logs in
  useEffect(() => {
    if (adminUser) refreshLeads();
  }, [adminUser]);

  const updateLeadFormConfig = (patch) => {
    setLeadFormConfig((prev) => {
      const next = {
        ...prev,
        ...patch,
        triggers: patch.triggers ? { ...prev.triggers, ...patch.triggers } : prev.triggers,
      };
      fetch(`${API_URL}/settings/lead-form`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(next),
      }).catch(() => {});
      return next;
    });
  };

  const resetLeadFormConfig = () => {
    setLeadFormConfig(defaultLeadFormConfig);
    localStorage.removeItem(STORAGE_KEY_LEAD_FORM);
    fetch(`${API_URL}/settings/lead-form`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(defaultLeadFormConfig),
    }).catch(() => {});
  };

  const submitLead = async (payload) => {
    const entry = {
      ...payload,
      sourceButton: payload.sourceButton || demoModal.source || 'Book a Demo',
      status: 'new',
    };
    try {
      const res = await fetch(`${API_URL}/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry),
      });
      if (res.ok) {
        const saved = await res.json();
        setLeads((prev) => [saved, ...prev]);
        return { ok: true, synced: true, lead: saved };
      }
    } catch {
      // Fallback to localStorage below
    }
    const localLead = {
      ...entry,
      _id: `local-${Date.now()}`,
      createdAt: new Date().toISOString(),
      localOnly: true,
    };
    setLeads((prev) => [localLead, ...prev]);
    return { ok: true, synced: false, lead: localLead };
  };

  const updateLead = async (id, patch) => {
    setLeads((prev) => prev.map((l) => ((l._id || l.id) === id ? { ...l, ...patch } : l)));
    if (!String(id).startsWith('local-')) {
      try {
        await fetch(`${API_URL}/leads/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(patch),
        });
      } catch {
        // Keep optimistic state
      }
    }
  };

  const deleteLead = async (id) => {
    setLeads((prev) => prev.filter((l) => (l._id || l.id) !== id));
    if (!String(id).startsWith('local-')) {
      try {
        await fetch(`${API_URL}/leads/${id}`, { method: 'DELETE' });
      } catch {
        // Keep optimistic state
      }
    }
  };

  useEffect(() => {
    try {
      setBusinesses((prev) => sanitizeBusinessList(prev));
    } catch {
      // Ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_BIZ, JSON.stringify(businesses));
    } catch {
      // Ignore quota errors in private browsing
    }
  }, [businesses]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_MEDIA, JSON.stringify(mediaLibrary));
    } catch {
      // Ignore quota errors
    }
  }, [mediaLibrary]);

  useEffect(() => {
    try {
      if (adminUser) {
        localStorage.setItem(STORAGE_KEY_AUTH, JSON.stringify(adminUser));
      } else {
        localStorage.removeItem(STORAGE_KEY_AUTH);
      }
    } catch {
      // Ignore
    }
  }, [adminUser]);

  const login = (email, password) => {
    if (
      email.trim().toLowerCase() === 'aniket@anyweb.com' &&
      password === 'aniket@ak9097'
    ) {
      const user = { name: 'Aniket', email: email.trim(), role: 'Super Admin' };
      setAdminUser(user);
      return { ok: true, user };
    }
    return { ok: false, error: 'Invalid email or password.' };
  };

  const logout = () => setAdminUser(null);

  const getBusinessBySlug = (slug) =>
    businesses.find((b) => b.slug.toLowerCase() === String(slug).toLowerCase());

  const addBusiness = (bizData) => {
    const newBiz = {
      id: `biz-${Date.now()}`,
      slug: bizData.slug || `business-${Date.now()}`,
      componentKey: bizData.componentKey || 'apex-athletic',
      name: bizData.name || 'New Business',
      category: bizData.category || 'General',
      shortDescription: bizData.shortDescription || 'Custom business website showcase.',
      logoText: bizData.logoText || bizData.name || 'Brand',
      logoSubtext: bizData.logoSubtext || 'Website',
      thumbnail: bizData.thumbnail || '/assets/apex-athletic/thumb.jpg',
      referenceImage: bizData.referenceImage || '',
      featured: Boolean(bizData.featured),
      active: bizData.active !== undefined ? bizData.active : true,
      displayOrder: businesses.length + 1,
      colors: bizData.colors || {
        primary: '#6366F1',
        secondary: '#0F172A',
        accent: '#818CF8',
        background: '#F8FAFC',
        text: '#0F172A',
      },
      content: {
        websiteTitle: `${bizData.name || 'New Business'} — Official Website`,
        favicon: bizData.thumbnail || '',
        heroHeading: bizData.heroHeading || `Welcome to ${bizData.name || 'Our Business'}`,
        heroDescription: bizData.shortDescription || 'Discover our services and offerings.',
        heroCtaText: 'Get Started',
        heroCtaLink: '#contact',
        heroSecondaryCta: 'Learn More',
        heroImage: bizData.thumbnail || '/assets/apex-athletic/hero.jpg',
        bannerStat: 'Trusted by Happy Clients',
        navbarCta: 'Contact Us',
        contactEmail: 'hello@example.com',
        contactPhone: '+1 (555) 000-0000',
        address: '123 Business Street, City',
        hours: 'Mon–Fri: 9:00 AM – 6:00 PM',
        footerText: `© 2026 ${bizData.name || 'New Business'}. All rights reserved.`,
        socials: { instagram: '', twitter: '', facebook: '' },
      },
      pages: [
        { id: `p-${Date.now()}-1`, title: 'Home', slug: '', enabled: true, order: 1 },
        { id: `p-${Date.now()}-2`, title: 'About', slug: 'about', enabled: true, order: 2 },
        { id: `p-${Date.now()}-3`, title: 'Contact', slug: 'contact', enabled: true, order: 3 },
      ],
      sections: [
        { id: 's-hero', label: 'Hero Section', visible: true, order: 1 },
      ],
    };
    setBusinesses((prev) => [...prev, newBiz]);
    return newBiz;
  };

  const updateBusiness = (id, patch) => {
    setBusinesses((prev) =>
      prev.map((b) => (b.id === id ? { ...b, ...patch } : b))
    );
  };

  const updateBusinessContent = (id, contentPatch) => {
    setBusinesses((prev) =>
      prev.map((b) =>
        b.id === id ? { ...b, content: { ...b.content, ...contentPatch } } : b
      )
    );
  };

  const deleteBusiness = (id) => {
    setBusinesses((prev) => prev.filter((b) => b.id !== id));
  };

  const addMedia = (item) => {
    const newItem = {
      id: `m-${Date.now()}`,
      businessId: item.businessId,
      name: item.name || 'Uploaded Asset',
      url: item.url,
      publicId: item.publicId || null,
      section: item.section || 'General',
    };
    setMediaLibrary((prev) => [newItem, ...prev]);
    return newItem;
  };

  const deleteMedia = (id) => {
    setMediaLibrary((prev) => prev.filter((m) => m.id !== id));
  };

  const resetDemoData = () => {
    setBusinesses(initialBusinesses);
    setMediaLibrary(initialMediaLibrary);
    localStorage.removeItem(STORAGE_KEY_BIZ);
    localStorage.removeItem(STORAGE_KEY_MEDIA);
  };

  return (
    <PlatformContext.Provider
      value={{
        businesses,
        mediaLibrary,
        adminUser,
        heroConfig,
        updateHeroConfig,
        resetHeroConfig,
        leadFormConfig,
        updateLeadFormConfig,
        resetLeadFormConfig,
        leads,
        refreshLeads,
        submitLead,
        updateLead,
        deleteLead,
        demoModal,
        openDemoModal,
        closeDemoModal,
        login,
        logout,
        getBusinessBySlug,
        addBusiness,
        updateBusiness,
        updateBusinessContent,
        deleteBusiness,
        addMedia,
        deleteMedia,
        resetDemoData,
      }}
    >
      {children}
    </PlatformContext.Provider>
  );
}

export const usePlatform = () => {
  const ctx = useContext(PlatformContext);
  if (!ctx) throw new Error('usePlatform must be used within PlatformProvider');
  return ctx;
};
