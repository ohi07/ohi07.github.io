export const email = "arohi.raj6203@gmail.com";
export const github = "https://github.com/ohi07";
export const linkedin = "https://www.linkedin.com/in/abdur-rahman-ohi";
export const cv = "/Abdur-Rahman-Ohi-CV.pdf";
export const study = github + "/CSE791-Retail-Robustness";
export const course = github + "/CSE752-CRAD-KD-Course";
// Top-1 accuracy and expected calibration error (%), course report, Table II.
export const distillation = [
  {
    label: "IR50",
    name: "CIFAR-100 · IR50",
    standard: [44.36, 34.6],
    crad: [41.85, 24.2],
  },
  {
    label: "IR100",
    name: "CIFAR-100 · IR100",
    standard: [37.37, 39.0],
    crad: [35.42, 28.8],
  },
  {
    label: "CIFAR-100",
    name: "CIFAR-100 · Balanced",
    standard: [75.36, 13.84],
    crad: [75.52, 5.62],
  },
  {
    label: "CIFAR-10",
    name: "CIFAR-10 · Balanced",
    standard: [93.13, 5.44],
    crad: [92.96, 3.22],
  },
];
// Final held-out evaluation, not the historical validation runs.
export const metrics = [
  { label: "Severe blur", values: [71.6, 77.16, 85.19] },
  { label: "Low light", values: [91.98, 88.89, 92.59] },
  { label: "Occlusion", values: [83.95, 87.04, 87.65] },
  { label: "Clean", values: [94.44, 88.27, 90.12] },
];
export const vay = "https://github.com/vaytechlounge";
export const repository = (slug: string) =>
  (["VAY-Compute", "VAY-Monitor", "VAY-Desk", "VAY-Drive"].includes(slug)
    ? vay
    : github) +
  "/" +
  slug;
