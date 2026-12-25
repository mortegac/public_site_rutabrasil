# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Dev server with Turbopack at http://localhost:3000
npm run build    # Production build (also runs TypeScript check)
npm run lint     # ESLint
```

There are no tests. TypeScript errors surface via `npm run build` — always run it after changes.

## Agents & Skills

**ALWAYS use agents and /skills.** For every task, pick the most suitable skill/agent for the job — e.g. `frontend-design` for UI/UX work, `code-reviewer` after writing code, `planner` for complex features, `build-error-resolver` when builds fail, `security-reviewer` for sensitive code. Launch independent agents in parallel.

## Roadmap

**ALWAYS add pending work to the roadmap.** Anything left undone, paused, blocked or deferred in any project of this ecosystem (web, backend, admin, planner) must be registered in the `RoadmapFeature` table (visible in the admin at `/panel/roadmap`) with title, description, product, status and priority, without waiting to be asked. Check existing entries first to avoid duplicates, and tell the user which codes (`F-0xx`) were added or updated. This only writes data: it never authorizes modifying or redeploying the backend.

**ALWAYS update the roadmap status when you finish a task.** Before closing any task, set the status of the related `RoadmapFeature` entries (done, in progress or pending) and say which codes changed.

## ⚠️ CRITICAL — Datos del catálogo y fuentes

- **SIEMPRE almacena en la base de datos las fuentes encontradas** (URL en `fuentesJson` del registro y una fila en `DataSource`) cada vez que cargues o completes datos obtenidos de internet.
- **Si queda trabajo pendiente** (datos sin completar, cobertura parcial, verificaciones), **créalo como feature en el roadmap** (`RoadmapFeature`) antes de cerrar la tarea, e informa los códigos `F-0xx`.
- Si falta un campo para guardar un dato, créalo (cambio aditivo, nunca borrar) y envíalo a AWS solo en la cuenta `rutabrasil`, verificando conteos antes y después.

## Icons

Extract icons from **SVG Repo** (e.g. https://www.svgrepo.com/vectors/lock/). Always pick the **minimal outline/line style**: ~2px stroke, rounded caps/joins, no fills, simple geometry (like a stroked padlock outline). Inline the SVG in the markup and color it via `stroke`/`fill` with brand tokens — never use emoji as icons in UI.

## Content & copy rules

- **CRITICAL: always write the full city name** in titles, excerpts, bodies, captions and alt texts: "Río de Janeiro" (never "Río"/"Rio"), "Florianópolis" (never "Floripa"), "Balneário Camboriú", "Foz do Iguaçu", etc. Venue names, URLs and slugs are left as they are.
- **All site and blog copy must be written in neutral Spanish (español neutro).** Never use regional variants — no Argentine voseo ("podés", "querés", "mirá", "entrá"), no local slang. Use "tú" forms: "puedes", "quieres", "mira", "entra".
- **Every web page or site mentioned in content must be a clickable link** that opens in a new tab: markdown `[label](url)` in post bodies (the blog renderer adds `target="_blank" rel="noopener noreferrer"` to external links automatically).
- **Validation errors must be field-specific.** Name the exact field, what is wrong and how to fix it (one line per field). Never show generic messages like "Revisa tu nombre, correo y aceptación".

## Videos

- **ALWAYS save downloaded videos in `/Users/manu/_PROYECTOS/BRASIL/VIDEOS`** (reels, clips, any video fetched from Instagram, YouTube, etc.). Audio goes in `/Users/manu/_PROYECTOS/BRASIL/MUSICA`.
- Videos must play on phones: H.264 (High, `yuv420p`) + AAC in `.mp4`. Check with `ffprobe` and re-encode if the codec differs.
- Save the description next to the video as a `.txt` with the same name. Third-party videos need the author's permission and credit before republishing.

## Layout

- **The header (`Navbar`) and the footer (`Footer`) must ALWAYS be present on every page of the public site**, including new routes, landing pages and dynamic pages. Never ship a page without them. Pages built on `components/partners/ui.tsx` `Shell` already include both; any other new page must render them explicitly.

## Forms

- **Always use the shared phone component for any form with a phone number**: `components/plannerv2/PhoneField.tsx` (the one in /planner step 8 of 8: dial-code selector with flag + formatted number, helpers in `lib/plannerv2/phone.ts`). Never use a bare `<input type="tel">`.
- **Country fields use the header's country selector** (`components/ui/CountryField.tsx` / `CountryList.tsx`, data in `lib/countries.ts`); when a form has both phone and country, prefill the country from the phone's dial code until the user picks one.

## ⚠️ CRITICAL — AWS Deployment

**NEVER deploy to any AWS account other than `rutabrasil`.**

Before any `aws`, `cdk`, `sam`, or `serverless` command, verify the active profile:
```bash
aws sts get-caller-identity --query Account --output text
# Must match the rutabrasil account ID
```

Related projects in this ecosystem (routes TBD):
| Project | Description | Path | Repository |
|---|---|---|---|
| `web` | This site — public-facing Next.js frontend | `/Users/manu/_PROYECTOS/BRASIL/_CODE/public_site_rutabrasil` | https://github.com/mortegac/public_site_rutabrasil |
| `backend` | API / serverless backend | `/Users/manu/_PROYECTOS/BRASIL/_CODE/rutabrasil-backend` | https://github.com/mortegac/rutabrasil-backend |
| `admin` | Internal admin panel | `/Users/manu/_PROYECTOS/BRASIL/_CODE/rutabrasil-adminweb` | https://github.com/mortegac/rutabrasil-adminweb |
| `planner` | PWA planner.rutabrasil.co | `/Users/manu/_PROYECTOS/BRASIL/_CODE/plannerPWA` | https://github.com/mortegac/rutabrasil.plannerPWA |

**NEVER push to any remote other than the repositories listed above.** Do not cross-deploy between projects or accounts without explicit instruction.

## Git workflow

After every change, **always**:
1. Run `npm run build` — if it fails, fix the errors before committing
2. If build passes: `git add`, `git commit`, `git push origin main`

Never push if the build fails.

## Stack

- **Next.js 16.4.6** — App Router, Server Components by default, Turbopack
- **React 19.3.0**
- **Tailwind CSS 4.3.3** — configured via `@theme inline` in `globals.css`, not `tailwind.config.js`
- **TypeScript** strict mode

## Architecture

### Single-page site
Every page lives once in `app/[locale]/` and exists for each locale: `/es-cl/...` etc., and unprefixed URLs are rewritten to the internal `es` segment (`next.config.ts`, `lib/locales.ts`). Internal links must use `components/ui/LocaleLink` (never `next/link`); canonical and hreflang come from `components/SeoLinks.tsx`, so pages do not declare `alternates`. The shared document is `components/RootDocument.tsx`. There are no dynamic routes yet — all content is static.

### Component split rule
- `components/sections/` — full-width page sections (Server Components by default)
- `components/ui/` — primitives: `Heading`, `Eyebrow`, `Button`, `Badge`
- Only `Navbar.tsx`, `BrazilTeaser.tsx`, `DestinationsGrid.tsx`, and `Budget.tsx` are `'use client'` (require state/effects)

### Data
All content lives in `lib/destinations.ts` as typed constants (`FEATURED_DESTINATIONS`, `ALL_DESTINATIONS`, `REGIONS`, `ROUTES`, `PLAN_FAQS`). No API calls, no database. When adding destinations, also add their `slug` to `app/sitemap.ts`.

### Brand system (do not override arbitrarily)
Brand tokens are defined in `app/globals.css` under `@theme inline`. Use Tailwind utility classes that map to these tokens:

| Token | Value | Usage |
|---|---|---|
| `bg-brand` / `text-brand` | `#064E3B` | Dark green — primary backgrounds |
| `text-teal` / `bg-teal` | `#009D91` | Accent, eyebrows, links |
| `text-gold` / `bg-gold` | `#FFC928` | CTAs, highlights, `.co` in logo |
| `bg-sand` | `#F2E5C8` | Light section backgrounds |
| `text-ink` | `#18372e` | Body text on light backgrounds |
| `text-muted` | `#5a7566` | Secondary body text |
| `bg-cream` | `#fffdf8` | Page background |

