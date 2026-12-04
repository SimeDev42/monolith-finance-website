# Monolith — Website

Marketing and interactive showcase website for [**Monolith**](https://github.com/SimeDev42/monolith-finance), deployed at [monolith.simeone.cc](https://monolith.simeone.cc).

> Track your net worth, cash flow, and documents privately on your own hardware.

---

## Interactive Sections

- **Hero & Core Stack Strip**: Architectural obsidian/paper theme with dark and light mode support, silver-emerald prism atmosphere, and links to self-host or inspect the source.
- **Encrypted Multi-Currency Workspace (`#workspace`)**: Interactive Overview demo with live ECB exchange rate switching (`EUR`, `USD`, `GBP`, `DKK`), Privacy Blur toggle, and Income Allocation breakdown.
- **Money Flow Sankey (`#flow`)**: Interactive Planned Split vs. Actual Flow SVG Sankey across `Operating`, `Cushion Fund`, `Investments`, and `Excluded` account roles.
- **Smart Ledger & European PSD2 (`#ledger`)**: Transaction filters paired with an internal-transfer exclusion toggle demonstrating 5-day FX pairing alongside 31-country Enable Banking details.
- **Four-Stage Document Vault (`#vault`)**: Interactive pipeline (`Extract` → `Deterministic censor` → `Local AI structure` → `SHA-256 safe vault`) showing owner-only temp extraction (`chmod 600`) and PII redaction before local AI runs.
- **Security & Local-Only AI (`#security`)**: Hardware network boundary overview, `Local AI advisor` / `PII-free /export` preview, and direct links to `SECURITY.md` and GitHub Security Advisories.
- **Self-Host Quick Start (`#setup`)**: Three-step setup progression with copyable `Docker Compose` and `Local Node.js` commands.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework & Export | Next.js 16 (App Router, `output: "export"`), React 19, TypeScript |
| Styling & Primitives | Tailwind CSS v4 (`@tailwindcss/turbopack`), Base UI (`@base-ui/react`), shadcn-style primitives |
| Motion & Icons | Motion (`motion/react`), Lucide Icons |
| SEO & Assets | Dynamic `opengraph-image`, SVG favicon (`icon.svg`), `site.webmanifest`, `robots.txt`, `sitemap.xml`, `SoftwareApplication` JSON-LD |

---

## Local Development

**Prerequisites:** Node.js >= 20 (Node 22 LTS recommended)

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to preview locally.

### Verification Commands

```bash
npx tsc --noEmit
npm run lint
npm run build
```

---

## Static Export & Deployment

`npm run build` outputs a self-contained static bundle to `out/` (`output: "export"`, `trailingSlash: true`).

Deploy `out/` directly to Cloudflare Pages, Vercel, Netlify, GitHub Pages, or any static web server:
- **Build command:** `npm run build`
- **Publish directory:** `out`
- **Canonical URL:** Defaults to `https://monolith.simeone.cc` (override at build time with `NEXT_PUBLIC_SITE_URL`).

---

## Brand Identity

Design tokens, logo geometry (`MonolithMark`), typography, color values, and copywriting conventions are documented in [BRAND_IDENTITY.md](BRAND_IDENTITY.md).

## License

Released under the [MIT License](LICENSE).
