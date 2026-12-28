# CodeSnip Studio — Snippet Library & Live Web Playground

A sleek, zero-dependency, local-first developer notebook paired with a **CodePen-style live HTML/CSS/JS playground**.

## Features

- **Live Web Playground:** Split-pane HTML, CSS, and JavaScript editors with auto-run toggle, sandboxed live iframe preview, and `Tab` 2-space indentation.
- **Console Capture:** Captures `console.log`, `console.warn`, `console.error`, and runtime errors directly below the preview pane.
- **Starter Templates:** Switch between `Interactive Counter`, `Neon Glow Button`, `Glassmorphism Card`, and `Blank Canvas`.
- **Snippet Library:** Searchable code snippets with language/tag filtering (`HTML`, `CSS`, `JavaScript`, `Python`, `SQL`, `Bash`), favorites toggle, one-click copy, and direct **Load in Playground** button.
- **Themes & Backups:** Dark/Light mode toggle and JSON backup export/import stored locally in `localStorage`.

## How to Run

Open `index.html` directly in any modern browser — no build step, server, or external packages required.

## Files

- `index.html` — App shell, playground split pane, snippet library, and modal
- `styles.css` — Dark/light themes, editor layout, and console panel styles
- `app.js` — Sandboxed preview runner, console bridge, snippet CRUD, and `localStorage` persistence
