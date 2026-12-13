import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const distSsrEntry = path.resolve(rootDir, 'dist-ssr', 'entry-server.js');

interface SsrModule {
  renderRoute: (
    url: string,
    siteOrigin: string
  ) => { html: string; headTags: string; statusCode: number };
  getAllStaticPaths: () => string[];
  generateSitemapXml: (siteOrigin: string) => string;
  generateRobotsTxt: (siteOrigin: string) => string;
}

async function prerender() {
  const templatePath = path.resolve(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }
  if (!fs.existsSync(distSsrEntry)) {
    throw new Error('dist-ssr/entry-server.js not found. Run vite build --ssr first.');
  }

  const template = fs.readFileSync(templatePath, 'utf-8');
  const ssrModule = (await import(pathToFileURL(distSsrEntry).href)) as SsrModule;

  const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : '';

  const siteOrigin = (
    process.env.SITE_URL ||
    vercelUrl ||
    process.env.APP_URL ||
    'http://localhost:3000'
  ).replace(/\/+$/, '');

  const staticPaths = ssrModule.getAllStaticPaths();

  for (const routePath of staticPaths) {
    const rendered = ssrModule.renderRoute(routePath, siteOrigin);
    const fullHtml = template
      .replace('<!--app-head-->', rendered.headTags)
      .replace('<!--app-html-->', rendered.html);

    if (routePath === '/') {
      fs.writeFileSync(path.resolve(distDir, 'index.html'), fullHtml, 'utf-8');
    } else {
      const cleanSegment = routePath.replace(/^\/+|\/+$/g, '');
      const targetDir = path.resolve(distDir, cleanSegment);
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.resolve(targetDir, 'index.html'), fullHtml, 'utf-8');
    }
  }

  // Generate 404.html
  const notFound = ssrModule.renderRoute('/404', siteOrigin);
  fs.writeFileSync(
    path.resolve(distDir, '404.html'),
    template
      .replace('<!--app-head-->', notFound.headTags)
      .replace('<!--app-html-->', notFound.html),
    'utf-8'
  );

  // Generate static sitemap.xml & robots.txt
  fs.writeFileSync(
    path.resolve(distDir, 'sitemap.xml'),
    ssrModule.generateSitemapXml(siteOrigin),
    'utf-8'
  );
  fs.writeFileSync(
    path.resolve(distDir, 'robots.txt'),
    ssrModule.generateRobotsTxt(siteOrigin),
    'utf-8'
  );

  console.log(
    `Pre-rendered ${staticPaths.length} static routes + 404.html, sitemap.xml, and robots.txt into dist/`
  );
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
