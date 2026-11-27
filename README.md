# PortfoliAI

**Design. Create. Download. Own.** A browser-based website builder that stores editable projects locally and exports independent static websites.

## Run locally

```sh
npm ci
npm start
```

Open the local URL printed by Angular CLI. Routes use the URL hash so they work on GitHub Pages without server rewrite rules.

## Current capabilities

- Landing page, local dashboard, and ten structured starter templates.
- Three-panel editor with section selection, insertion, drag-and-drop ordering, duplicate/delete, undo/redo, editable page content, theme colors, mobile/tablet/desktop canvas sizing, and multi-page projects.
- IndexedDB project storage with browser storage fallback and debounced save status.
- Editable project JSON import/export, separate from standalone website ZIP export.
- Standalone HTML, CSS, responsive CSS, JavaScript, README, and uploaded local image assets in website ZIPs.
- Optional Gemini key in memory only, model discovery, and review-before-apply section copy suggestions.

## GitHub Pages deployment

Push to `main` and enable **Settings → Pages → GitHub Actions**. The workflow builds with the repository subpath as the Angular base URL and publishes `dist/portfoliai`.

## Export formats

- **Project JSON** is a PortfoliAI document that can be imported for continued editing.
- **Website ZIP** contains files for a static website and does not need Angular or PortfoliAI at runtime.

## Notes

Core editing and exporting work without an account, backend, or API key. Gemini requests go directly from the browser to Google using the key supplied by the user. Uploaded images are kept in the local project and copied into `assets/images` on website export.
