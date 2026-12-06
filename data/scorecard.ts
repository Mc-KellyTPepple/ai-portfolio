/**
 * Reliability scorecard: a snapshot of GitHub Actions results on each repository's
 * main branch, read from the GitHub API on the date below. It never calls the live
 * demo services, so it cannot wake them. Counts include failed runs, including ones
 * from while the projects were being built.
 */
export const SCORECARD_AS_OF = "6 December 2026";

export type ScoreRow = {
  project: string;
  workflow: string;
  what: string;
  runs: number;
  passed: number;
  failed: number;
  other: number;
  period: string;
  last: "passed" | "failed";
  scheduled: boolean;
};

export const scorecard: ScoreRow[] = [
  { project: "EDGAR Analyst", workflow: "Evaluate on Groq", what: "Runs the agent against its evaluation questions", runs: 88, passed: 84, failed: 3, other: 1, period: "27 Oct to 6 Dec", last: "passed", scheduled: true },
  { project: "Data Analyst Agent", workflow: "Benchmark on Spider", what: "Scores text-to-SQL on the public Spider benchmark", runs: 46, passed: 45, failed: 1, other: 0, period: "31 Oct to 6 Dec", last: "passed", scheduled: true },
  { project: "Doc Extract", workflow: "Benchmark on CORD", what: "Scores receipt reading on the public CORD set", runs: 26, passed: 26, failed: 0, other: 0, period: "16 Nov to 6 Dec", last: "passed", scheduled: true },
  { project: "EDGAR Analyst", workflow: "CI", what: "Tests on each code change", runs: 58, passed: 51, failed: 7, other: 0, period: "27 Oct to 18 Nov", last: "passed", scheduled: false },
  { project: "Data Analyst Agent", workflow: "CI", what: "Tests on each code change", runs: 16, passed: 16, failed: 0, other: 0, period: "31 Oct to 17 Nov", last: "passed", scheduled: false },
  { project: "Doc Extract", workflow: "CI", what: "Tests on each code change", runs: 10, passed: 9, failed: 1, other: 0, period: "16 to 19 Nov", last: "passed", scheduled: false },
  { project: "Model Lab", workflow: "CI", what: "Tests on each code change", runs: 6, passed: 4, failed: 2, other: 0, period: "22 Nov", last: "passed", scheduled: false },
  { project: "Voice to Tasks", workflow: "CI", what: "Tests on each code change", runs: 5, passed: 5, failed: 0, other: 0, period: "20 Nov", last: "passed", scheduled: false },
  { project: "rag-evalkit", workflow: "ci", what: "Tests on each code change", runs: 3, passed: 2, failed: 1, other: 0, period: "1 Dec", last: "passed", scheduled: false },
  { project: "PyTorch Pets Fine-tuning", workflow: "ci", what: "Tests on each code change", runs: 7, passed: 7, failed: 0, other: 0, period: "1 Dec", last: "passed", scheduled: false },
  { project: "Habit Tracker", workflow: "Build Android app", what: "Builds the Android app", runs: 3, passed: 1, failed: 2, other: 0, period: "26 Oct", last: "passed", scheduled: false },
];
