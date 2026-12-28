# Kevin Tu

Academic portfolio at https://kevinjtu.github.io/.

## Design

A compact academic layout inspired by Chelsea Finn’s homepage, with serif typography, teal links, orange section headings, a biography beside the portrait, and simple stacked content sections. The introduction centers Kevin’s goals of accessible precision medicine and decarbonizing healthcare and science.

## Editing

- `index.html`: introduction, research themes, section structure, and contact links.
- `styles.css`: responsive layout, typography, light/dark themes, and print styles.
- `app.js`: publication search, research-area filtering, selected/all views, details, talk filtering, photo lightbox, and saved theme preference.
- `data.js`: existing CV-derived records. Update publication statuses and dates here when they change.
- `assets/`: supplied portrait, personal photos, and publication figures. Credits are in `SOURCES.md`.

No framework, package install, external font service, or build step is required. GitHub Pages serves `master` at the repository root. Existing legacy assets and CV links are retained.

## Accessible interactions

Native disclosures and a native modal dialog support keyboard navigation. The photo viewer supports Escape and left/right arrow keys. Search results announce their count; filters can be reset from the empty state. Reduced-motion preferences disable smooth scrolling.

## Validation

The December 2026 redesign was checked for JavaScript syntax and local asset references. Browser checks covered publication search, empty states, topic filters, selected/all views, citation expansion, the photo viewer, Escape dismissal, and theme switching. A narrow iframe preview is used for mobile layout review only and is not deployed.
