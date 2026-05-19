import sharp from 'sharp';
import { readFileSync, mkdirSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const outDir = join(root, 'images');
const src = join(outDir, 'logo-source.png');
mkdirSync(outDir, { recursive: true });

const GOLD = { r: 201, g: 162, b: 39 }; // --color-accent #c9a227
const WHITE = { r: 255, g: 255, b: 255 };
const MUTED = { r: 255, g: 255, b: 255, a: 168 }; // tagline on dark UI

function saturation(r, g, b) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  return max - min;
}

function lightness(r, g, b) {
  return (r + g + b) / 3;
}

/** Gold crown + brackets */
function isGold(r, g, b) {
  const s = saturation(r, g, b);
  const l = lightness(r, g, b);
  return s > 35 && r > 140 && g > 90 && b < 130 && r >= g && l > 80 && l < 230;
}

/** Dark wordmark + icon structure */
function isDarkInk(r, g, b) {
  const l = lightness(r, g, b);
  const s = saturation(r, g, b);
  return l < 115 && s < 55;
}

/** "Market Emperors' Maker" tagline */
function isMutedText(r, g, b) {
  const l = lightness(r, g, b);
  const s = saturation(r, g, b);
  return l >= 115 && l < 215 && s < 45 && !isGold(r, g, b);
}

async function processLogo(input, { light = false } = {}) {
  const { data, info } = await input
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const pixels = data;
  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i];
    const g = pixels[i + 1];
    const b = pixels[i + 2];
    const l = lightness(r, g, b);
    const s = saturation(r, g, b);

    // Transparent: white / paper background
    if (l > 238 && s < 28) {
      pixels[i + 3] = 0;
      continue;
    }

    if (light) {
      if (isGold(r, g, b)) {
        pixels[i] = GOLD.r;
        pixels[i + 1] = GOLD.g;
        pixels[i + 2] = GOLD.b;
        pixels[i + 3] = 255;
      } else if (isDarkInk(r, g, b)) {
        pixels[i] = WHITE.r;
        pixels[i + 1] = WHITE.g;
        pixels[i + 2] = WHITE.b;
        pixels[i + 3] = 255;
      } else if (isMutedText(r, g, b)) {
        pixels[i] = MUTED.r;
        pixels[i + 1] = MUTED.g;
        pixels[i + 2] = MUTED.b;
        pixels[i + 3] = MUTED.a;
      } else if (l > 200 && s < 35) {
        pixels[i + 3] = 0;
      } else {
        // Residual mid-tones → soft white
        const t = Math.min(1, (140 - l) / 80);
        if (t > 0) {
          pixels[i] = Math.round(255 * (1 - t) + r * t);
          pixels[i + 1] = Math.round(255 * (1 - t) + g * t);
          pixels[i + 2] = Math.round(255 * (1 - t) + b * t);
        }
        pixels[i + 3] = 255;
      }
    } else {
      // Dark-background site uses light variant only; keep branch for favicon base
      if (isGold(r, g, b)) {
        pixels[i] = GOLD.r;
        pixels[i + 1] = GOLD.g;
        pixels[i + 2] = GOLD.b;
        pixels[i + 3] = 255;
      } else if (isDarkInk(r, g, b)) {
        pixels[i] = WHITE.r;
        pixels[i + 1] = WHITE.g;
        pixels[i + 2] = WHITE.b;
        pixels[i + 3] = 255;
      } else if (isMutedText(r, g, b)) {
        pixels[i] = MUTED.r;
        pixels[i + 1] = MUTED.g;
        pixels[i + 2] = MUTED.b;
        pixels[i + 3] = MUTED.a;
      } else if (l > 200 && s < 35) {
        pixels[i + 3] = 0;
      }
    }
  }

  return sharp(pixels, {
    raw: { width: info.width, height: info.height, channels: 4 },
  });
}

const headerH = 88;
const srcBuf = readFileSync(src);
const lightLogo = await processLogo(sharp(srcBuf), { light: true });

await lightLogo
  .clone()
  .resize({ height: headerH, fit: 'inside', withoutEnlargement: false })
  .png({ compressionLevel: 9 })
  .toFile(join(outDir, 'empirix-logo.png'));

await lightLogo
  .clone()
  .resize({ height: headerH, fit: 'inside', withoutEnlargement: false })
  .webp({ quality: 85, alphaQuality: 95, effort: 6 })
  .toFile(join(outDir, 'empirix-logo.webp'));

const meta = await sharp(srcBuf).metadata();
const iconCropH = Math.round(meta.height * 0.58);
const iconMark = await processLogo(
  sharp(srcBuf).extract({ left: 0, top: 0, width: meta.width, height: iconCropH }),
  { light: true }
);

await iconMark
  .clone()
  .resize(64, 64, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile(join(outDir, 'favicon.png'));

await iconMark
  .clone()
  .resize(32, 32, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile(join(outDir, 'favicon-32.png'));

console.log('Light logo assets written to images/');