export const projects = [
  {
    slug: "LaTeXuno",
    title: "LaTeXuno",
    category: "Web",
    stack: ["Python", "LaTeX", "JavaScript"],
    intro:
      "Write a paper, manage BibTeX references and catch missing characters before sharing a PDF.",
    detail: [
      "A LaTeX build can succeed even when a Bengali word disappears from the PDF. That is a particularly frustrating way to discover that a font is missing a character.",
      "LaTeXuno Doctor can build a one-page test file independently of the project. Its optional glyph check looks for missing characters, with guidance for Bengali, Arabic and Devanagari. The final visual check still matters, especially for letters that change shape when joined.",
      "Recent changes on the main branch explain what to do when a citation list is empty and prevent a new figure from overwriting an existing image with the same filename. LaTeXuno is still in alpha.",
    ],
  },
  {
    slug: "BanglaLens",
    title: "BanglaLens",
    category: "ML",
    stack: ["Tesseract", "FastAPI", "React"],
    intro:
      "Search Bengali and English scans, check extracted tables and mask sensitive text offline.",
    detail: [
      "A search for 425 can miss a receipt that says ৪২৫. BanglaLens lets you match both forms with one query. You can turn that option off when the exact spelling of an identifier matters.",
      "The reader ranks exact matches first and labels partial or equivalent-digit matches. It counts matching lines and highlights the relevant part of the scan. A whole-word search for কো skips কোল. The search comparison leaves the original OCR text intact when copied or exported to TXT and JSON.",
      "I use fictional invoices and forms to test search and table extraction. The reader also masks likely contact details, but a missed character can leave sensitive text visible. You can inspect each page and draw extra masks before exporting a searchable PDF.",
    ],
  },
  {
    slug: "SimuCity",
    title: "SimuCity",
    demo: "https://simucity.vercel.app/",
    category: "Tools",
    stack: ["SUMO", "Python", "React"],
    intro:
      "Close a street on a map, trace a detour or compare five traffic signal controllers in Dhaka.",
    detail: [
      "In the browser lab, pick a neighborhood, select two points and close one or more roads. The map traces the shortest remaining route within the selected area. You can download the scenario with the road geometry and distances.",
      "What happens to a signal plan when a road closes and an ambulance needs to get through? SimuCity replays those events on a small street network from OpenStreetMap. The dashboard and the command-line experiments use the same SUMO simulation.",
      "I compared fixed timing, adaptive rules and three learned controllers. Each faced the same traffic requests across three seeds. Adaptive rules had the lowest mean delay at 42.43 seconds per request. Fixed signals completed the most trips, averaging 187.3 per run.",
      "The two measures answer different questions. Delay includes vehicles still waiting to enter the network. Completed trips count only those that reach their destination. These 15 short simulations describe one scenario, and the learned controllers trained without incidents.",
    ],
  },
  {
    slug: "ModelForge",
    title: "ModelForge",
    category: "ML",
    stack: ["PyTorch", "ONNX", "Python"],
    intro:
      "Measure what changes in file size, accuracy and inference time when you compress a classifier.",
    detail: [
      "On 360 held-out handwritten digits, the full-precision ONNX model and its INT8 version both reached 97.22% accuracy. Quantization cut the file from 73.67 KiB to 24.82 KiB. Median inference time went up from 8.10 to 11.58 microseconds.",
      "That result came from one CPU thread, one image per batch and 200 timed batches after 20 warm-ups. I built ModelForge to keep those settings beside the results so someone choosing a model can repeat the comparison on their own hardware.",
      "The dashboard also compares pruning and distillation. Each experiment saves the model files, a CSV table and a JSON report with layer shapes and parameter counts.",
    ],
  },
  {
    slug: "ReproLab",
    title: "ReproLab",
    category: "Tools",
    stack: ["PyTorch", "PostgreSQL", "Plotly"],
    intro:
      "Plan training runs across random seeds, resume from checkpoints and export comparison tables.",
    detail: [
      "Suppose a baseline finishes three training runs and a new method finishes two. Comparing their averages can mix the effect of the method with the choice of random seed. ReproLab pairs runs by seed for each metric and records which pairs contributed.",
      "The dashboard keeps the training environment, checkpoints and metric history together. If a run stops, training can resume from a saved epoch under the same run ID. A recovery test compares the resulting weights with an uninterrupted run.",
      "The bundled Hyper-Kvasir dashboard uses synthetic data to demonstrate the workflow. Real experiments appear separately, with a count of completed seeds beside each summary.",
    ],
  },
  {
    slug: "DataLens",
    title: "DataLens",
    category: "Web",
    stack: ["JavaScript", "Vite", "Canvas"],
    demo: "https://datalens-opal.vercel.app/",
    intro: "Explore a spreadsheet right in your browser, with no file upload.",
    detail: [
      "A single duplicate sale can inflate a total. A blank cell can quietly change an average. I built DataLens to make both visible before someone starts analyzing a spreadsheet.",
      "Open the sample data and remove duplicates. Ten sales records become nine. Hide incomplete rows and eight remain. The histogram and summary update as you filter, so you can see the effect of each decision before exporting a CSV.",
    ],
  },
  {
    slug: "ResearchVault",
    title: "ResearchVault",
    category: "Tools",
    stack: ["PostgreSQL", "Ollama", "React"],
    intro:
      "Search your papers and follow an answer back to the original PDF page.",
    detail: [
      "A search result is useful to me only if I can check the passage in context. ResearchVault stores page references alongside text from a personal collection of research papers.",
      "The workspace supports keyword search and optional local embeddings. A reader can narrow a query to one paper, inspect matching passages, open the source page and save notes. The React and Streamlit interfaces share a PostgreSQL database.",
      "In version 0.5, I can follow a citation from one paper to another in my library. The graph uses Crossref reference DOIs, so a missing edge can simply mean a paper lacks reference metadata.",
    ],
  },
  {
    slug: "RetailVision",
    title: "RetailVision",
    category: "ML",
    stack: ["PyTorch", "YOLO", "FAISS"],
    intro: "Turn one photo of packaged products into a basket you can review.",
    detail: [
      "Two products can share a logo and differ only in the small print. In a checkout prototype, I wanted a person to be able to spot that mistake before it changes the total.",
      "YOLO locates each package. A ResNet-50 encoder maps each crop to a vector, and FAISS finds similar catalog photos. The interface connects each detection to an editable basket row. In the sample basket, confirming the tea changes the subtotal from ৳40 to ৳125. Real scans need model weights and a product gallery.",
    ],
  },
  {
    slug: "PacketGaze",
    title: "PacketGaze",
    category: "ML",
    stack: ["Python", "ONNX", "React"],
    intro:
      "Explore network anomalies and see how many alerts a threshold produces.",
    detail: [
      "A high anomaly score raises a question. Which part of the flow was unusual? PacketGaze shows the three features with the largest reconstruction errors for a selected flow.",
      "A residual autoencoder learns from benign traffic. The console lets you preview precision, recall and false positives before changing the threshold. The bundled demo replays synthetic telemetry. Separate reports cover evaluations on real network datasets.",
    ],
  },
  {
    slug: "VAY-Monitor",
    title: "VAY Monitor",
    category: "Tools",
    stack: ["Python", "WebSockets", "SQLite"],
    intro: "Follow CPU, memory and GPU usage while a workload runs.",
    detail: [
      "A brief spike in memory can be gone by the time you open a process list. VAY Monitor keeps a local history to show how the machine behaved over the last minute, 15 minutes or day.",
      "Python collects system metrics with psutil and streams them to a React dashboard. Supported NVIDIA devices also expose GPU temperature and memory usage. Threshold notifications and CSV exports make it easier to compare runs.",
    ],
  },
];
export const posts = [
  {
    slug: "privacy-labels",
    title: "What does a missing privacy disclosure tell us?",
    topic: "Android privacy",
    tag: "Research note",
    body: [
      "ShareKaro’s Google Play label lists approximate and precise location. Its privacy policy mentions network type and device identifiers. Would you count those passages as an explanation of location collection?",
      "Our BRAC University team faced that question while reviewing five apps from Bangladesh’s Top Free chart on 17 December 2026. We treated each type of data an app said it collected or shared as one entry. Then we looked for a passage that described the same practice.",
      "Of 54 entries, 39 had a matching description. Seven were ambiguous. For eight, including the two location entries, we couldn’t locate a specific explanation. Six of those eight came from ShareKaro.",
      "The distinction matters. A missing description tells a reader where the documents leave a question open. An explicit contradiction would require a policy to deny the same practice under the same conditions. We found no such denial. Determining what the apps actually transmitted would require a separate study of their behavior.",
    ],
    link: github + "/PrivacyLens",
    action: "Read the report and review decisions",
  },
  {
    slug: "duplicate-images",
    title: "What a duplicate image can hide",
    topic: "Computer vision",
    tag: "Research note",
    body: [
      "Before training a classifier, ask what counts as a new example. If the same photo appears in the training and validation sets under different filenames, a model can recognize the picture without learning what distinguishes the product.",
      "I began my retail study with 734 images across 11 product labels. A comparison of decoded pixels revealed ten groups of identical images. Some crossed labels, which raised a harder question about the identity of the product.",
      "I excluded two ambiguous classes, leaving 586 images across nine products. The initial split had 427 training, 105 validation and 54 test images. A stricter check removed 28 more development images before the final evaluation. The 54 test images stayed the same.",
      "That check catches identical pixels. It can still miss a resized copy or another frame of the same scene. My next check would be to group visually similar images, inspect them side by side and keep photographs from the same capture session together.",
    ],
    link: "/research/retail/",
    action: "Read the final results",
  },
  {
    slug: "alert-thresholds",
    title: "When a better ranking produces worse alerts",
    topic: "Machine learning",
    tag: "Engineering note",
    body: [
      "Imagine reviewing ten flagged network flows every hour. You care which flows rise to the top, but you also care how many cross the line that triggers a notification. Those are two different questions.",
      "In PacketGaze, I use reconstruction error as an anomaly score. Ranking quality tells me how well that score orders suspicious and benign flows. The threshold turns the ranking into a decision.",
      "In one UNSW-NB15 evaluation, denoising improved the ranking but reduced F1 at the default cutoff. A model can shift its entire score distribution even as the ordering improves, so reusing a cutoff can give a very different alert volume.",
      "I compare precision, recall and false positives at several calibration percentiles. That makes it possible to choose a threshold on calibration data before judging the result on a separate holdout.",
    ],
    link: github + "/PacketGaze/tree/main/docs/v0.3",
    action: "Explore the evaluation",
  },
];

