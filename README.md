# Qunosis Solutions LLP – legal pages

Next.js 16 (App Router, TypeScript). The site has exactly three public content routes:

| Route | Content | Meta App Dashboard field |
|---|---|---|
| `/` | **301 redirect** to `/privacy-policy`, with no page of its own | – |
| `/privacy-policy` | Privacy Policy | Privacy Policy URL |
| `/terms` | Terms of Service | Terms of Service URL |
| `/data-deletion` | User data deletion instructions | Data deletion instructions URL |

`robots.txt` and `sitemap.xml` are also served. Any other path returns 404.

## Commands

```bash
npm install
npm run dev        # development server, http://localhost:3000
npm run lint
npm run typecheck
npm run build      # production build
npm start          # production server (next start), http://localhost:3000
```

## Deployment

The root redirect is a server-side HTTP 301, configured in `next.config.ts` under `redirects()`. It needs a host that runs Next.js as a server, such as Vercel, Netlify, a Node.js server running `npm start`, or a Docker container. A plain static file host cannot send a 301.

On a Node server, run `npm ci && npm run build && npm start` behind nginx or Apache as a reverse proxy. Set `PORT` if 3000 is taken.

There's no middleware, authentication, or bot challenge in the app, and `robots.txt` allows all crawlers. If you put a CDN or WAF in front (Cloudflare, etc.), make sure "bot fight" or challenge modes exempt Meta's crawlers (`facebookexternalhit`, `meta-externalagent`).

## Editing

- Company details: `lib/site.ts`. They are used in every page, the header, the footer and the structured data.
- Page content: `app/privacy-policy/page.tsx`, `app/terms/page.tsx`, `app/data-deletion/page.tsx`.
- When content changes, update `LAST_UPDATED` / `LAST_UPDATED_ISO` in `lib/site.ts`.
