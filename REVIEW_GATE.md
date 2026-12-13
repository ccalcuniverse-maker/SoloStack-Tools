# SoloStack Tools Review Gate Checklist

Every `/compare/*`, `/tools/*`, and `/best/*` page stays `reviewed: false` (`noindex, nofollow`, excluded from `sitemap.xml`) until all four requirements below are completed and verified.

Hub pages (`/compare`, `/tools`, `/categories`) remain in site navigation for visitors with `noindex, nofollow` (and excluded from `sitemap.xml`) until at least **3 pages** beneath each hub have `reviewed: true`.

---

## Hub Indexing Gates

- [ ] `/compare` — Requires at least 3 `/compare/*` pages with `reviewed: true` (and reviewed parent tools)
- [ ] `/tools` — Requires at least 3 `/tools/*` pages with `reviewed: true`
- [ ] `/categories` — Requires at least 3 `/best/*` pages with `reviewed: true`

---

## `/compare/*` Pages (`src/data/comparisons.ts` & `src/data/contentPages.ts`)

### `/compare/jasper-vs-copy-ai` (`src/data/contentPages.ts` & `src/data/comparisons.ts`)
- [ ] Own screenshots (upload real screenshots to replace `[PLACEHOLDER]` slots)
- [ ] Own pros/cons (first-hand observations replacing baseline notes)
- [ ] Own test date (record trial date)
- [ ] Verified prices (confirm Jasper Pro & Copy.ai Chat / Workflow USD rates)

### `/compare/notion-vs-clickup-for-freelancers` (`src/data/contentPages.ts`)
- [ ] Own screenshots (client portal & retainer task timer screenshots)
- [ ] Own pros/cons (first-hand observations from freelance workflow trial)
- [ ] Own test date (record trial date)
- [ ] Verified prices (confirm Notion Plus/Business & ClickUp Unlimited/Business USD rates)

### `/compare/jasper-vs-notion` (`src/data/comparisons.ts`)
- [ ] Own screenshots
- [ ] Own pros/cons
- [ ] Own test date
- [ ] Verified prices

### `/compare/jasper-vs-notion-ai` (`src/data/comparisons.ts`)
- [ ] Own screenshots
- [ ] Own pros/cons
- [ ] Own test date
- [ ] Verified prices (including standalone Notion AI add-on fee)

### `/compare/copy-ai-vs-notion` (`src/data/comparisons.ts`)
- [ ] Own screenshots
- [ ] Own pros/cons
- [ ] Own test date
- [ ] Verified prices

### `/compare/notion-vs-clickup` (`src/data/comparisons.ts`)
- [ ] Own screenshots
- [ ] Own pros/cons
- [ ] Own test date
- [ ] Verified prices

### `/compare/jasper-vs-clickup` (`src/data/comparisons.ts`)
- [ ] Own screenshots
- [ ] Own pros/cons
- [ ] Own test date
- [ ] Verified prices

### `/compare/copy-ai-vs-clickup` (`src/data/comparisons.ts`)
- [ ] Own screenshots
- [ ] Own pros/cons
- [ ] Own test date
- [ ] Verified prices

---

## `/tools/*` Pages (`data/tools.json` & `src/data/contentPages.ts`)

### `/tools/jasper` (`data/tools.json`)
- [ ] Own screenshots
- [ ] Own pros/cons
- [ ] Own test date
- [ ] Verified prices

### `/tools/copy-ai` (`data/tools.json`)
- [ ] Own screenshots
- [ ] Own pros/cons
- [ ] Own test date
- [ ] Verified prices (confirm free Chat tier availability & word caps)

### `/tools/notion` (`data/tools.json`)
- [ ] Own screenshots
- [ ] Own pros/cons
- [ ] Own test date
- [ ] Verified prices (confirm Plus, Business, and Notion AI add-on)

### `/tools/clickup` (`data/tools.json`)
- [ ] Own screenshots
- [ ] Own pros/cons
- [ ] Own test date
- [ ] Verified prices

### `/tools/chatgpt` (`data/tools.json`)
- [ ] Own screenshots
- [ ] Own pros/cons
- [ ] Own test date
- [ ] Verified prices (replace all `Check vendor site` placeholders)

### `/tools/claude` (`data/tools.json`)
- [ ] Own screenshots
- [ ] Own pros/cons
- [ ] Own test date
- [ ] Verified prices (replace all `Check vendor site` placeholders)

### `/tools/rytr` (`data/tools.json`)
- [ ] Own screenshots
- [ ] Own pros/cons
- [ ] Own test date
- [ ] Verified prices (replace all `Check vendor site` placeholders)

### `/tools/writesonic` (`data/tools.json`)
- [ ] Own screenshots
- [ ] Own pros/cons
- [ ] Own test date
- [ ] Verified prices (replace all `Check vendor site` placeholders)

### `/tools/jasper/pricing` (`src/data/contentPages.ts`)
- [ ] Own screenshots (live Jasper billing & trial screen)
- [ ] Own pros/cons
- [ ] Own test date
- [ ] Verified prices (including plagiarism add-on & multi-seat quotes)

### `/tools/copy-ai/pricing` (`src/data/contentPages.ts`)
- [ ] Own screenshots (live Copy.ai pricing & Chat screen)
- [ ] Own pros/cons
- [ ] Own test date
- [ ] Verified prices (confirm active free tier & Chat seat caps)

---

## `/best/*` Pages (`src/data/categories.ts` & `src/data/contentPages.ts`)

### `/best/ai-writing` (`src/data/categories.ts`)
- [ ] Own screenshots
- [ ] Own pros/cons
- [ ] Own test date
- [ ] Verified prices

### `/best/productivity-workspaces` (`src/data/categories.ts`)
- [ ] Own screenshots
- [ ] Own pros/cons
- [ ] Own test date
- [ ] Verified prices

### `/best/project-management` (`src/data/categories.ts`)
- [ ] Own screenshots
- [ ] Own pros/cons
- [ ] Own test date
- [ ] Verified prices

### `/best/solo-business-software` (`src/data/categories.ts`)
- [ ] Own screenshots
- [ ] Own pros/cons
- [ ] Own test date
- [ ] Verified prices

### `/best/cheaper-jasper-alternatives` (`src/data/contentPages.ts`)
- [ ] Own screenshots
- [ ] Own pros/cons
- [ ] Own test date
- [ ] Verified prices (confirm ChatGPT, Claude, Rytr, Writesonic USD plans)
