// Generates responsive widths for every photo in public/images and writes
// src/data/image-manifest.json (read by src/image-loader.ts).
// Run after adding or replacing a photo:  npm run images
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const dir = path.resolve("public/images");
const manifestPath = path.resolve("src/data/image-manifest.json");
const PHOTO_WIDTHS = [384, 640, 828, 1080, 1440, 1920];
const LOGO_WIDTHS = [64, 128, 256];

const manifest = {};
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".webp") && !/\.w\d+\.webp$/.test(f)).sort();

for (const file of files) {
  const src = path.join(dir, file);
  const { width: original } = await sharp(src).metadata();
  const targets = (file.startsWith("logo") ? LOGO_WIDTHS : PHOTO_WIDTHS).filter((w) => w < original);
  for (const w of targets) {
    await sharp(src)
      .resize({ width: w })
      .webp({ quality: file.startsWith("logo") ? 88 : 72, effort: 6 })
      .toFile(path.join(dir, file.replace(/\.webp$/, `.w${w}.webp`)));
  }
  manifest[`/images/${file}`] = [...targets, original];
  console.log(file, manifest[`/images/${file}`].join(", "));
}

fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 1) + "\n");
console.log(`\nWrote ${path.relative(process.cwd(), manifestPath)} (${files.length} images)`);
