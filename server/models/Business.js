import mongoose from 'mongoose';

const PageSchema = new mongoose.Schema({
  id: String,
  title: String,
  slug: String,
  enabled: { type: Boolean, default: true },
  order: { type: Number, default: 1 },
});

const SectionSchema = new mongoose.Schema({
  id: String,
  label: String,
  visible: { type: Boolean, default: true },
  order: { type: Number, default: 1 },
});

const BusinessSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    componentKey: { type: String, required: true },
    name: { type: String, required: true },
    category: { type: String, required: true },
    shortDescription: String,
    logoText: String,
    logoSubtext: String,
    thumbnail: String,
    referenceImage: String,
    featured: { type: Boolean, default: false },
    active: { type: Boolean, default: true },
    displayOrder: { type: Number, default: 1 },
    colors: {
      primary: String,
      secondary: String,
      accent: String,
      background: String,
      text: String,
    },
    content: {
      websiteTitle: String,
      favicon: String,
      heroHeading: String,
      heroDescription: String,
      heroCtaText: String,
      heroCtaLink: String,
      heroSecondaryCta: String,
      heroImage: String,
      bannerStat: String,
      navbarCta: String,
      contactEmail: String,
      contactPhone: String,
      address: String,
      hours: String,
      footerText: String,
      socials: {
        instagram: String,
        twitter: String,
        facebook: String,
        linkedin: String,
      },
    },
    pages: [PageSchema],
    sections: [SectionSchema],
  },
  { timestamps: true }
);

export default mongoose.model('Business', BusinessSchema);
