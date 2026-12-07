import type { Metadata } from "next";
import FoolIt from "@/components/FoolIt";
import DemoPage from "@/components/DemoPage";
import { animalClassifier as demo } from "@/data/demos";

export const metadata: Metadata = {
  title: demo.metaTitle,
  description: demo.metaDescription,
  alternates: { canonical: demo.path },
  openGraph: {
    title: demo.metaTitle,
    description: demo.metaDescription,
    type: "article",
    url: demo.path,
  },
};

export default function AnimalClassifierPage() {
  return <DemoPage demo={demo} after={<FoolIt />} />;
}
