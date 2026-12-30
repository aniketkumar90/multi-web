import React from 'react';
import ApexAthleticSite from './apex-athletic/ApexAthleticSite';
import HostelEaseSite from './hostelease/HostelEaseSite';
import AutoFixSite from './autofix-express/AutoFixSite';
import PharmaQuickSite from './pharmaquick/PharmaQuickSite';
import GlowAndGraceSite from './glow-and-grace/GlowAndGraceSite';
import RationMartSite from './rationmart/RationMartSite';
import BrewAndBloomSite from './brew-and-bloom/BrewAndBloomSite';

const SITE_MAP = {
  'apex-athletic': ApexAthleticSite,
  hostelease: HostelEaseSite,
  'autofix-express': AutoFixSite,
  pharmaquick: PharmaQuickSite,
  'glow-and-grace': GlowAndGraceSite,
  rationmart: RationMartSite,
  'brew-and-bloom': BrewAndBloomSite,
};

export function renderBusinessWebsite(business, pageSlug, fullView) {
  const Component = SITE_MAP[business.componentKey] || SITE_MAP['apex-athletic'];
  return <Component business={business} pageSlug={pageSlug} fullView={fullView} />;
}
