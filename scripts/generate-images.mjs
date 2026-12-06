/**
 * One-off asset generator. Run with:  node scripts/generate-images.mjs <path-to-profile.webp>
 * Writes public/profile.webp, public/og.png (link preview) and src/app/apple-icon.png.
 * The outputs are committed, so this does not run during the Netlify build.
 */
import { copyFile, readFile } from "node:fs/promises";
import sharp from "sharp";

const [, , photoPath = "reference/profile.webp"] = process.argv;
const ACCENT = "#5B8DEF";
const BG = "#121316";

await copyFile(photoPath, "public/profile.webp");

// ---- Open Graph image (1200 × 630) ----
const W = 1200;
const H = 630;
const photoW = 400;
const photoH = 600;

const fadeMask = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${photoW}" height="${photoH}">
    <defs><linearGradient id="f" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0.78" stop-color="#fff" stop-opacity="1"/>
      <stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient></defs>
    <rect width="100%" height="100%" fill="url(#f)"/>
  </svg>`,
);

const photo = await sharp(await readFile(photoPath))
  .resize(photoW, photoH, { fit: "cover", position: "top" })
  .composite([{ input: fadeMask, blend: "dest-in" }])
  .png()
  .toBuffer();

const font = "Inter, 'Segoe UI', Arial, Helvetica, sans-serif";
const background = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs>
      <radialGradient id="g" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="${ACCENT}" stop-opacity="0.55"/>
        <stop offset="1" stop-color="${BG}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="100%" height="100%" fill="${BG}"/>
    <circle cx="950" cy="330" r="330" fill="url(#g)"/>
    <text x="80" y="120" font-family="${font}" font-size="40" font-weight="800" font-style="italic" letter-spacing="-2" fill="${ACCENT}">CD</text>
    <text x="78" y="300" font-family="${font}" font-size="84" font-weight="700" letter-spacing="-3" fill="#F5F4F0">Chanuth Dias</text>
    <text x="82" y="356" font-family="${font}" font-size="24" font-weight="600" letter-spacing="5" fill="${ACCENT}">SOFTWARE ENGINEER</text>
    <text x="82" y="430" font-family="${font}" font-size="24" fill="#C9C8C3">Mobile apps · Cloud systems · AI for accessibility</text>
  </svg>`,
);

await sharp(background)
  .composite([{ input: photo, left: 760, top: H - photoH }])
  .png({ compressionLevel: 9 })
  .toFile("public/og.png");

// ---- Apple touch icon (180 × 180) from the monogram favicon ----
await sharp(await readFile("src/app/icon.svg"), { density: 300 })
  .resize(180, 180)
  .png()
  .toFile("src/app/apple-icon.png");

console.log("Generated public/profile.webp, public/og.png and src/app/apple-icon.png");
