import type { Metadata } from "next";
import Link from "next/link";
import CaseStudy, { type CaseStudyData } from "@/components/CaseStudy";
import TinyGameMount from "@/components/TinyGameMount";

export const metadata: Metadata = {
  title: "Trick the Tiny AI | Mc-Kelly Pepple",
  description:
    "Predict what a tiny 0.6-billion-parameter AI will do with a request: call a tool, ask a question, or answer without one. A replay of recorded outputs from a pre-registered test of 160 held-out cases.",
  alternates: { canonical: "/trick-the-tiny-ai" },
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Mc-Kelly Pepple, Applied AI / AI Systems Engineer" }],
    title: "Trick the Tiny AI | Mc-Kelly Pepple",
    description:
      "Can a very small AI tell when not to use a tool? Predict its behaviour, then see what it really did, from a pre-registered test.",
    type: "article",
    url: "/trick-the-tiny-ai",
  },
};

const data: CaseStudyData = {
  eyebrow: "Evaluation · On-device AI",
  title: "Trick the Tiny AI:",
  titleAccent: "can a very small model tell when not to use a tool?",
  lead:
    "A 0.6-billion-parameter model is given five tools and a request. It should call a tool, ask for a missing detail, or say no tool fits. Guess what it does, then see what it really did. The test behind it was written down before it was run, on cases the model had never been tried on.",
  stack: ["Qwen3-0.6B", "4-bit quantization", "Tool calling", "Evaluation", "Pre-registered analysis", "GitHub Actions"],
  facts: [
    { label: "Model", value: "Qwen3-0.6B, 4-bit (570 MB) and full precision" },
    { label: "Test", value: "160 held-out cases: 40 requests, each worded 4 ways" },
    { label: "This page", value: "Replays recorded outputs; no model runs in your browser" },
    { label: "Method", value: "Prompt, scoring rules and 3 predictions fixed before the run" },
  ],
  resultsHeading: "Good at calling tools, much worse at knowing when not to",
  resultsIntro:
    "All three predictions written in advance held: at least 80% on clear requests (98%), a gap of at least 30 points on missing-detail requests (58), and no significant difference between 4-bit and full precision (p = 0.18 and 0.26, which is not proof they are equal). One unplanned finding: worked examples in the prompt raised correct calls but lowered abstention (Qwen3-1.7B went from 90% to 45% on missing-detail requests). That is a lead to test, not a firm result.",
  table: {
    head: ["Setup (the first four are replayed above)", "Clear request", "Tempting wording", "Missing detail", "No tool fits", "Called a tool it should not"],
    rows: [
      ["Qwen3-0.6B, 4-bit, no examples", "90%", "55%", "55%", "90%", "25%"],
      ["Qwen3-0.6B, 4-bit, 3 examples", "98%", "63%", "40%", "88%", "33%"],
      ["Qwen3-0.6B, full precision, no examples", "95%", "57%", "53%", "100%", "24%"],
      ["Qwen3-0.6B, full precision, 3 examples", "100%", "65%", "18%", "90%", "46%"],
      ["Qwen3-1.7B, 4-bit, no examples", "88%", "48%", "90%", "88%", "5%"],
      ["Qwen3-1.7B, 4-bit, 3 examples", "98%", "80%", "45%", "75%", "28%"],
      ["Llama-3.2-1B, 4-bit, 3 examples", "75%", "50%", "15%", "30%", "56%"],
      ["Qwen2.5-0.5B, 4-bit, 3 examples", "48%", "20%", "40%", "50%", "43%"],
      ["SmolLM2-360M, 4-bit, 3 examples", "0%", "5%", "85%", "75%", "10%"],
    ],
    tableNote:
      "Share handled correctly in each group of 40 cases (10 requests, 4 wordings each). The last column is the share of missing-detail and no-tool cases where the model called a tool anyway. SmolLM2 scores well on the last columns only because it almost never calls a tool at all, which is why every column is shown. With 10 requests per group, differences under about 25 points are within noise. Intervals and the full tables are available on request.",
  },
  pointsHeading: "How the test was kept honest",
  points: [
    {
      title: "Written down before it was run",
      text: "The prompt, scoring rules, statistics and three predictions were committed to the repository before any model saw the 160 cases. Nothing was removed or relabelled afterwards.",
    },
    {
      title: "Cases the model had not been tried on",
      text: "An earlier 60-case run guided the design. The 160 cases here were written separately and run once, so the numbers are not tuned on the questions.",
    },
    {
      title: "Four wordings per request",
      text: "Each request is asked four ways, and intervals come from resampling whole requests rather than single wordings. Even the best setups handled all four wordings correctly for only about half of the requests.",
    },
    {
      title: "Strict and lenient scoring side by side",
      text: "The lenient rules (a tool name written in the wrong field, a missing closing brace) were fixed in advance. Strict results are shown too: they are lower for Qwen3-0.6B at 4-bit (53% and 64%, against 73% and 72%) because of formatting slips, not wrong decisions.",
    },
  ],
  limits: [
    "This page replays recorded outputs from a CPU test run. It does not run a model in your browser, and a real WebGPU browser may behave slightly differently.",
    "One prompt wording per setting, English only, and a made-up five-tool setting. It says little about real products.",
    "With 10 requests per group, the intervals are wide. The 4-bit versus full-precision result means no difference was detected, not that none exists.",
    "The 8-bit versions of the models I tried produced broken or unusable output, so they are left out. That is a fault of those particular files, not a verdict on 8-bit in general.",
    "The paired comparisons were not corrected for multiple tests, and the finding about examples in the prompt was not planned in advance.",
  ],
  codeRequestName: "Trick the Tiny AI",
};

const game = (
  <section id="play" className="section">
    <div className="sectionHeading">
      <p className="eyebrow">Play</p>
      <h2>Can you predict the tiny AI?</h2>
      <p>
        A good AI assistant knows when to use a tool, when to ask you a question, and when to just
        answer. Here is a very small one. Guess what it did with ten real requests, then see its
        recorded reply.
      </p>
    </div>
    <TinyGameMount />
    <p className="cvNote">
      Want the full story? <Link href="/trick-the-tiny-ai/write-up">Read the write-up</Link>: how the
      test was built, six findings with charts, and what went wrong.
    </p>
  </section>
);

export default function Page() {
  return <CaseStudy d={data} interactive={game} />;
}
