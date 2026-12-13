import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath, pathToFileURL } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicOgDir = path.resolve(rootDir, 'public', 'og');
const distOgDir = path.resolve(rootDir, 'dist', 'og');
const distSsrEntry = path.resolve(rootDir, 'dist-ssr', 'entry-server.js');

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function wrapTitle(title: string, maxLineChars = 28): string[] {
  const words = title.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if ((current + ' ' + word).length <= maxLineChars) {
      current += ' ' + word;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 4);
}

function buildOgSvg(pageTitle: string, subtitle: string): string {
  const lines = wrapTitle(pageTitle, 30);
  const startY = lines.length <= 2 ? 275 : 235;
  const lineHeight = 66;

  const tspans = lines
    .map(
      (line, idx) =>
        `<tspan x="88" y="${startY + idx * lineHeight}">${escapeXml(line)}</tspan>`
    )
    .join('');

  return `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0B1B3A"/>
      <stop offset="100%" stop-color="#11254A"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bgGrad)"/>
  <rect x="88" y="68" width="52" height="52" rx="12" fill="#4F46E5"/>
  <rect x="99" y="82" width="30" height="5.5" rx="2.75" fill="#FFFFFF"/>
  <rect x="99" y="91.25" width="30" height="5.5" rx="2.75" fill="#10B981"/>
  <rect x="99" y="100.5" width="30" height="5.5" rx="2.75" fill="#FFFFFF"/>
  <text x="158" y="103" font-family="DejaVu Sans, Liberation Sans, sans-serif" font-size="30" font-weight="700" fill="#F8FAFC">SoloStack Tools</text>
  <rect x="88" y="148" width="120" height="4" rx="2" fill="#10B981"/>
  <text font-family="DejaVu Sans, Liberation Sans, sans-serif" font-size="52" font-weight="700" fill="#FFFFFF">${tspans}</text>
  <rect x="88" y="532" width="1024" height="1" fill="#2E4A80"/>
  <text x="88" y="572" font-family="DejaVu Sans, Liberation Sans, sans-serif" font-size="22" font-weight="400" fill="#CBD5E1">${escapeXml(subtitle)}</text>
</svg>`;
}

interface SsrModule {
  getAllStaticPaths: () => string[];
  getPageSeoMetaForOg: (
    routePath: string,
    siteOrigin: string
  ) => { title: string; ogFilename: string; verifiedText: string };
}

async function generateOgImages() {
  if (!fs.existsSync(distSsrEntry)) {
    throw new Error('dist-ssr/entry-server.js not found. Build SSR bundle first.');
  }

  fs.mkdirSync(publicOgDir, { recursive: true });
  if (fs.existsSync(path.resolve(rootDir, 'dist'))) {
    fs.mkdirSync(distOgDir, { recursive: true });
  }

  const ssrModule = (await import(pathToFileURL(distSsrEntry).href)) as SsrModule;
  const siteOrigin = (
    process.env.SITE_URL ||
    process.env.APP_URL ||
    'http://localhost:3000'
  ).replace(/\/+$/, '');

  const paths = [...ssrModule.getAllStaticPaths(), '/404'];
  let count = 0;

  for (const routePath of paths) {
    const info = ssrModule.getPageSeoMetaForOg(routePath, siteOrigin);
    const cleanTitle = info.title.replace(/\s*\|\s*SoloStack Tools$/, '');
    const svg = buildOgSvg(cleanTitle, info.verifiedText);
    const pngBuffer = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();

    fs.writeFileSync(path.resolve(publicOgDir, info.ogFilename), pngBuffer);
    if (fs.existsSync(distOgDir)) {
      fs.writeFileSync(path.resolve(distOgDir, info.ogFilename), pngBuffer);
    }
    count++;
  }

  console.log(`Generated ${count} static 1200x630 Open Graph images in public/og/`);
}

generateOgImages().catch((err) => {
  console.error('OG image generation failed:', err);
  process.exit(1);
});
