# Acme Analytics — Artic demo project

A realistic **landing page + dashboard** built with Vite, React 18, Tailwind CSS 3, and React Router. This is the reference project for demoing [Artic](https://github.com/JoelBerus/Artic) — you open this folder in Artic like you would in VS Code, and edit the running app visually.

- `/` — marketing landing (navbar, hero, feature cards, CTA, footer)
- `/dashboard` — analytics dashboard (sidebar, stat cards, bar chart, activity table)

```bash
npm install
npm run dev   # http://localhost:5173
```

> **Note:** this project is already "Artic-enabled" — `vite.config.ts` loads the `artic()` instrumentation plugin and `package.json` links `@artic/bridge` from a sibling [Artic](https://github.com/JoelBerus/Artic) checkout (`file:../Artic/packages/bridge`). Clone both repos side by side, or remove those two lines to run it standalone. This is exactly what Artic's *setup* step applies to any Vite project you open.

## Why this project shape

It deliberately exercises the cases a visual editor must handle:

- **Vite detection + Babel instrumentation** — stock `vite.config.ts`.
- **Tailwind write-back** including a custom `brand` palette in `tailwind.config.js` (tests `resolveConfig` token mapping).
- **Repeated components** — `StatCard` and `FeatureCard` render N times from data (→ "edit definition / create variant" flow).
- **Computed `className`** — `Sidebar` nav items (must degrade safely to read-only).
- **Inline `style`** — `RevenueChart` bar heights (universal fallback path).
- **Literal text** everywhere for text-editing flows.
