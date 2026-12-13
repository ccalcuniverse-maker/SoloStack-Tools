import type { IncomingMessage, ServerResponse } from 'http';

interface VercelRequest extends IncomingMessage {
  body?: { urls?: unknown };
  headers: Record<string, string | string[] | undefined>;
}

interface VercelResponse extends ServerResponse {
  status: (code: number) => VercelResponse;
  json: (data: unknown) => void;
}

/**
 * Vercel Serverless Function for IndexNow submissions.
 * Note: IndexNow notifies participating search engines (Bing and Yandex), NOT Google.
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed. Use POST.' });
    return;
  }

  const expectedSecret = process.env.INDEXNOW_TRIGGER_SECRET?.trim();
  if (expectedSecret) {
    const authHeader = req.headers.authorization;
    if (authHeader !== `Bearer ${expectedSecret}`) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
  }

  const key = process.env.INDEXNOW_KEY || 'b8e4c9a2f1d74e309a6c5b2d8e1f0a34';
  const reqHost = req.headers['x-forwarded-host'] || req.headers.host;
  const hostString = Array.isArray(reqHost) ? reqHost[0] : reqHost;
  const siteUrl = (
    process.env.SITE_URL ||
    (hostString ? `https://${hostString}` : 'http://localhost:3000')
  ).replace(/\/+$/, '');
  const host = new URL(siteUrl).host;

  const rawUrls = Array.isArray(req.body?.urls) ? req.body?.urls : ['/'];
  const urlList = rawUrls
    .filter((u): u is string => typeof u === 'string')
    .map((u) => (u.startsWith('/') ? `${siteUrl}${u}` : u))
    .filter((u) => {
      try {
        return new URL(u).host === host;
      } catch {
        return false;
      }
    })
    .slice(0, 100);

  if (urlList.length === 0) {
    res.status(400).json({ error: 'No valid same-origin URLs provided.' });
    return;
  }

  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host,
      key,
      keyLocation: `${siteUrl}/${key}.txt`,
      urlList,
    }),
  });

  res.status(response.ok ? 200 : 502).json({
    ok: response.ok,
    status: response.status,
    note: 'IndexNow notifies Bing and Yandex only, not Google Search.',
    submittedCount: urlList.length,
    urls: urlList,
  });
}
