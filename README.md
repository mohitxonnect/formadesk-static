# FormaDesk — static marketing site

A responsive, editorial-style landing page for FormaDesk Pro, a fictional solid-wood standing desk brand. Built with semantic HTML, modern CSS, and vanilla JavaScript—no framework, build step, or runtime dependency.

## Project structure

```text
index.html
assets/
  mark.svg
styles/
  tokens.css
  layout.css
  components.css
scripts/
  configurator.js
  calculator.js
  ui.js
LIGHTHOUSE-CHECKLIST.md
```

## Run locally

Open `index.html` in a browser, or serve this folder with any static file server. For example:

```bash
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Interactions

- Choose a wood finish and desk width to update the product preview, live price, and lift capacity.
- Enter your height in centimetres or feet/inches to estimate sitting, standing, and monitor eye-level heights.
- Open the mobile navigation, expand FAQ items, and submit the email form for client-side validation and a confirmation toast.
- Reveal-on-scroll motion respects `prefers-reduced-motion`.

The early-access form is a front-end demonstration only. It validates in the browser and does not send or store email addresses. The hero photograph is loaded from Unsplash; the rest of the product preview is drawn with CSS.

## Quality checks

See [LIGHTHOUSE-CHECKLIST.md](./LIGHTHOUSE-CHECKLIST.md) for the manual release checklist.
