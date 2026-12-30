import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';
import Business from './models/Business.js';
import Lead from './models/Lead.js';
import Setting from './models/Setting.js';
import cloudinary, { isCloudinaryConfigured } from './config/cloudinary.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB max
});

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/showcasehub';

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'ShowcaseHub API',
    cloudinary: isCloudinaryConfigured(),
  });
});

// Cloudinary image upload
app.post('/api/upload', upload.single('image'), async (req, res) => {
  try {
    if (!isCloudinaryConfigured()) {
      return res.status(400).json({
        error: 'Cloudinary is not configured yet. Add credentials in server/.env',
      });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'No image file provided' });
    }

    const folder = req.body.businessId
      ? `showcasehub/${req.body.businessId}`
      : 'showcasehub/general';

    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder, resource_type: 'image' },
        (error, uploaded) => {
          if (error) reject(error);
          else resolve(uploaded);
        }
      );
      stream.end(req.file.buffer);
    });

    res.status(201).json({
      url: result.secure_url,
      public_id: result.public_id,
      width: result.width,
      height: result.height,
    });
  } catch (err) {
    console.error('Cloudinary upload error:', err.message);
    res.status(500).json({ error: err.message || 'Upload failed' });
  }
});

// Cloudinary image delete
app.delete('/api/upload', async (req, res) => {
  try {
    const { public_id } = req.body || {};
    if (!public_id) {
      return res.status(400).json({ error: 'public_id is required' });
    }
    const result = await cloudinary.uploader.destroy(public_id);
    res.json({ deleted: true, result });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Delete failed' });
  }
});

// Businesses CRUD
app.get('/api/businesses', async (_req, res) => {
  const list = await Business.find().sort({ displayOrder: 1 });
  res.json(list);
});

app.get('/api/businesses/:slug', async (req, res) => {
  const biz = await Business.findOne({ slug: req.params.slug });
  if (!biz) return res.status(404).json({ error: 'Business not found' });
  res.json(biz);
});

app.post('/api/businesses', async (req, res) => {
  const created = await Business.create(req.body);
  res.status(201).json(created);
});

app.put('/api/businesses/:id', async (req, res) => {
  const updated = await Business.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!updated) return res.status(404).json({ error: 'Business not found' });
  res.json(updated);
});

app.delete('/api/businesses/:id', async (req, res) => {
  await Business.findByIdAndDelete(req.params.id);
  res.json({ deleted: true });
});

// Leads CRUD
app.get('/api/leads', async (_req, res) => {
  try {
    const list = await Lead.find().sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/leads', async (req, res) => {
  try {
    const { name, email, phone, businessType, message, sourceButton } = req.body || {};
    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }
    const created = await Lead.create({
      name,
      email,
      phone: phone || '',
      businessType: businessType || '',
      message: message || '',
      sourceButton: sourceButton || 'Book a Demo',
    });
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/leads/:id', async (req, res) => {
  try {
    const updated = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: 'Lead not found' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/leads/:id', async (req, res) => {
  try {
    await Lead.findByIdAndDelete(req.params.id);
    res.json({ deleted: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Generic Settings (e.g. lead-form config)
app.get('/api/settings/:key', async (req, res) => {
  try {
    const doc = await Setting.findOne({ key: req.params.key });
    res.json(doc ? doc.value : null);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/settings/:key', async (req, res) => {
  try {
    const doc = await Setting.findOneAndUpdate(
      { key: req.params.key },
      { value: req.body },
      { upsert: true, new: true }
    );
    res.json(doc.value);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`ShowcaseHub API running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
  });
