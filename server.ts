import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  generateRobotsTxt,
  generateSitemapXml,
  getAllStaticPaths,
  renderRoute,
} from './src/entry-server.tsx';
import { resolveSiteOrigin } from './src/lib/seo.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = 3000;
const INDEXNOW_KEY =
  process.env.INDEXNOW_KEY || 'b8e4c9a2f1d74e309a6c5b2d8e1f0a34';

function getRequestOrigin(req: express.Request): string {
  const configured = process.env.SITE_URL || process.env.APP_URL;
  if (configured && configured.startsWith('http')) {
    return configured.replace(/\/+$/, '');
  }
  const proto = (req.headers['x-forwarded-proto'] as string) || req.protocol || 'http';
  const host = req.headers['x-forwarded-host'] || req.get('host') || `localhost:${PORT}`;
  return `${proto}://${host}`;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json({ limit: '64kb' }));

  app.get(
    [
      '/compare/clickup-vs-notion-for-freelancers',
      '/compare/clickup-vs-notion-for-freelancers/',
    ],
    (_req, res) => {
      res.redirect(301, '/compare/notion-vs-clickup-for-freelancers');
    }
  );

  const isProd = process.env.NODE_ENV === 'production';
  const distDir = path.resolve(__dirname, 'dist');
  const publicDir = path.resolve(__dirname, 'public');

  let vite: Awaited<ReturnType<typeof import('vite')['createServer']>> | undefined;
  if (!isProd) {
    const { createServer } = await import('vite');
    vite = await createServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);
  } else {
    app.use(
      express.static(distDir, {
        index: false,
      })
    );
  }

  // Serve IndexNow verification key file directly if present in public/
  app.get(`/${INDEXNOW_KEY}.txt`, (_req, res) => {
    const keyPath = path.resolve(publicDir, `${INDEXNOW_KEY}.txt`);
    if (fs.existsSync(keyPath)) {
      res.type('text/plain').send(fs.readFileSync(keyPath, 'utf-8'));
      return;
    }
    res.type('text/plain').send(INDEXNOW_KEY);
  });

  app.get('/sitemap.xml', (req, res) => {
    const origin = resolveSiteOrigin(getRequestOrigin(req));
    res.type('application/xml').send(generateSitemapXml(origin));
  });

  app.get('/robots.txt', (req, res) => {
    const origin = resolveSiteOrigin(getRequestOrigin(req));
    res.type('text/plain').send(generateRobotsTxt(origin));
  });

  /**
   * IndexNow submission endpoint.
   * Note: IndexNow notifies participating search engines (Bing, Yandex, Seznam, Naver),
   * NOT Google Search. Submit your sitemap separately in Google Search Console.
   */
  app.post('/api/indexnow', async (req, res) => {
    const expectedSecret = process.env.INDEXNOW_TRIGGER_SECRET?.trim();
    if (expectedSecret) {
      const authHeader = req.headers.authorization || '';
      if (authHeader !== `Bearer ${expectedSecret}`) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }
    }

    const origin = resolveSiteOrigin(getRequestOrigin(req));
    const host = new URL(origin).host;
    const requestedUrls: unknown = req.body?.urls;
    const defaultUrls = getAllStaticPaths().map((p) => `${origin}${p}`);

    let urlList: string[] = defaultUrls;
    if (Array.isArray(requestedUrls) && requestedUrls.length > 0) {
      urlList = requestedUrls
        .filter((u): u is string => typeof u === 'string')
        .map((u) => (u.startsWith('/') ? `${origin}${u}` : u))
        .filter((u) => {
          try {
            return new URL(u).host === host;
          } catch {
            return false;
          }
        })
        .slice(0, 100);
    }

    if (urlList.length === 0) {
      res.status(400).json({ error: 'No valid same-origin URLs provided.' });
      return;
    }

    const payload = {
      host,
      key: INDEXNOW_KEY,
      keyLocation: `${origin}/${INDEXNOW_KEY}.txt`,
      urlList,
    };

    try {
      const response = await fetch('https://api.indexnow.org/indexnow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(payload),
      });

      res.status(response.ok ? 200 : 502).json({
        ok: response.ok,
        status: response.status,
        note: 'IndexNow notifies Bing and Yandex only, not Google Search.',
        submittedCount: urlList.length,
        urls: urlList,
      });
    } catch (err) {
      res.status(500).json({
        ok: false,
        error: err instanceof Error ? err.message : 'IndexNow request failed',
      });
    }
  });

  // SSR / Pre-rendered HTML route handler
  app.use('*', async (req, res, next) => {
    if (req.method !== 'GET') {
      next();
      return;
    }

    const url = req.originalUrl.split('?')[0] || '/';
    const origin = resolveSiteOrigin(getRequestOrigin(req));

    try {
      if (isProd) {
        const cleanRoute = url === '/' ? '' : url.replace(/^\/+|\/+$/g, '');
        const prerenderedPath = cleanRoute
          ? path.resolve(distDir, cleanRoute, 'index.html')
          : path.resolve(distDir, 'index.html');

        if (fs.existsSync(prerenderedPath)) {
          res.status(200).type('text/html').send(fs.readFileSync(prerenderedPath, 'utf-8'));
          return;
        }

        const template = fs.readFileSync(path.resolve(distDir, 'index.html'), 'utf-8');
        const rendered = renderRoute(url, origin);
        const finalHtml = template
          .replace('<!--app-head-->', rendered.headTags)
          .replace('<!--app-html-->', rendered.html);
        if (rendered.noindex) {
          res.setHeader('X-Robots-Tag', rendered.robotsDirective);
        }
        res.status(rendered.statusCode).type('text/html').send(finalHtml);
        return;
      }

      if (!vite) {
        res.status(500).send('Vite server not initialized');
        return;
      }

      const rawTemplate = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
      const transformedTemplate = await vite.transformIndexHtml(url, rawTemplate);
      const ssrModule = (await vite.ssrLoadModule('/src/entry-server.tsx')) as {
        renderRoute: typeof renderRoute;
      };
      const rendered = ssrModule.renderRoute(url, origin);
      const finalHtml = transformedTemplate
        .replace('<!--app-head-->', rendered.headTags)
        .replace('<!--app-html-->', rendered.html);

      if (rendered.noindex) {
        res.setHeader('X-Robots-Tag', rendered.robotsDirective);
      }
      res.status(rendered.statusCode).type('text/html').send(finalHtml);
    } catch (err) {
      if (vite && err instanceof Error) {
        vite.ssrFixStacktrace(err);
      }
      next(err);
    }
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SoloStack Tools running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
