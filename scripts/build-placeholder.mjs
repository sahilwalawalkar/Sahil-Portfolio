// Placeholder portrait (monogram) until a real photo is supplied. Same dimensions as the template portraits.
import sharp from 'sharp';
const W = 1100, H = 1034;
const svg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
<defs>
 <linearGradient id="t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f1ec"/><stop offset="1" stop-color="#f4f1ec" stop-opacity="0.55"/></linearGradient>
 <linearGradient id="r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff3d5a"/><stop offset="1" stop-color="#7a0f24"/></linearGradient>
</defs>
<circle cx="550" cy="560" r="400" fill="none" stroke="url(#r)" stroke-width="10" stroke-opacity="0.9"/>
<circle cx="550" cy="560" r="440" fill="none" stroke="#ff3d5a" stroke-width="2" stroke-opacity="0.35" stroke-dasharray="6 14"/>
<text x="550" y="700" text-anchor="middle" font-family="Roboto" font-stretch="condensed" font-weight="800" font-size="420" letter-spacing="-10" fill="url(#t)">SW</text>
</svg>`;
const base = await sharp(Buffer.from(svg)).png().toBuffer();
for (const w of [1100, 720, 420]) await sharp(base).resize({ width: w }).webp({ quality: 90, alphaQuality: 95 }).toFile(`public/assets/portrait-${w}.webp`);
await sharp(base).toFile('/home/claude/placeholder-preview.png');
// og image
const portrait = await sharp(base).resize({ height: 560 }).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#07070a' } })
  .composite([
    { input: portrait, left: 600, top: 40 },
    { input: Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
        <text x="72" y="300" font-family="Roboto" font-stretch="condensed" font-weight="800" font-size="128" fill="#f4f1ec" letter-spacing="4">SAHIL</text>
        <text x="78" y="352" font-family="Roboto" font-weight="700" font-size="26" fill="#ff3d5a" letter-spacing="16">THE SERIES</text>
        <text x="78" y="420" font-family="Roboto" font-weight="600" font-size="17" fill="#a7a6ad" letter-spacing="4">SUPPLY CHAIN DATA ANALYST • BI • GENERATIVE AI</text>
      </svg>`) },
  ]).jpeg({ quality: 85 }).toFile('public/assets/og-image.jpg');
console.log('ok');
