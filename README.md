<p>
  <img src="./public/logo-full.svg" alt="ArchDoddle" height="56" />
</p>

**ArchDoddle** is a 100% client-side, local-first diagramming studio for **general architecture, conceptual mapping, business & sales workflows, decision trees, physical spaces, and software systems** — built for consultants who want to externalize ideas faster than PowerPoint, with zero servers, offline PWA install support, and native export to GitHub Pages, editable PowerPoint (`.pptx`), SVG, PNG, and portable JSON.

## Why HTML5 Canvas 2D + React + TypeScript?
- **60–120 FPS Vector Engine**: Custom HTML5 Canvas 2D renderer with HiDPI scaling, viewport-culled grids, rounded orthogonal Manhattan routing, curved Bezier edges, smart alignment guides, and instant zoom/pan.
- **Zero-Bridge Browser Exports**: Native client-side rendering to editable **PowerPoint (`.pptx`)** slides via `pptxgenjs`, standalone **SVG**, high-resolution **PNG** (1x/2x/3x + clipboard copy), and portable **`.archdoddle.json`** project files.
- **Conceptual & Multi-Domain Primitives**: Clean geometric building blocks (`Block / Concept`, `Store / Repository`, `Flow / Stage`, `External / Context`, `Person / Stakeholder`, `Decision Gate`, `Area / Zone / Room`, and hideable `Notes`) plus a user-customizable **Custom Box Library**.

## Key Features
- **Four Diagramming Modes**: Switch instantly in the Top Bar (`Concepts`, `Pipelines`, `CS Engineer`, `Spatial`), choose your mode when starting a new project, and rely on automatic persistence of your **last-selected mode**:
  - **Mental Concepts**: Ideas, mental models, hypotheses & strategy maps with default curved edges.
  - **Pipelines**: End-to-end flows across finance, DevOps, sales, hiring, and operations.
  - **CS Engineer**: Cloud, distributed systems, microservices, queues, and trust boundaries.
  - **Physical & Spatial**: Floorplans, functional rooms, campuses & circulation paths.
- **Custom Box Library (`L`)**: Includes mode-aligned stencil packs (**Mental Concepts**, **Pipelines**, **CS Engineer**, **Physical & Spatial**). Create, edit, categorize, save directly from any canvas shape, drag-and-drop onto the canvas, or export/import custom stencil packs as JSON.
- **Blank Arrow-Spawned Boxes**: Clicking a `+` port or pressing `Ctrl+Arrow` spawns a **clean blank box** ready for your own label — never cluttered with unwanted placeholder text.
- **Always Starts Fresh**: Opens directly onto a brand-new blank project (`Untitled Diagram`), keeping `localStorage` clean until you edit or save.
- **Multi-Project LocalStorage**: Auto-saves edited diagrams in browser `localStorage`. Open **Projects** (`Ctrl+O`) to switch projects, rename, duplicate, delete, load cross-domain starter templates, or import/backup `.archdoddle.json` files.
- **Install Locally (PWA & Offline)**: Ships with a Web App Manifest (`manifest.webmanifest`) and production Service Worker (`sw.js`) so you can install **ArchDoddle** locally and keep working offline.
- **Hideable Notes**: Attach callout notes directly to any element (`M`) or place standalone notes (`N`), collapse individual notes, or globally hide/show all notes (`P` or `Alt+N`). PowerPoint export supports placing notes cleanly into **Speaker Notes**.
- **16:9 Presentation Slide Frame**: Toggle `F` to display a 1280×720 slide guide while composing.
- **4 Executive Palettes**: `Executive Slate`, `Blueprint Navy`, `Warm Consulting`, and `Midnight Ops`.

## Power-User Workflows

### Keyboard-Only Flow
| Shortcut | Action |
|---|---|
| `Shift + S / D / Q / C / U / G / Z / T / N` | Drop shape or note at focal point immediately |
| `Ctrl + Arrow` | Spawn a blank connected box in that direction + start typing |
| `L` | Toggle Custom Box Library (`Sales`, `Physical`, `Decisions`, `Software`, custom packs) |
| `M` | Attach a hideable Note to selected element |
| `P` or `Alt + N` | Show / Hide all Notes |
| `Alt + 1..6` | Convert selected shape (`Block`, `Store`, `Flow`, `Context`, `Person`, `Decision`) |
| `Tab` / `Shift + Tab` | Cycle through visible elements |
| `Arrow` / `Shift + Arrow` | Nudge selected items (or pan canvas when nothing selected) |
| `Enter` / `F2` | Inline edit label/note |
| `Delete` / `Backspace` | Delete selected items & bound connectors |
| `Ctrl + K` or `/` | Open Command Palette (search commands, nodes, or Custom Boxes) |
| `Ctrl + O` / `Ctrl + E` | Open Projects Drawer / Export Modal |

### Mouse-Only Flow
- **Double-click empty canvas**: Drop a `Block` and edit its name immediately.
- **Hover `+` port circles**: Click to spawn a blank connected box, or drag to wire to any box or open space.
- **Drag from Custom Box Library**: Drop domain-specific presets straight onto any canvas coordinate.
- **Drag empty space**: Marquee selection (works inside zones/rooms too — zones grab on their header/border).
- **Right-click drag / Middle-drag**: Grab & pan canvas; short right-click opens full Context Menu.
- **Scroll wheel**: Smooth cursor-centered zoom.
- **Eraser tool (`X`)**: Sweep across items to delete cleanly in one undoable step.

## Local Development

```bash
npm install
npm run dev
```

Run checks & tests:
```bash
npm run typecheck
npm run test
npm run build
```

## Deploying to GitHub Pages

1. `vite.config.ts` uses `base: './'` so static assets and the PWA service worker resolve on both root domains and `/<repo>/` subpaths.
2. Push to `main` — the included `.github/workflows/deploy.yml` workflow builds `dist/` and deploys automatically via GitHub Actions Pages.
3. In your GitHub repository settings, set **Settings → Pages → Source** to **GitHub Actions**.

## License

ArchDoddle is open-source software licensed under the **MIT License** — see [LICENSE](./LICENSE) and [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) for third-party dependency attributions.
