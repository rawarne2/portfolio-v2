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

`app/page.tsx` manages the active section state with an `IntersectionObserver` (single `0.1` threshold). Section refs are created from the `sections` array in `schema.ts` and passed to each section component. The fixed `NavBar` receives `activeSection` and `handleHeaderClick` props; the active tab indicator slides via a motion `layoutId`. The URL hash updates on scroll without triggering a page reload (`router.push` with `scroll: false`).

### Component Pattern

Every portfolio section wraps its content in `SectionShell` (owns the anchor `id`, `scroll-mt`, numbered gradient heading, glass panel, and `whileInView` reveal). Each section component receives a `sectionRef: React.RefObject<HTMLDivElement>` prop forwarded to `SectionShell` for the IntersectionObserver. Shared atoms: `TechPill` (glowing tech tag), `ProjectCard` (featured + grid variants), `DeepDiveCard` (expandable architecture/specs panel for projects with a `deepDive` field in data.json), `Timeline` (custom Experience timeline).

### AI Chatbot

`app/components/chat/ChatWidget.tsx` (mounted in `app/layout.tsx`) renders a floating action button + sliding chat panel, using `useChat` from `@ai-sdk/react` with `DefaultChatTransport`. The backend is `app/api/chat/route.ts`: AI SDK v6 `streamText` with the model string `google/gemini-2.5-flash` routed through the **Vercel AI Gateway** (no provider package). The system prompt is assembled in `app/lib/chat-context.ts` from `validatedData` plus extra personal facts in `app/lib/chat-facts.ts` (server-only, not publicly served).

**Env:** local dev needs `AI_GATEWAY_API_KEY` in `.env.local`; on Vercel deployments OIDC auth is automatic.

### Key Libraries

- **motion** (`motion/react`) — section reveals, nav underline, deep-dive expansion, chat panel transitions
- **lucide-react** — UI icons (v1+, no brand icons)
- **react-icons** (`react-icons/si`) — brand icons only (GitHub, LinkedIn, Medium)
- **zod** — runtime validation of `data.json`
- **ai / @ai-sdk/react** — chatbot streaming (AI SDK v6)
- **@vercel/analytics** — injected in `app/layout.tsx`

### Styling

Tailwind CSS with a single dark **"Blue Aurora"** theme: true-black base (`#02040A`) with drifting blue/cobalt/cyan aurora gradients (`AuroraBackground` + keyframes in `app/styles/globals.css` — gradients with alpha falloff, transform-only animation, `prefers-reduced-motion` guarded). Reusable `@layer components` classes: `.glass-panel` (frosted card) and `.gradient-text` (blue→cyan heading). Fonts via `next/font`: Sora (`font-display`), Manrope (`font-body`), JetBrains Mono (`font-mono`). The `cn()` helper (`app/lib/cn.ts`, clsx + tailwind-merge) composes conditional classes.

### Testing

Tests use Jest (`next/jest` preset) + React Testing Library with `jest-environment-jsdom`. `jest.setup.ts` stubs `IntersectionObserver`, `matchMedia`, and `Element.scrollTo` (needed by motion and the chat panel). Coverage is collected on every test run (output to `/coverage`). When asserting on AnimatePresence exit, use `waitForElementToBeRemoved`.
