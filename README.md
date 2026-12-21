# Abdur Rahman Ohi

[Portfolio](https://ohi07.github.io/) · Software projects, computer vision research and technical notes.

## Local development

Use Node.js 22 or 24. Run `npm ci` followed by `npm run dev`. Open http://localhost:3000.

Run `npm run build` for the static export in `out/`. GitHub Actions publishes this directory to GitHub Pages on pushes to main.

Edit projects, notes and chart data in `app/data.ts`. The CV in `public/` is a public edition without phone or student number.

The editable public CV is in `docs/public-cv.tex`. Compile twice with XeLaTeX and Lato, check both pages, then copy the PDF to `public/Abdur-Rahman-Ohi-CV.pdf`.