export const thesisTitle =
  "Unified Meta-Learning Framework for Continual Test-Time Adaptation of Multi-Modal Vision Foundation Models Under Compound Distribution Shifts";
export const thesisPath = "/research/umctta/";
// UMCTTA undergraduate thesis, Tables 5.1–5.4. Percent accuracy, one seed.
export const thesisMethods = [
  "No adaptation",
  "Fixed-rate adaptation",
  "Meta-learned rates",
];
export const results = [
  {
    label: "Compound",
    name: "CIFAR-10-C · Compound shifts",
    values: [81.74, 40.6, 81.73],
    note: "Mean across six pairs of image corruptions.",
  },
  {
    label: "Continual",
    name: "CIFAR-10-C · Continual stream",
    values: [90.66, 10.87, 90.66],
    note: "Corruptions changed in sequence without a model reset.",
  },
  {
    label: "10 classes",
    name: "CIFAR-10-C · Standard",
    values: [89.15, 71.29, 89.15],
    note: "15 corruptions at five severity levels, one at a time.",
  },
  {
    label: "100 classes",
    name: "CIFAR-100-C · Standard",
    values: [71.92, 1.23, 71.92],
    note: "The same 75 conditions with 100 classes instead of 10.",
  },
];
export const archive = [
  {
    title: "CodeAtlas",
    repo: "CodeAtlas",
    category: "Tools",
    description:
      "Trace dependencies from a changed file to its callers and tests across Python, JavaScript and TypeScript, without running the project.",
  },
  {
    title: "QueryForgeDB",
    repo: "QueryForgeDB",
    category: "Tools",
    description:
      "A small Rust database engine with a SQL parser, table operations and explicit snapshots you can save and restore.",
  },
  {
    title: "VAY Compute",
    repo: "VAY-Compute",
    category: "Tools",
    description:
      "A Python coordinator distributes jobs to worker machines over HTTP and keeps a persistent SQLite queue.",
  },
  {
    title: "BanglaFive",
    repo: "BanglaFive",
    category: "Tools",
    description:
      "A five-word Bangla vocabulary quiz for the terminal. Each Python session shuffles the choices and reviews missed words.",
  },
  {
    title: "PrivacyLens",
    repo: "PrivacyLens",
    category: "Tools",
    description:
      "A BRAC University team study comparing 54 Google Play Data Safety entries with five apps’ privacy policies. A Python script reproduces the tables from saved review decisions.",
  },
  {
    title: "Admeme",
    repo: "Admeme",
    category: "Tools",
    description:
      "A Python Discord bot for moderation, voice activity and leveling. Each server chooses its own rules, rewards and log channels through slash commands.",
  },
  {
    title: "Admeme for Fluxer",
    repo: "Admeme-Fluxer",
    category: "Tools",
    description:
      "An early Python bot for Fluxer with role rewards and a staff warning log. Offline tests simulate events and API calls. Live server testing is still pending.",
  },
  {
    title: "RustJourney",
    repo: "RustJourney",
    category: "Tools",
    description:
      "My Rust learning log, starting with small programs and exercises on language fundamentals.",
  },
  {
    title: "ChampSearch",
    repo: "ChampSearch",
    category: "ML",
    description:
      "A PDF search engine that combines keyword, vector, visual and graph retrieval, then checks whether the cited passages support each claim.",
  },
  {
    title: "VAY Desk",
    repo: "VAY-Desk",
    category: "Tools",
    description:
      "An IT helpdesk with staff tickets and an equipment register, built with FastAPI, React and PostgreSQL.",
  },
  {
    title: "VAY Drive",
    repo: "VAY-Drive",
    category: "Tools",
    description:
      "A self-hosted file manager with separate member drives, folder organization and trash recovery. Files live in MinIO and metadata in PostgreSQL.",
  },
  {
    title: "ClipForge",
    repo: "ClipForge",
    category: "Tools",
    description:
      "A Streamlit prototype for previewing short video clips, editing titles and descriptions, and approving clips for publication.",
  },
  {
    title: "GoGig",
    repo: "GoGig",
    category: "Web",
    demo: "https://gogig-marketplace.vercel.app/",
    description:
      "A freelance marketplace with bidding, order tracking, community discussions and support queues. The public alpha uses simulated payments.",
  },
  {
    title: "CSE425 music generation",
    repo: "UNN-for-Multi-Genre-Music-Generation",
    category: "ML",
    description:
      "An undergraduate course study comparing recurrent autoencoders, variational models and a Transformer decoder on MIDI sequences.",
  },
  {
    title: "WTCflix",
    repo: "WTCflix",
    category: "Web",
    description:
      "A React interface for browsing films and TV shows, searching titles and asking for recommendations.",
  },
  {
    title: "WTCmart",
    repo: "WTCmart",
    category: "Web",
    description:
      "A responsive storefront for finding products, reviewing prices and managing a shopping cart.",
  },
  {
    title: "BRACU Placement Hub",
    category: "Web",
    description:
      "A university placement portal for managing student profiles, posting vacancies and tracking applications.",
  },
  {
    title: "Food Delivery",
    repo: "FoodDelivery",
    category: "Web",
    description:
      "A Django ordering system with a menu, cart, order tracking and administrative tools backed by a relational database.",
  },
  {
    title: "Obesity analysis",
    repo: "Obesity-Analysis",
    category: "ML",
    description:
      "A Python study of associations between lifestyle variables and obesity categories, with correlation plots and feature rankings.",
  },
  {
    title: "Shooting Arena",
    repo: "Shooting-Arena",
    category: "Graphics",
    description:
      "My first Python game. I worked on a 3D practice arena with PyOpenGL and GLUT, including movement, collision detection and computer opponents.",
  },
  {
    title: "Shooting Arena 2.0",
    repo: "Shooting-Arena-2.0",
    category: "Graphics",
    description:
      "A 3D graphics project in Python, PyOpenGL and GLUT with interactive camera controls, animation and computer-controlled characters.",
  },
  {
    title: "Local Stream Clipper",
    repo: "LocalStreamClipper",
    category: "Tools",
    description:
      "A local video workflow that transcribes speech with faster-whisper and renders vertical clips with FFmpeg.",
  },
];
