import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { v2 as cloudinary } from 'cloudinary';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientPublic = path.resolve(__dirname, '../client/public');
const outFile = path.resolve(__dirname, '../client/src/data/cloudinaryAllUrls.json');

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

async function uploadBatch(files, concurrency = 6) {
  const mapping = {};
  let index = 0;
  let ok = 0;
  let fail = 0;

  async function worker() {
    while (index < files.length) {
      const file = files[index++];
      const rel = path.relative(clientPublic, file).replace(/\\/g, '/'); // assets/apex-athletic/std1.jpg
      const folder = `showcasehub/${path.dirname(rel)}`;
      const publicId = path.basename(rel, path.extname(rel));
      try {
        const res = await cloudinary.uploader.upload(file, {
          folder,
          public_id: publicId,
          overwrite: true,
          resource_type: 'image',
          transformation: [{ quality: 'auto:good', fetch_format: 'auto' }],
        });
        mapping[`/${rel}`] = res.secure_url;
        ok++;
        if (ok % 10 === 0 || ok === files.length) {
          console.log(`Progress: ${ok}/${files.length} uploaded...`);
        }
      } catch (err) {
        fail++;
        console.error(`✗ Failed /${rel}:`, err.message);
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  return { mapping, ok, fail };
}

async function main() {
  const assetFiles = walkFiles(path.join(clientPublic, 'assets'));
  const refFiles = walkFiles(path.join(clientPublic, 'references'));
  const allFiles = [...assetFiles, ...refFiles];

  console.log(`Uploading ALL ${allFiles.length} images (${assetFiles.length} assets + ${refFiles.length} references) to Cloudinary...`);
  const { mapping, ok, fail } = await uploadBatch(allFiles, 6);

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, JSON.stringify(mapping, null, 2));
  console.log(`\nDONE! Uploaded ${ok} images (${fail} failed). Saved map to ${outFile}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
