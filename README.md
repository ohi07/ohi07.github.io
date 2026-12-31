# Abdur Rahman Ohi

[Portfolio](https://ohi07.github.io/) · [Projects](https://ohi07.github.io/#projects) · [Technical notes](https://ohi07.github.io/#writing) · [Public CV](https://ohi07.github.io/Abdur-Rahman-Ohi-CV.pdf)

I study confidence and accuracy in computer vision at BRAC University. I also maintain [LaTeXuno](https://github.com/ohi07/LaTeXuno) and [BanglaLens](https://github.com/ohi07/BanglaLens).

## Research

- [CRAD-KD](https://ohi07.github.io/research/crad-kd/) compares accuracy and calibration across four CIFAR settings. The interactive table uses Table II of the [CSE752 course report](https://github.com/ohi07/CSE752-CRAD-KD-Course/blob/main/docs/CRAD-KD-IEEE.pdf).
- [Retail product recognition](https://ohi07.github.io/research/retail/) compares three training policies on [54 held-out images](https://github.com/ohi07/CSE791-Retail-Robustness/blob/main/docs/FINDINGS.md).
- [Undergraduate thesis](https://ohi07.github.io/research/umctta/) examines what happens when a vision model adapts to changing image conditions.

## Local development

Use Node.js 22 or 24. Run `npm ci` followed by `npm run dev`. Open http://localhost:3000.

Run `npm run build` for the static export in `out/`, then `node verify.mjs` to check local links, assets and the CV. GitHub Actions publishes this directory to GitHub Pages on pushes to main.

Edit projects, notes and chart data in `app/data.ts`. The CV in `public/` is a public edition without phone or student number.

The editable public CV is in `docs/public-cv.tex`. Compile twice with XeLaTeX and Lato, check both pages, then copy the PDF to `public/Abdur-Rahman-Ohi-CV.pdf`.
