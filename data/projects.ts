export type Accent = "cyan" | "violet" | "emerald" | "amber" | "lime";

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  year: string;
  featured: boolean;
  url: string;
  /** Short label shown at the top of the card */
  category: string;
  /** Call-to-action label for the card button */
  cta: string;
  /** Accent colour used for the card's glow and button */
  accent: Accent;
  /** Optional public source repository */
  repo?: string;
  /** Optional small picture shown in the card (16:9, from public/thumbs) */
  image?: string;
  /** Optional second link shown beside the main button */
  secondary?: { label: string; href: string };
};

export const projects: Project[] = [
  {
    slug: "trick-the-tiny-ai",
    image: "/thumbs/trick-the-tiny-ai.webp",
    title: "Trick the Tiny AI",
    tagline: "Can a very small model tell when not to use a tool?",
    description:
      "A playable replay of a pre-registered test: 160 held-out cases, five tools, and a 0.6-billion-parameter model in 4-bit and full precision. In 4-bit with three examples it makes the right call on 98% of clear requests but handles only 40% of requests with a missing detail correctly. Prompt, scoring and predictions were fixed before the run, and the page shows its own limits.",
    tags: ["Evaluation", "Tool Calling", "On-device AI", "Quantization", "GitHub Actions"],
    year: "2026",
    featured: true,
    url: "/trick-the-tiny-ai",
    category: "Evaluation & On-device AI",
    cta: "Play it",
    accent: "violet",
    secondary: { label: "Read the case study", href: "/trick-the-tiny-ai/write-up" },
  },
  {
    slug: "edgar-analyst",
    image: "/thumbs/edgar-analyst.webp",
    title: "EDGAR Analyst",
    tagline: "An agent for SEC filings that shows its evidence",
    description:
      "A research agent over 10-K filings with calculator-checked numbers, filing citations and honest refusals, plus an automatic evaluation suite with held-out sets. Runs on Groq models and cloud hosting, with a frontend that hides cold starts.",
    tags: ["LLM Agents", "Evaluation", "Tool Use", "Hybrid Retrieval", "Groq", "GitHub Actions"],
    year: "2026",
    featured: true,
    url: "/edgar-analyst",
    category: "LLM Agents & Evaluation",
    cta: "Ask the agent",
    accent: "amber",
    repo: "https://github.com/Mc-KellyTPepple/edgar-analyst",
  },
  {
    slug: "rag-evalkit",
    image: "/thumbs/rag-evalkit.webp",
    title: "rag-evalkit",
    tagline: "An open-source test harness for RAG and LLM apps",
    description:
      "Grades any question-answering app from its recorded answers: number and choice checks, citation checks, refusal checks, confidence intervals, paired comparisons, a self-test with planted faults, and a CI gate. Demonstrated on EDGAR Analyst: 328/328 answerable questions correct and cited, 14/14 unanswerable correctly declined (recorded runs, 342 cases). Standard library only; CI passes on Python 3.10, 3.12 and 3.13.",
    tags: ["Evaluation", "RAG", "LLM Testing", "Python", "GitHub Actions"],
    year: "2026",
    featured: true,
    url: "/rag-evalkit",
    category: "Open Source & Evaluation",
    cta: "Read the results",
    accent: "emerald",
  },
  {
    slug: "data-analyst-agent",
    image: "/thumbs/data-analyst-agent.webp",
    title: "Data Analyst Agent",
    tagline: "Ask your data in plain English, measured on Spider",
    description:
      "A text-to-SQL agent that runs model-written queries read-only, reads results and errors, and asks when a question is ambiguous. Upload a CSV or use the demo shop. Scored on the public Spider benchmark with an ablation and an honest failure analysis, on Groq-hosted models and cloud hosting.",
    tags: ["LLM Agents", "Text-to-SQL", "Evaluation", "SQLite", "Groq", "GitHub Actions"],
    year: "2026",
    featured: true,
    url: "/data-analyst",
    category: "LLM Agents & Data",
    cta: "Ask your data",
    accent: "emerald",
    repo: "https://github.com/Mc-KellyTPepple/data-analyst-agent",
  },
  {
    slug: "model-lab",
    image: "/thumbs/model-lab.webp",
    title: "Model Lab",
    tagline: "Train a model on your spreadsheet, and see how far to trust it",
    description:
      "Upload a table and pick a column to predict. Model Lab profiles the data, catches columns that give the answer away, compares five models against a baseline with cross-validation, scores a held-out test once with an interval, and generates a prediction form and a drift monitor. Its own claims are checked on public datasets against rows it never saw. Cloud hosting.",
    tags: ["Machine Learning", "AutoML", "Cross-validation", "Leakage detection", "Drift monitoring", "scikit-learn"],
    year: "2026",
    featured: true,
    url: "/model-lab",
    category: "Machine Learning & MLOps",
    cta: "Train a model",
    accent: "violet",
    repo: "https://github.com/Mc-KellyTPepple/model-lab",
  },
  {
    slug: "ask-your-files",
    image: "/thumbs/ask-your-files.webp",
    title: "Ask Your Files (RAG)",
    tagline: "Document Q&A with sources you can check",
    description:
      "Upload PDFs, Office files, spreadsheets, web pages or images and ask questions. Hybrid vector and keyword search with reranking, OCR for scans, and numbered citations, running on cloud hosting with a frontend that hides cold starts.",
    tags: ["RAG", "pgvector", "FastAPI", "Reranking", "OCR", "Supabase"],
    year: "2026",
    featured: true,
    url: "/ask-your-files",
    category: "Retrieval & Full-Stack",
    cta: "See how it works",
    accent: "cyan",
    repo: "https://github.com/Mc-KellyTPepple/rag-platform",
  },
  {
    slug: "doc-extract",
    image: "/thumbs/doc-extract.webp",
    title: "Doc Extract",
    tagline: "Receipts to structured data, flagged when the numbers do not add up",
    description:
      "A vision model reads a receipt or invoice into JSON, and an arithmetic validator checks that the lines, subtotal, tax and total agree, re-reading once if they do not and flagging what still fails. Measured on the public CORD receipt set against OCR baselines, with the failures reported. Groq-hosted models, cloud hosting.",
    tags: ["Multimodal AI", "Document AI", "Vision LLM", "Validation", "Groq", "GitHub Actions"],
    year: "2026",
    featured: true,
    url: "/doc-extract",
    category: "Multimodal AI & Documents",
    cta: "Extract a receipt",
    accent: "cyan",
    repo: "https://github.com/Mc-KellyTPepple/doc-extract",
  },
  {
    slug: "voice-to-tasks",
    image: "/thumbs/voice-to-tasks.webp",
    title: "Voice to Tasks",
    tagline: "Voice reminders and meeting notes that quote your words",
    description:
      "Whisper turns a voice note into a transcript, and a text model writes personal reminders or meeting notes: decisions, action items with owners and open questions. Every item must quote the words you said, and owners, deadlines and urgency you never mentioned are removed. Transcription accuracy is measured as word error rate on public LibriSpeech recordings. Groq-hosted models, cloud hosting.",
    tags: ["Speech AI", "Whisper", "LLM Extraction", "Evaluation", "Groq", "GitHub Actions"],
    year: "2026",
    featured: true,
    url: "/voice-to-tasks",
    category: "Speech & Voice AI",
    cta: "Talk to it",
    accent: "emerald",
    repo: "https://github.com/Mc-KellyTPepple/voice-to-tasks",
  },
  {
    slug: "sentinel-vision",
    image: "/thumbs/sentinel-vision.webp",
    title: "Sentinel Vision",
    tagline: "Real-time AI video intelligence with alerts you can explain",
    description:
      "Upload a clip or use your webcam to detect and track people and objects with YOLO11 and ByteTrack. Draw zones and counting lines, get alerts for loitering, running, falls and objects left behind, ask questions about any video, and review incidents with evidence frames and an audit trail.",
    tags: ["Computer Vision", "YOLO11", "Object Tracking", "FastAPI", "React", "Next.js", "Supabase"],
    year: "2026",
    featured: true,
    url: "https://sentinel-vision-indol.vercel.app/",
    category: "Computer Vision & Video AI",
    cta: "Try Sentinel Vision",
    accent: "lime",
    repo: "https://github.com/Mc-KellyTPepple/sentinel-vision",
  },
  {
    slug: "pytorch-pets-finetune",
    image: "/thumbs/pytorch-pets-finetune.webp",
    title: "PyTorch Pets Fine-tuning",
    tagline: "Fine-tuning, ONNX export and INT8, with honest baselines",
    description:
      "MobileNetV3-Small fine-tuned in PyTorch on Oxford-IIIT Pets (37 breeds): 84.9% test accuracy over 3 seeds, against 85.4% for a frozen-feature linear probe, so fine-tuning did not win here and the README says so. ONNX export matches PyTorch; INT8 is 3.2x smaller (6.2 to 1.9 MB) at 82.9% on the test set. Trained on GitHub Actions CPUs.",
    tags: ["PyTorch", "Computer Vision", "ONNX", "Quantization", "GitHub Actions"],
    year: "2026",
    featured: true,
    url: "/pytorch-pets",
    category: "Computer Vision & Deployment",
    cta: "Read the results",
    accent: "cyan",
  },
  {
    slug: "plant-disease-detection",
    image: "/thumbs/plant-disease-detection.webp",
    title: "Plant Disease Detection AI",
    tagline: "Computer vision for plant disease",
    description:
      "Names the crop and disease from a leaf photo using the LeafScan ConvNeXt-Tiny model, and says when it is not sure. Measured on 236 real field photos: 71.2% right overall, and 85.1% right on the 65% of photos it answers confidently. Served with ONNX Runtime on the CPU.",
    tags: ["Computer Vision", "ConvNeXt", "ONNX Runtime", "Evaluation"],
    year: "2024",
    featured: true,
    url: "/plant-disease",
    category: "Computer Vision",
    cta: "Try the detector",
    accent: "lime",
    repo: "https://github.com/Mc-KellyTPepple/plant-disease-diagnosis",
  },
  {
    slug: "lightface-ai",
    image: "/thumbs/lightface-ai.webp",
    title: "LightFace AI",
    tagline: "Lightweight Hybrid Face Verification Engine",
    description:
      "A fast, privacy-conscious facial verification system powered by MobileFaceNet and ONNX Runtime CPU inference, with INT8 quantization for a memory-efficient verification API.",
    tags: ["MobileFaceNet", "ONNX Runtime", "INT8 Quantization", "Computer Vision", "Python", "JavaScript"],
    year: "2026",
    featured: true,
    url: "https://lightface-hybrid-ai.vercel.app/",
    category: "Computer Vision",
    cta: "Try LightFace AI",
    accent: "cyan",
    repo: "https://github.com/Mc-KellyTPepple/lightface-hybrid-api",
  },
  {
    slug: "talent-match-ai",
    image: "/thumbs/talent-match-ai.webp",
    title: "Talent Match AI",
    tagline: "AI powered talent matching from your CV",
    description:
      "A recommendation system that matches candidates to roles using embedding based similarity and structured scoring, built as an end to end deployable product. Covers resume screening, candidate ranking and an interview assistant.",
    tags: ["Machine Learning", "Recommendation Systems", "Resume Screening", "Product"],
    year: "2025",
    featured: true,
    url: "https://talentmatch-ai-frontend.vercel.app/",
    category: "Recommendation Systems",
    cta: "Try Talent Match AI",
    accent: "emerald",
    repo: "https://github.com/Mc-KellyTPepple/TalentMatch-AI",
  },
  {
    slug: "habit-tracker",
    image: "/thumbs/habit-tracker.webp",
    title: "Habit Tracker (Mobile & Web)",
    tagline: "Installable habit tracker with push reminders that stop on delivery",
    description:
      "An installable habit tracker for phone and desktop that sends three push reminders a day and stops the moment one is delivered. Static frontend, Supabase pg_cron and Edge Functions, so nothing sleeps and idle time costs almost nothing.",
    tags: ["PWA", "Web Push", "Supabase", "pg_cron", "Edge Functions"],
    year: "2026",
    featured: true,
    url: "/habit-tracker",
    category: "Full-Stack & PWA",
    cta: "Try Habit Tracker",
    accent: "violet",
    repo: "https://github.com/Mc-KellyTPepple/habit-pings",
  },
  {
    slug: "animal-image-classifier",
    image: "/thumbs/animal-image-classifier.webp",
    title: "Animal Image Classifier",
    tagline: "Deployed cat, dog, and bird image classifier",
    description:
      "A production ready image classification pipeline covering data preprocessing, model training, and deployment for real time inference.",
    tags: ["Computer Vision", "Classification", "Deployment"],
    year: "2024",
    featured: true,
    url: "/animal-classifier",
    category: "Computer Vision",
    cta: "Try the classifier",
    accent: "amber",
    repo: "https://github.com/Mc-KellyTPepple/my-first-ai-image-classifier",
  },
  {
    slug: "nexora-ai",
    image: "/thumbs/nexora-ai.webp",
    title: "Nexora AI",
    tagline: "A full-stack AI business manager I developed and deployed for ATOD-Tech",
    description:
      "A commercial product for businesses that sell products and serve customers: a Next.js web app on a Supabase backend with 38 serverless functions. It answers from the business's own files with sources (RAG), runs a tool-using AI agent, receives and replies to customer messages on WhatsApp, Instagram and Facebook, and handles Paystack subscriptions, a CRM, orders, inventory, scheduled jobs and team roles. Sign-in is required, so there is no public demo here.",
    tags: ["LLM Agents", "RAG", "Next.js + Supabase", "Commercial Product"],
    year: "2026",
    featured: true,
    url: "https://nexorabusinessai.com/home",
    category: "Commercial product · ATOD-Tech",
    cta: "Visit Nexora AI",
    accent: "cyan",
  },
];
