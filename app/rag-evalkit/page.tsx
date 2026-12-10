import type { Metadata } from "next";
import FaultDemo from "@/components/FaultDemo";
import CaseStudy, { type CaseStudyData } from "@/components/CaseStudy";

export const metadata: Metadata = {
  title: "rag-evalkit | Mc-Kelly Pepple",
  description:
    "An evaluation toolkit for RAG and LLM apps: grades recorded answers for correctness, citations and refusals, with confidence intervals and a CI gate. Demonstrated on an SEC-filing agent.",
  alternates: { canonical: "/rag-evalkit" },
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Mc-Kelly Pepple, Applied AI / AI Systems Engineer" }],
    title: "rag-evalkit | Mc-Kelly Pepple",
    description: "A test harness for RAG and LLM apps, with measured results on an SEC-filing agent.",
    type: "article",
    url: "/rag-evalkit",
  },
};

const data: CaseStudyData = {
  eyebrow: "Evaluation · Open-source tooling",
  title: "rag-evalkit: a test harness for RAG and LLM apps",
  titleAccent: "that checks its own checks",
  lead:
    "Give it a question file and your app's recorded answers, and it grades them for correct numbers, correct citations and honest refusals, with confidence intervals. It tests itself with planted faults, so a pass means something, and it can fail a build when accuracy drops.",
  stack: ["Python", "Evaluation", "RAG", "LLM testing", "Confidence intervals", "GitHub Actions"],
  facts: [
    { label: "Demo", value: "EDGAR Analyst, 342 questions" },
    { label: "Dependencies", value: "Python standard library only" },
    { label: "Tested on", value: "Python 3.10, 3.12 and 3.13 in CI" },
    { label: "Output", value: "JSON summary and a self-contained HTML report" },
  ],
  image: {
    src: "/rag-evalkit-report.webp",
    alt: "Screenshot of the toolkit's report comparing EDGAR Analyst against a closed-book model: 100% correct and cited on answerable questions, 100% correctly declined",
    caption: "The toolkit's own report on the EDGAR Analyst recorded runs.",
  },
  resultsHeading: "Grading an SEC-filing agent",
  resultsIntro:
    "Recorded runs of EDGAR Analyst (342 questions: 328 answerable, 14 that should be declined), graded against values computed from the filings. 95% intervals are Wilson intervals.",
  table: {
    head: ["Check", "Full agent", "Same model, no tools"],
    rows: [
      ["Correct on answerable questions", "328/328 (98.8% to 100%)", "26/150 (17.3%) on its 150 answerable questions"],
      ["Correct and properly cited", "328/328", "n/a"],
      ["Correctly declined unanswerable questions", "14/14 (78.5% to 100%)", "10/14 (71.4%)"],
      ["Answered when it should have declined", "0/14", "n/a"],
      ["Errors", "0/342", "n/a"],
    ],
    tableNote:
      "The closed-book run covered 164 of the questions (150 answerable, 14 not), so the two columns are not the same size; the paired comparison on shared questions uses an exact sign test. A separate live check against the running service passed 8 of 8 requests, which is a smoke test and not an accuracy estimate.",
  },
  pointsHeading: "What makes the grading trustworthy",
  points: [
    {
      title: "It checks itself with planted faults",
      text: "A self-test damages real answers on purpose (wrong numbers, dropped citations, made-up sources, refusals) and confirms each fault is caught, while harmless rewordings still pass. Early versions failed this test, and I fixed the grader, not the data.",
    },
    {
      title: "Numbers are checked as numbers",
      text: "Answers are compared with unit scaling (millions, percent, counts) and a stated tolerance. A strict mode rejects hedged answers that merely contain the right number somewhere.",
    },
    {
      title: "Citations are graded too",
      text: "A correct answer with a missing, wrong or unknown source is a failure, because a wrong citation is how a confident answer misleads.",
    },
    {
      title: "Built for CI",
      text: "A minimum-accuracy gate fails the build when quality drops. Paired comparisons use an exact sign test, and repeated runs report how often an answer flips.",
    },
  ],
  limits: [
    "The demo grades recorded runs of one agent on template-generated questions, so it shows the toolkit working, not how good RAG systems are in general.",
    "The 100% result is on a suite I wrote alongside the agent; some questions were used to find and fix failures, so treat it as a tuned-on score.",
    "Number and choice checks are rule-based. Free-text answers are only checked for required phrases, not for meaning.",
    "The live check was 4 questions asked twice (8 requests) and the service appears to cache answers, so the repeat is not independent.",
  ],
  codeRequestName: "rag-evalkit",
};

export default function Page() {
  return <CaseStudy d={data} interactive={<FaultDemo />} />;
}
