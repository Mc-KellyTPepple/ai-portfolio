import type { MetadataRoute } from "next";

const BASE = "https://mckelly-pepple.vercel.app";
const PAGES = [
  "",
  "animal-classifier",
  "ask-your-files",
  "data-analyst",
  "doc-extract",
  "edgar-analyst",
  "rag-evalkit",
  "pytorch-pets",
  "trick-the-tiny-ai",
  "trick-the-tiny-ai/write-up",
  "habit-tracker",
  "model-lab",
  "reliability",
  "plant-disease",
  "voice-to-tasks",
];

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => ({
    url: p ? `${BASE}/${p}` : BASE,
    lastModified: new Date(),
  }));
}
