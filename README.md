# SoloStack Tools

US-focused AI and productivity software comparisons built for freelancers and solo businesses. Every route is statically pre-rendered at build time into complete HTML (with server-side rendering in development), zero visitor tracking cookies, zero sign-up forms, and transparent affiliate link handling.

## Project File Tree

```text
.
├── .env.example
├── .gitignore
├── README.md
├── index.html
├── metadata.json
├── package.json
├── server.ts
├── tsconfig.json
├── vercel.json
├── vite.config.ts
├── api/
│   └── indexnow.ts
├── data/
│   └── tools.json
├── public/
│   └── b8e4c9a2f1d74e309a6c5b2d8e1f0a34.txt
├── scripts/
│   └── prerender.ts
└── src/
    ├── App.tsx
    ├── entry-client.tsx
    ├── entry-server.tsx
    ├── index.css
    ├── assets/images/
    │   ├── editorial_testing_bench_1797198955447.jpg
    │   ├── hero_solostack_workspace_1797198955840.jpg
    │   ├── solo_ops_studio_1797198956743.jpg
    │   └── solo_writing_desk_1797198956139.jpg
    ├── components/
    │   ├── AffiliateBar.tsx
    │   ├── AppLink.tsx
    │   ├── Breadcrumbs.tsx
    │   ├── BuyButton.tsx
    │   ├── CompareWidget.tsx
    │   ├── EditorialImage.tsx
    │   ├── Layout.tsx
    │   ├── Logo.tsx
    │   └── TestingNotesPlaceholder.tsx
    ├── data/
    │   ├── categories.ts
    │   └── comparisons.ts
    ├── lib/
    │   ├── seo.ts
    │   └── tools.ts
    ├── pages/
    │   ├── BestCategoryPage.tsx
    │   ├── ComparePage.tsx
    │   ├── HomePage.tsx
    │   ├── StaticPages.tsx
    │   └── ToolPage.tsx
    └── types/
        └── tools.ts
```

## Updating Tools, Pricing & Testing Notes

1. **Tool pricing & links**: Edit `data/tools.json`.
   - Set `affiliateUrl` when you have an active partner link; leave it as `""` to automatically fall back to `officialUrl`.
   - Update `verifiedOn` (`YYYY-MM-DD`) whenever you re-check vendor pricing. Every page automatically displays `Prices checked: <date>`, and `sitemap.xml` uses these dates for `<lastmod>`.
2. **Hands-on notes & screenshots**: Search for `<TestingNotesPlaceholder` or `"Our testing notes"` in `src/pages/ComparePage.tsx`, `src/pages/ToolPage.tsx`, and `src/pages/BestCategoryPage.tsx` and replace the placeholder blocks with your own first-hand benchmark notes and local screenshots.

## Local Development & Static Build

```bash
npm install
npm run dev       # Starts Express SSR + Vite on http://localhost:3000
npm run build     # Builds client + SSR bundle and pre-renders static HTML, sitemap.xml, and robots.txt into dist/
npm run lint      # Runs TypeScript type-checking
```

## Deploy to Vercel from GitHub

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial SoloStack Tools release"
   git branch -M main
   git remote add origin https://github.com/<your-username>/solostack-tools.git
   git push -u origin main
   ```
2. **Import into Vercel**:
   - Sign in to [Vercel](https://vercel.com) and click **Add New → Project**.
   - Select your `solostack-tools` GitHub repository.
   - Vercel automatically reads `vercel.json` (`buildCommand: npm run build`, `outputDirectory: dist`, `cleanUrls: true`).
3. **Configure Environment Variables in Vercel (Project Settings → Environment Variables)**:
   - `SITE_URL`: Your canonical production URL without a trailing slash (set via `SITE_URL` env var; never hardcoded).
   - `INDEXNOW_KEY`: `b8e4c9a2f1d74e309a6c5b2d8e1f0a34` (must match the filename in `public/`).
   - `INDEXNOW_TRIGGER_SECRET`: Set a strong random secret so only you can invoke `POST /api/indexnow`.
4. **Placeholder Noindex Rule**:
   - Any route marked `isPlaceholder: true` (or missing backing comparison/tool content) automatically outputs `<meta name="robots" content="noindex, nofollow" />`, sets `X-Robots-Tag: noindex, nofollow`, and is excluded from `sitemap.xml`.
5. **Deploy & Connect Custom Domain**:
   - Trigger a production deploy so `sitemap.xml`, `robots.txt`, canonical tags, and Open Graph URLs bake in your `SITE_URL`.
   - Add your custom domain in **Settings → Domains** and update DNS records (`A` / `CNAME`) as instructed by Vercel.

## IndexNow Notes (Bing & Yandex Only)

- The static key verification file lives at `/public/b8e4c9a2f1d74e309a6c5b2d8e1f0a34.txt` and is served at `https://<your-site-url>/b8e4c9a2f1d74e309a6c5b2d8e1f0a34.txt`.
- Sending a `POST` request to `/api/indexnow` notifies **Bing, Yandex, and participating IndexNow engines**—it does **not** notify Google Search.
- Example trigger after a pricing update:
  ```bash
  curl -X POST https://<your-site-url>/api/indexnow \
    -H "Authorization: Bearer YOUR_INDEXNOW_TRIGGER_SECRET" \
    -H "Content-Type: application/json" \
    -d '{"urls": ["/compare/jasper-vs-copy-ai", "/tools/jasper"]}'
  ```

## Google Search Console Submission Checklist

- [ ] **Verify Domain Property**: Open [Google Search Console](https://search.google.com/search-console), choose **Domain** property (recommended), and add the DNS `TXT` record at your domain registrar.
- [ ] **Check HTTPS & Canonical Consistency**: Confirm your configured `SITE_URL` resolves cleanly without mixed redirects and matches `<link rel="canonical">` tags across pages.
- [ ] **Inspect `robots.txt`**: Visit `https://<your-domain>/robots.txt` and verify `Allow: /` and `Sitemap: https://<your-domain>/sitemap.xml` are present.
- [ ] **Submit Sitemap**: In Search Console → **Sitemaps**, submit `sitemap.xml` and confirm Google reads all `/compare/*`, `/tools/*`, `/best/*`, and policy URLs without errors.
- [ ] **Run Live URL Inspection**: Test `/`, `/compare/jasper-vs-copy-ai`, `/tools/notion`, and `/best/ai-writing` in Search Console's **URL Inspection** tool, click **Test Live URL**, and view the crawled HTML to confirm headings, pricing tables, and JSON-LD (`Article`, `FAQPage`, `BreadcrumbList`) are present in the initial HTML response.
- [ ] **Validate Rich Results**: Run key URLs through [Google Rich Results Test](https://search.google.com/test/rich-results) to confirm valid `Article`, `FAQPage`, and `BreadcrumbList` structured data with zero fake review/rating warnings.
- [ ] **Check Core Web Vitals**: Verify LCP stays under 2.5s and CLS near 0 in PageSpeed Insights (mobile & desktop) after connecting your custom domain.
- [ ] **Request Indexing for Priority Pages**: Click **Request Indexing** in URL Inspection for the homepage and primary comparison pages after initial launch.
