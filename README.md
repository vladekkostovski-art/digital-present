# Digital-Present

Premium agency website for **digital-present.de** — „Professionelle One-Page Website für 0 €, alles Weitere für 99 €/Monat."

Built with Next.js 15, React 19, TypeScript, Tailwind CSS v4, GSAP, Framer Motion, React Three Fiber and next-intl (DE default / EN).

---

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000 — German is the default locale, English lives at `/en`.

```bash
npm run build && npm start   # production
```

## Environment variables

Copy `.env.example` to `.env.local`:

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key for contact-form delivery |
| `CONTACT_EMAIL_TO` | Inbox that receives leads |
| `CONTACT_EMAIL_FROM` | Verified Resend sender, e.g. `Digital-Present <kontakt@digital-present.de>` |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL (no trailing slash) |

Without Resend configured, the API route logs the lead to the server console and still returns success — no lead is silently lost during development.

## Swapping in your real logo

The entire brand mark lives in **two files**:

- `public/logo/logo-color.svg` — used by the cinematic 3D intro (paths are extruded into 3D geometry at runtime, so proportions are always preserved exactly)
- `public/logo/logo-mono.svg` — reference for the monochrome mark (the nav/footer render it inline for `currentColor` theming; update the `<svg>` paths in `src/components/layout/nav-logo.tsx` and `src/components/layout/footer.tsx` to match)

Requirements for the color SVG: closed **fill** paths (no strokes), `viewBox="0 0 512 512"` recommended. Per-path 3D materials are assigned in `src/components/intro/logo-3d.tsx` (`BRAND_COLORS`).

## Architecture

```
src/
├── app/
│   ├── [locale]/           # layout (fonts, providers, metadata), page, legal pages, 404
│   ├── api/contact/        # Zod-validated Resend endpoint
│   ├── globals.css         # design tokens, glass recipe, motion system (Tailwind v4)
│   ├── sitemap.ts robots.ts
├── components/
│   ├── intro/              # 3D logo (R3F) + GSAP intro sequence → FLIP handoff to nav
│   ├── hero/               # hero + WebGL atmosphere (mounted only in view)
│   ├── sections/           # offer, why-us, services, portfolio, process, marketing,
│   │                       # hosting, ai-solutions, testimonials, faq, contact
│   ├── chatbot/            # scripted assistant (engine.ts is the LLM swap point)
│   ├── layout/ ui/ effects/ providers/
├── i18n/ messages/         # next-intl routing + full DE/EN copy
├── hooks/ stores/ lib/ types/
```

### Notable behaviors

- **Intro** plays once per session (`sessionStorage: dp-intro-done`), is skippable (button / Escape / scroll) and fully bypassed under `prefers-reduced-motion`.
- **Nav logo** rotates one damped revolution on hover only.
- **All copy** lives in `src/messages/{de,en}.json` — no hardcoded strings.
- **No tracking cookies / analytics** → no consent banner required. The privacy policy reflects this.
- **Legal pages** (`/impressum`, `/datenschutz`, `/agb`) ship as clearly-marked templates — replace placeholder company data and have them legally reviewed before publishing.

### Upgrading the chatbot to a real LLM

Replace the body of `src/components/chatbot/engine.ts` with a `fetch("/api/chat")` call and add an API route that proxies to the OpenAI or Anthropic API. The UI, store and message types require no changes.

## License

Proprietary — © Digital-Present.
