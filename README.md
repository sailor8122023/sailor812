# Yang Wang — Bloomberg Market Specialist (Personal Showcase Site)

Bilingual (`zh` / `en`), mobile & WeChat friendly personal website built with **Astro 5 + Tailwind CSS + Pagefind + Cloudflare Pages & D1**.

## 1. Local Development

```bash
npm install
npm run dev
```

Build production static site + Pagefind search index:

```bash
npm run build
npm run preview
```

## 2. How to Drop In Your Real Project Files

- **GOOGL Valuation & Support/Resistance (BQNT)**:
  - Update snapshot data in `src/data/googl-bqnt-snapshot.ts` (or drop your BQNT-exported standalone HTML file into `public/reports/`).
- **60/40 Asset Allocation**:
  - Update return series in `src/data/allocation-60-40.ts`.
- **Standalone HTML Reports**:
  - Drop any `.html` report into `public/reports/`.
  - Add `<script src="/reports/report-tracker.js"></script>` before `</body>` so it automatically gets the floating return bar and UUID visit logging.
  - Register the report card in `src/data/catalog.ts`.
- **ASKB Training Results (`.md`)**:
  - Overwrite `src/content/articles/zh/askb-training-results.md` and `src/content/articles/en/askb-training-results.md` (keeping the top `---` frontmatter).
- **WeChat QR Code**:
  - Place your QR image at `public/wechat-qr.png` and update `src/pages/[lang]/about.astro`.

## 3. Zero-Cost Deployment on Cloudflare Pages + D1

1. Push this folder to a GitHub repository.
2. In Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → Connect GitHub repo:
   - Build command: `npm run build`
   - Build output directory: `dist`
3. Create a free **D1 Database** named `yang_wang_visits` and run `schema.sql` inside D1 Console.
4. In Cloudflare Pages Project **Settings**:
   - **Bindings**: Add D1 database binding with variable name `DB` → `yang_wang_visits`.
   - **Environment variables**: Add `ADMIN_KEY` (your private password for viewing `/admin/visits`).
5. Visit `/admin/visits` to view & export all UUID visitor logs.
6. Share magic links with clients like `https://your-site.pages.dev/?uid=client-name` to record their visits automatically without asking them to type.
