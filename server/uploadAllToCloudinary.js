import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { v2 as cloudinary } from 'cloudinary';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientPublic = path.resolve(__dirname, '../client/public');
const assetsDir = path.join(clientPublic, 'assets');
const outFile = path.resolve(__dirname, '../client/src/data/cloudinaryUrls.json');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

function walkFiles(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walkFiles(full));
    else if (/\.(jpg|jpeg|png|webp)$/i.test(entry.name)) results.push(full);
  }
  return results;
}

async function main() {
  const heroFiles = walkFiles(assetsDir).filter((f) => {
    const base = path.basename(f, path.extname(f)).toLowerCase();
    return base === 'hero' || base === 'thumb';
  });

  console.log(`Uploading ${heroFiles.length} key images to Cloudinary...`);
  const mapping = {};

  for (const file of heroFiles) {
    const rel = path.relative(clientPublic, file).replace(/\\/g, '/'); // e.g. assets/apex-athletic/hero.png
    const folder = `showcasehub/${path.dirname(rel)}`;
    const publicId = path.basename(rel, path.extname(rel));
    try {
      const res = await cloudinary.uploader.upload(file, {
        folder,
        public_id: publicId,
        overwrite: true,
        resource_type: 'image',
        transformation: [{ quality: 'auto', fetch_format: 'auto' }],
      });
      mapping[`/${rel}`] = res.secure_url;
      console.log(`✓ Uploaded /${rel} -> ${res.secure_url}`);
    } catch (err) {
      console.error(`✗ Failed /${rel}:`, err.message);
    }
  }

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, JSON.stringify(mapping, null, 2));
  console.log(`\nSaved ${Object.keys(mapping).length} Cloudinary URLs to ${outFile}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
