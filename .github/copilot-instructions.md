# BeautyStudio project instructions

## Project overview

- This is a vanilla TypeScript/Vite single-page website for a premium beauty salon.
- Do not introduce React, Vue, Svelte, Tailwind, Sass, or another UI framework without an explicit request.
- Preserve the existing Ukrainian-facing content and use Ukrainian for visible UI copy unless the task explicitly requests another language.
- Read `CONCEPT.md` before changing visual design and `README.md` before changing project structure or workflows.

## Architecture

- The Vite root is `src/`; static assets belong in `public/` and are served as `/images/...`.
- Keep application bootstrapping and shared UI in `src/main.ts`.
- Keep route-specific behavior in `src/pages/<route>.ts`.
- Register routes in `loadPageModule()` in `src/main.ts` and export `render<...>Page()` plus `init<...>Page()` from each page module.
- Use dynamic imports for page modules.
- Use the `App` instance on `window.app` for shared title, header, modal, toast, and scroll-reveal behavior.
- Preserve SPA-style navigation and cleanly replace/initialize page DOM when a route changes.
- Do not edit generated `dist/` output or `node_modules/`.

## TypeScript conventions

- Keep strict TypeScript enabled and preserve explicit, accurate types.
- Follow existing interfaces and module patterns; prefer discriminated unions and typed data structures for page data.
- Use `import type` for type-only imports.
- Use DOM APIs and `HTMLElement`/`HTMLButtonElement` types rather than ad-hoc `any`.
- Guard nullable DOM lookups and avoid assumptions that an element exists.
- Keep event setup idempotent and rebind page listeners after replacing page DOM.
- Remove or replace dead/demo behavior only when explicitly implementing the real feature.

## Visual system

- Treat `src/styles/tokens.css` as the source of truth for colors, typography, spacing, radii, shadows, easing, durations, and breakpoints.
- Use existing design tokens instead of introducing raw hex colors or duplicate spacing/type values.
- Keep the warm parchment, graphite, stone, and living-gold palette described in `CONCEPT.md`.
- Use Fraunces for display/headings, IBM Plex Sans for UI/body text, and JetBrains Mono only where monospace/tabular presentation fits.
- Prefer existing utility and component classes before creating new CSS.
- Preserve the asymmetrical, spacious editorial composition and 3:2, 4:3, or 1:1 media proportions.
- Do not add gradients to section backgrounds, decorative box shadows, stretch-equalized cards, library icons, or purely decorative emojis.
- Use custom inline SVG icons with stroke-based styling.
- Place shared styles in `src/styles/` and import page-specific styles through the existing stylesheet entry point when needed.
- For CSS nesting and compatibility, use the established PostCSS setup and modern nested CSS syntax.

## Accessibility and motion

- Use semantic elements: `header`, `nav`, `main`, `section`, `article`, and `footer` where appropriate.
- Preserve skip navigation and visible focus styles.
- Every interactive control must support keyboard use and have a clear accessible name.
- Use ARIA only when native HTML is insufficient; update `aria-expanded`, `aria-hidden`, `aria-selected`, and `aria-current` alongside state changes.
- Maintain text contrast at least 4.5:1 and UI contrast at least 3:1.
- Use existing `prefers-reduced-motion` behavior and the motion/transition tokens.
- Scroll reveals and parallax must remain disabled for `prefers-reduced-motion: reduce`.
- Images must include meaningful Ukrainian `alt` text or `alt=""` when decorative, plus appropriate dimensions and loading strategy.

## Assets and content

- Reuse existing WebP assets under `public/images/`.
- Do not replace verified assets or invent real person, salon, price, credential, or booking information.
- Preserve placeholders and visibly demo-only behavior unless the task explicitly says to implement production data or replace them.
- Use `/images/<file>` paths for public assets.
- Do not add remote font or image dependencies unless the task requires them.

## Implementation workflow

- Make focused changes and preserve existing behavior outside the requested scope.
- Inspect relevant TypeScript and CSS modules before editing; reuse existing helpers, components, and data patterns.
- Update `main.ts` route registration whenever adding a routable page.
- Add or update tests only when the repository gains a test setup or a testable behavior change warrants a small existing test.
- Run `npm run build` after implementation changes.
- Run `npm run lint` for TypeScript/CSS source validation.
- Use `npm run format` only when formatting changed source files is appropriate, then verify with `npm run check`.
- For a small fix, at minimum run `npm run build` and `npm run lint`; use `npm run dev` only when browser/interaction verification is needed.
- When verification is complete, report the exact commands run and any known remaining issues.