Fonts: `font-heading` = Poppins (extrabold for h1/h2), `font-body` = Montserrat. Both are loaded via `next/font/google` in `app/layout.tsx` as CSS variables `--font-poppins` / `--font-montserrat`.

### Navbar
`Navbar.tsx` is `fixed` (not sticky) and floats over the hero with `z-50`. It uses `pointer-events-none` on the wrapper and `pointer-events-auto` on the pill so the transparent area is click-through. The Hero section compensates with `pt-[150px]` on its text panel. The flag/locale dropdown uses localStorage keys `rb-nav-language` and `rb-country`.

### Images
Placeholder images use `picsum.photos/seed/{descriptive-seed}/{w}/{h}` — deterministic, always resolves. Allowed remote hostnames: `picsum.photos` and `images.unsplash.com` (configured in `next.config.ts`). The logo is at `public/logo.png`.

### SEO / AEO / GEO
`components/RootDocument.tsx` contains: Next.js Metadata API (OpenGraph, Twitter), GEO meta tags (`geo.region`, `geo.position`), and JSON-LD structured data (TravelAgency + FAQPage + WebSite schemas). JSON-LD is sanitized with `.replace(/</g, "\\u003c")` to prevent `</script>` injection. `app/sitemap.ts` generates the XML sitemap from `ALL_DESTINATIONS`.

### Section backgrounds (reference)
| Section | Background |
|---|---|
| Hero, Regions, Budget, Footer | `#064E3B` (brand dark green) |
| Editorial | `#faf6ed` (warm off-white) |
| DestinationsGrid, Logistics | `#F2E5C8` (sand) |
| All others | `#fffdf8` (cream) |
