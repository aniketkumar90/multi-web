import React from 'react';
import ApexAthleticSite from './apex-athletic/ApexAthleticSite';
import HostelEaseSite from './hostelease/HostelEaseSite';
import AutoFixSite from './autofix-express/AutoFixSite';
import PharmaQuickSite from './pharmaquick/PharmaQuickSite';
import GlowAndGraceSite from './glow-and-grace/GlowAndGraceSite';
import RationMartSite from './rationmart/RationMartSite';
import BrewAndBloomSite from './brew-and-bloom/BrewAndBloomSite';
import KanakJewelsSite from './kanak-jewels/KanakJewelsSite';
import SpiceTableSite from './the-spice-table/SpiceTableSite';

const SITE_MAP = {
  'apex-athletic': ApexAthleticSite,
  hostelease: HostelEaseSite,
  'autofix-express': AutoFixSite,
  pharmaquick: PharmaQuickSite,
  'glow-and-grace': GlowAndGraceSite,
  rationmart: RationMartSite,
  'brew-and-bloom': BrewAndBloomSite,
  'kanak-jewels': KanakJewelsSite,
  'the-spice-table': SpiceTableSite,
};

export function renderBusinessWebsite(business, pageSlug, fullView) {
  const Component = SITE_MAP[business.componentKey] || SITE_MAP['apex-athletic'];
  return <Component business={business} pageSlug={pageSlug} fullView={fullView} />;
}
