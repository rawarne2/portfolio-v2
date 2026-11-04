# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run start     # Start production server
npm run lint      # Run ESLint
npm test          # Run Jest tests (with coverage)
```

Run a single test file:
```bash
npx jest __tests__/NavBar.test.tsx
```

## Architecture

This is a **single-page portfolio** built with Next.js App Router, deployed on Vercel. The page itself is statically prerendered; `/api/chat` is the only dynamic route. The site is one scrollable page with anchor-based section navigation plus a floating AI chatbot.

### Data Flow

All portfolio content lives in `public/data.json`. The data pipeline is:

1. `public/data.json` — single source of truth for all content (name, experience, projects, blogs, skills, URLs, and the featured project's `deepDive` panel)
2. `app/lib/schema.ts` — Zod schemas define the shape and validate the data; TypeScript types are derived via `z.infer<>`; the `sections` array (order + IDs) and `externalLinks` (e.g. the Games nav tab) are also defined here
3. `app/lib/data.ts` — imports `data.json`, runs `DataSchema.safeParse()`, falls back to default data on failure, exports `validatedData`
4. Section components — import `validatedData` and render their slice of it

**To add or update content, edit `public/data.json` only.** Schema changes in `schema.ts` are needed only when adding new fields. **Gotcha:** a schema/data mismatch silently swaps in default data (the site renders nearly empty) — `__tests__/schema.test.ts` validates the real `data.json` to guard against this.

### Section Navigation

`app/page.tsx` renders the sections in the order of the `sections` array in `schema.ts`, looking each component up in `app/components/sectionRegistry.ts` (a `Record<SectionId, …>`, so a missing entry is a type error); `__tests__/sectionOrder.test.tsx` asserts nav order matches page order. It manages the active section state with an `IntersectionObserver` watching a band from below the nav + section scroll-margin to mid-viewport (`rootMargin: '-100px 0px -50% 0px'`), so a short section isn't overridden by the next one peeking in and a nav click isn't stolen back by the previous section. Keep the band's top edge below `SectionShell`'s `scroll-mt-20`. Section refs are created from `sections` and passed to each section component. The fixed `NavBar` receives `activeSection` and `handleHeaderClick` props; the active tab indicator slides via a motion `layoutId`. The URL hash updates on scroll without triggering a page reload (`router.push` with `scroll: false`).

### Component Pattern

Every portfolio section wraps its content in `SectionShell` (owns the anchor `id`, `scroll-mt`, the heading with its short signal-orange tick, and the `.panel`, marked `data-field-block` so the cursor field switches off over it). Scroll animation goes through `Reveal` (`app/components/Reveal.tsx`): it fades/lifts content in every time it enters the viewport and back out when it leaves (not once), and items that enter together share a stagger clock (`claimDelay`) so they appear one after another. Wrap each card/list item in its own `Reveal` (`as='li'` for list items). Above-the-fold content uses `eager`, which keeps it visible in the server HTML (protects LCP) until it has scrolled away once. Each section component receives a `sectionRef: React.RefObject<HTMLDivElement>` prop forwarded to `SectionShell` for the IntersectionObserver. Shared atoms: `TechPill` (glowing `.pill` tag, deliberately no hover), `VisitLink` (cobalt "Visit ↗" button used by projects and blogs; a project's optional `linkLabel` in data.json changes the text, e.g. "View" for Top 5's screen recording), `ProjectCard` (featured + grid variants), `DeepDiveCard` (expandable architecture/specs panel for projects with a `deepDive` field in data.json), `Timeline` (custom Experience timeline).

### AI Chatbot

`app/components/chat/ChatWidget.tsx` (mounted in `app/layout.tsx`) renders a floating action button + sliding chat panel, using `useChat` from `@ai-sdk/react` with `DefaultChatTransport`. The backend is `app/api/chat/route.ts`: AI SDK v6 `streamText` with the model string `google/gemini-2.5-flash` routed through the **Vercel AI Gateway** (no provider package). The system prompt is assembled in `app/lib/chat-context.ts` from `validatedData` plus extra personal facts in `app/lib/chat-facts.ts` (server-only, not publicly served).

**Env:** local dev needs `AI_GATEWAY_API_KEY` in `.env.local`; on Vercel deployments OIDC auth is automatic.

### Key Libraries

- **motion** (`motion/react`) — section reveals, nav underline, deep-dive expansion, chat panel transitions
- No canvas/3D libraries: `CursorField` is plain 2D canvas
- **lucide-react** — UI icons (v1+, no brand icons)
- **react-icons** (`react-icons/si`) — brand icons only (GitHub, LinkedIn, Medium)
- **zod** — runtime validation of `data.json`
- **ai / @ai-sdk/react** — chatbot streaming (AI SDK v6)
- **@vercel/analytics** — injected in `app/layout.tsx`

### Styling

Tailwind CSS with a single dark theme: **solid fills, no gradients** (text, buttons, backgrounds); soft blue glows on outlines and panels are the one flourish. Palette tokens are CSS variables (RGB channels) in `app/styles/globals.css`, mapped to Tailwind colors in `tailwind.config.ts`, so components use token classes (with opacity modifiers like `border-link/30`) and never raw hex:

- Neutrals: `ink` (page), `surface` (panels), `raised`, `hairline`, `subtle` (decoration only, ~3.4:1 — never text), `muted` (secondary text), `fg` (body text, often `text-fg/85`).
- Cobalt (structure + interaction): `cobalt` (`#0A68EF`, fills only — ~4:1 on ink, never small text; white on it ~5:1), `cobalt-deep` (pressed/hover), `navy` (tinted cards, AI block), `link` (links, focus ring, active nav, icons), `link-soft` (pill and outline-button text).
- Signal (thin accent, never a large fill): `signal` / `signal-hover` / `signal-pressed` for the `.btn-signal` outline CTA (Resumé, chat send), section-heading ticks, the active nav underline, the current-role timeline node, live dots, text selection and the cursor field's core. If text ever sits on a solid signal fill, it must be `text-ink`.

