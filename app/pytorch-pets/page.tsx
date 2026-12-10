import type { Metadata } from "next";
import PetsQuiz from "@/components/PetsQuiz";
import CaseStudy, { type CaseStudyData } from "@/components/CaseStudy";

export const metadata: Metadata = {
  title: "PyTorch Pets Fine-tuning | Mc-Kelly Pepple",
  description:
    "Fine-tuning MobileNetV3-Small in PyTorch on Oxford-IIIT Pets, exporting to ONNX and INT8, with honest baselines, three seeds and confidence intervals.",
  alternates: { canonical: "/pytorch-pets" },
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Mc-Kelly Pepple, Applied AI / AI Systems Engineer" }],
    title: "PyTorch Pets Fine-tuning | Mc-Kelly Pepple",
    description: "Fine-tuning, ONNX export and INT8 quantization, measured against honest baselines.",
    type: "article",
    url: "/pytorch-pets",
  },
};

const data: CaseStudyData = {
  eyebrow: "Computer vision · PyTorch",
  title: "PyTorch fine-tuning, ONNX and INT8,",
  titleAccent: "with honest baselines",
  lead:
    "A small image classifier fine-tuned in PyTorch on 37 pet breeds, exported to ONNX, quantized to INT8 and measured at every step: a held-out test set used once per model, baselines, three seeds and confidence intervals. The fine-tuned model did not beat the simple baseline, and this page says so.",
  stack: ["PyTorch", "MobileNetV3", "ONNX Runtime", "INT8 quantization", "Computer vision", "GitHub Actions"],
  facts: [
    { label: "Data", value: "Oxford-IIIT Pets, 37 breeds, 3,669 test images" },
    { label: "Model", value: "MobileNetV3-Small, ImageNet weights" },
    { label: "Seeds", value: "3, 8 epochs each" },
    { label: "Training", value: "GitHub Actions CPU machines" },
  ],
  image: {
    src: "/pytorch-pets-chart.webp",
    alt: "Bar chart of test accuracy with 95 percent intervals: majority class 2.7, linear probe 85.4, fine-tuned fp32 85.0, fine-tuned INT8 82.9",
    caption: "Test accuracy with 95% intervals, drawn from the run's results file.",
  },
  resultsHeading: "Test accuracy and what each step costs",
  resultsIntro:
    "The 3,669-image test set was never used to make a choice. Seeds and the INT8 settings were chosen on a separate validation split.",
  table: {
    head: ["Model", "Top-1 test accuracy", "Size"],
    rows: [
      ["Always predict the most common breed", "2.7% (2.2% to 3.2%)", "n/a"],
      ["Logistic regression on frozen features", "85.4% (84.2% to 86.5%)", "n/a"],
      ["Fine-tuned, mean of 3 seeds", "84.9% (sd 0.14 points)", "n/a"],
      ["Fine-tuned, ONNX fp32", "85.0% (83.8% to 86.1%)", "6.2 MB"],
      ["Fine-tuned, ONNX INT8", "82.9% (81.7% to 84.1%)", "1.9 MB"],
    ],
    tableNote:
      "ONNX fp32 matches PyTorch: largest logit difference 3e-5 and 100% top-1 agreement on 256 test images. INT8 is about 3.2 times smaller and only slightly faster on one CPU thread (about 1.07 ms to 0.96 ms on a shared runner, so indicative only).",
  },
  pointsHeading: "What the project shows",
  points: [
    {
      title: "A result that went against the plan",
      text: "Fine-tuning reached 84.9%, level with a logistic regression on frozen features (85.4%). I kept that result in rather than tuning until fine-tuning won on the test set.",
    },
    {
      title: "Debugging the INT8 collapse",
      text: "Quantizing the whole network dropped validation accuracy from about 90% to about 5%. Validation-only experiments located the cause in the earliest convolutions, and the pipeline now chooses where quantization starts, scored on validation images only.",
    },
    {
      title: "No leakage between choices and test",
      text: "A stratified 80/20 split of the official train and validation data, a fixed split seed, the best seed picked by validation accuracy, and the official test set evaluated once per trained model.",
    },
    {
      title: "Checked exports",
      text: "The ONNX model is compared with PyTorch on real images before any speed or size claim is made, and results are written to one file the report is generated from.",
    },
  ],
  limits: [
    "One dataset, one small model and 8 epochs, with no learning-rate search, so this is not a claim about the best achievable accuracy.",
    "Three seeds give a rough spread, not a tight estimate.",
    "The INT8 search settled on the smallest model within one point of fp32 validation accuracy, and it landed 2.1 points below fp32 on test; a validation tie-break between near-equal sizes would likely have done slightly better.",
    "Latency was measured on shared CI hardware and is not a benchmark.",
  ],
  codeRequestName: "PyTorch Pets fine-tuning",
};

export default function Page() {
  return <CaseStudy d={data} interactive={<PetsQuiz />} />;
}
