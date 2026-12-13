import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.resolve(rootDir, 'public');
const fontsOutDir = path.resolve(publicDir, 'fonts');
const imagesOutDir = path.resolve(publicDir, 'images');
const srcImagesDir = path.resolve(rootDir, 'src', 'assets', 'images');

const LOGO_SVG = `<svg width="512" height="512" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="32" height="32" rx="8" fill="#4F46E5"/>
  <rect x="7" y="8.5" width="18" height="3.2" rx="1.6" fill="#FFFFFF"/>
  <rect x="7" y="14.4" width="18" height="3.2" rx="1.6" fill="#10B981"/>
  <rect x="7" y="20.3" width="18" height="3.2" rx="1.6" fill="#FFFFFF"/>
</svg>`;

const IMAGE_TARGETS = [
  {
    src: 'hero_solostack_workspace_1797198955840.jpg',
    out: 'hero-workspace',
    width: 1280,
    height: 720,
  },
  {
    src: 'editorial_testing_bench_1797198955447.jpg',
    out: 'studio-laptops',
    width: 1024,
    height: 768,
  },
  {
    src: 'solo_writing_desk_1797198956139.jpg',
    out: 'writing-desk',
    width: 1024,
    height: 768,
  },
  {
    src: 'solo_ops_studio_1797198956743.jpg',
    out: 'ops-desk',
    width: 1024,
    height: 768,
  },
];

async function generateAssets() {
  fs.mkdirSync(fontsOutDir, { recursive: true });
  fs.mkdirSync(imagesOutDir, { recursive: true });

  // 1. Copy self-hosted Manrope WOFF2 font weights
  const fontWeights = ['400', '500', '600', '700', '800'];
  const fontSrcDir = path.resolve(rootDir, 'node_modules', '@fontsource', 'manrope', 'files');
  for (const w of fontWeights) {
    const filename = `manrope-latin-${w}-normal.woff2`;
    const srcPath = path.resolve(fontSrcDir, filename);
    if (fs.existsSync(srcPath)) {
      fs.copyFileSync(srcPath, path.resolve(fontsOutDir, filename));
    }
  }

  // 2. Generate SVG & PNG favicons + web manifest
  fs.writeFileSync(path.resolve(publicDir, 'favicon.svg'), LOGO_SVG, 'utf-8');

  const svgBuf = Buffer.from(LOGO_SVG);
  await sharp(svgBuf).resize(32, 32).png().toFile(path.resolve(publicDir, 'favicon-32x32.png'));
  await sharp(svgBuf).resize(180, 180).png().toFile(path.resolve(publicDir, 'apple-touch-icon.png'));
  await sharp(svgBuf).resize(192, 192).png().toFile(path.resolve(publicDir, 'icon-192.png'));
  await sharp(svgBuf).resize(512, 512).png().toFile(path.resolve(publicDir, 'icon-512.png'));

  const manifest = {
    name: 'SoloStack Tools',
    short_name: 'SoloStack',
    description:
      'Independent US-focused AI and productivity software comparisons for freelancers and solo businesses.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F8FAFC',
    theme_color: '#4F46E5',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' },
    ],
  };
  fs.writeFileSync(
    path.resolve(publicDir, 'site.webmanifest'),
    JSON.stringify(manifest, null, 2) + '\n',
    'utf-8'
  );

  // 3. Compress neutral decorative images to AVIF and WebP
  for (const item of IMAGE_TARGETS) {
    const srcFile = path.resolve(srcImagesDir, item.src);
    if (!fs.existsSync(srcFile)) continue;

    await sharp(srcFile)
      .resize(item.width, item.height, { fit: 'cover' })
      .avif({ quality: 58 })
      .toFile(path.resolve(imagesOutDir, `${item.out}.avif`));

    await sharp(srcFile)
      .resize(item.width, item.height, { fit: 'cover' })
      .webp({ quality: 78 })
      .toFile(path.resolve(imagesOutDir, `${item.out}.webp`));
  }

  console.log('Generated self-hosted Manrope fonts, favicons, webmanifest, and WebP/AVIF images.');
}

generateAssets().catch((err) => {
  console.error('Asset generation failed:', err);
  process.exit(1);
});