Reusable `@layer components` classes: `.panel` (translucent section panel + cobalt glow), `.card` (blue-tinted card inside a panel), `.btn-outline` (glowing outline button, brighter on hover), `.btn-signal` (signal-orange outline CTA), `.btn-cobalt` (solid cobalt, e.g. Visit), `.pill` (glowing tech tag), `.eyebrow` (mono uppercase label) and `.heading-glow` (soft text-shadow). Hovers change border/background/glow or nudge an arrow; no `scale-*` hovers. The nav is translucent (`bg-ink/70 backdrop-blur-lg`). Fonts via `next/font`: Sora (`font-display`), Manrope (`font-body`), JetBrains Mono (`font-mono`). The `cn()` helper (`app/lib/cn.ts`, clsx + tailwind-merge) composes conditional classes.

**Cursor field:** `CursorField` (mounted in `app/layout.tsx`) is a fixed, full-viewport layer behind the page: a static CSS dot grid (`.field-dots`, mask-tinted, no gradient) plus, only when `(pointer: fine) and (prefers-reduced-motion: no-preference) and (min-width: 768px)` matches, a 2D canvas that turns dots near the cursor into "iron filing" needles along a dipole field following pointer direction. It is off over anything matching `[data-field-block], header, [role="dialog"], a, button, input, textarea`, ignores touch, sizes to `clientWidth` (so it lines up with the CSS dots), caps DPR at 2, stops its rAF loop when the field settles or the tab is hidden, and is SSR-safe (decides on the client). Keep `GRID` in the component in sync with the 24px tile in `.field-dots`.

### Testing

Tests use Jest (`next/jest` preset) + React Testing Library with `jest-environment-jsdom`. `jest.setup.ts` stubs `IntersectionObserver`, `matchMedia`, and `Element.scrollTo` (needed by motion and the chat panel). jsdom has no canvas: `__tests__/CursorField.test.tsx` mocks `matchMedia`, `getContext` and `requestAnimationFrame` to exercise the effect. Coverage is collected on every test run (output to `/coverage`). When asserting on AnimatePresence exit, use `waitForElementToBeRemoved`.
