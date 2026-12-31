# Abdur Rahman Ohi

I earned my BSc in Computer Science and Engineering at BRAC University, where I’m now pursuing my MSc.

I learn best by building something I can use. Writing research papers led me to develop LaTeXuno, and working with Bengali documents inspired BanglaLens. I also enjoy troubleshooting software and exploring machine learning through my coursework.

**I’m looking for internships, trainee positions and entry level roles** in software development, technical support and related fields. I’d like to contribute to a team where I can learn from experienced colleagues and take on more responsibility as I grow.

[Portfolio](https://ohi07.github.io/) · [CV](https://ohi07.github.io/Abdur-Rahman-Ohi-CV.pdf) · [LinkedIn](https://www.linkedin.com/in/abdur-rahman-ohi) · [Email](mailto:arohi.raj6203@gmail.com)

## Featured project · [LaTeXuno](https://github.com/ohi07/LaTeXuno)

I maintain a local editor for writing papers, managing BibTeX references and previewing PDFs. The editor can flag missing characters even when compilation succeeds.

I’m particularly interested in multilingual publishing. LaTeXuno Doctor helps writers check their compiler and diagnose missing Bengali, Arabic and Devanagari characters. [See the workspace](https://ohi07.github.io/projects/LaTeXuno/)

## Selected software

**[BanglaLens](https://github.com/ohi07/BanglaLens)**

I built an offline reader for Bengali and English scans. It extracts tables and can find both 425 and ৪২৫ while preserving the original text.

**[SimuCity](https://github.com/ohi07/SimuCity)**

I compared five traffic signal strategies across 15 simulations in Dhaka. I also built a [street closure map](https://simucity.vercel.app/) that lets users close roads and trace alternative routes.

## MSc course research

I have worked on three course studies at BRAC University. I plan to begin my MSc thesis soon.

**[CSE752 · Knowledge distillation](https://ohi07.github.io/research/crad-kd/)**

I compared how well smaller vision models learned from a larger model. In our study with one random seed, CRAD-KD reduced calibration error across four settings. Standard distillation achieved higher accuracy on both imbalanced datasets.

**[CSE791 · Retail product recognition](https://ohi07.github.io/research/retail/)**

I independently evaluated three training policies on 54 test images across three seeds. Under severe blur, targeted augmentation improved accuracy by **8.02 percentage points** over generic augmentation. Basic training performed best on clear photos.

**[CSE772 · PrivacyLens](https://github.com/ohi07/PrivacyLens)**

I helped compare 54 Google Play disclosures with five apps’ privacy policies. We found 39 matching descriptions, seven ambiguous entries and eight without a specific explanation. We assessed the documents only.

## Undergraduate research

**[BSc thesis · Continual adaptation of vision models](https://ohi07.github.io/research/umctta/)**

I coauthored a study combining CLIP and DINOv2. When two image distortions occurred together, the frozen model reached 81.74% accuracy. Updating at a fixed rate reduced accuracy to 40.60%. Learning a rate for each layer recovered accuracy to 81.73% in the same experiment.

**[CSE425 · Music generation](https://github.com/ohi07/UNN-for-Multi-Genre-Music-Generation)**

I explored how neural networks learn musical patterns from MIDI sequences. The project compared LSTM and variational autoencoders with a Transformer decoder and used human ratings to guide further training.

## Other research and experiments

**[Obesity analysis](https://github.com/ohi07/Obesity-Analysis)** · I explored correlations between lifestyle variables and obesity categories and used a Random Forest classifier to rank features.

**[ModelForge](https://github.com/ohi07/ModelForge)** · I measured how model compression affects accuracy and speed. The smaller ONNX model used 66% less space but ran more slowly in one CPU benchmark.

**[Hyper-Kvasir](https://ohi07.github.io/#endoscopy)** · I’m comparing masked reconstruction and contrastive learning on endoscopy images, separately and together.

## Game development and systems

[Shooting Arena](https://github.com/ohi07/Shooting-Arena) was my first Python game. I worked with PyOpenGL and GLUT on movement, collisions and computer opponents. In [Shooting Arena 2.0](https://github.com/ohi07/Shooting-Arena-2.0), I refined enemy movement, controls and camera behavior.

I founded [VAY Tech & Lounge](https://vaytechlounge.github.io/). I maintain [VAY Engine](https://github.com/vaytechlounge/VAY-Engine), a game editor written in Rust, and built a terminal monitor and job cancellation for [VAY Compute](https://github.com/vaytechlounge/VAY-Compute).

I also built a [SQL engine in Rust](https://github.com/ohi07/QueryForgeDB) and a [code analysis tool](https://github.com/ohi07/CodeAtlas) that traces dependencies from a changed file to its callers and tests.

[All projects](https://ohi07.github.io/#projects) · [Technical notes](https://ohi07.github.io/#writing)

## Local development

Use Node.js 22 or 24. Run `npm ci` followed by `npm run dev`. Open http://localhost:3000.

Run `npm run build` for the static export in `out/`, then `node verify.mjs` to check local links, assets and the CV. GitHub Actions publishes this directory to GitHub Pages on pushes to main.

Edit projects, notes and chart data in `app/data.ts`. The CV in `public/` is a public edition without phone or student number.

The editable public CV is in `docs/public-cv.tex`. Compile twice with XeLaTeX and Lato, check both pages, then copy the PDF to `public/Abdur-Rahman-Ohi-CV.pdf`.
