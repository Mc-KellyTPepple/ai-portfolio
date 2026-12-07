"use client";

import { useState } from "react";
import demo from "@/data/faultDemo.json";

const FAIL_TEXT: Record<string, string> = {
  wrong_answer: "wrong answer",
  false_refusal: "refused a question it could answer",
  missed_refusal: "answered a question it should have declined",
  missing_citation: "no citation",
  wrong_citation: "cited the wrong filing",
  unknown_citation: "cited a filing that does not exist",
  error: "error",
};

export default function FaultDemo() {
  const [ci, setCi] = useState(0);
  const [key, setKey] = useState<string | null>(null);
  const c = demo.cases[ci];
  const fault = c.faults.find((f) => f.key === key) ?? null;
  const shown = fault ?? { ...c.original, label: "" };
  const planted = !!fault;
  const harmless = fault?.key === "benign";

  return (
    <section id="plant" className="section">
      <div className="sectionHeading">
        <p className="eyebrow">Try it</p>
        <h2>Plant a fault and watch it get caught</h2>
        <p>
          Here are real recorded answers from EDGAR Analyst that passed. Pick one, break it, and see what the evaluator says. The verdicts are the
          real grader&apos;s output on these exact answers, saved ahead of time (the page does not run Python). The 5 questions were picked at random.
        </p>
      </div>
      <div className="fdCard">
        <label className="fdLabel" htmlFor="fd-case">1. Pick a recorded answer</label>
        <select id="fd-case" className="fdSelect" value={ci} onChange={(e) => { setCi(Number(e.target.value)); setKey(null); }}>
          {demo.cases.map((x, i) => (
            <option key={x.id} value={i}>{x.question.length > 90 ? x.question.slice(0, 90) + "…" : x.question}</option>
          ))}
        </select>
        <p className="fdLabel">2. Break it</p>
        <div className="fdBtns">
          <button type="button" className="fdBtn" aria-pressed={!planted} onClick={() => setKey(null)}>Original</button>
          {c.faults.map((f) => (
            <button key={f.key} type="button" className="fdBtn" aria-pressed={key === f.key} onClick={() => setKey(f.key)}>{f.label}</button>
          ))}
        </div>
        <div className="fdOut" aria-live="polite">
          <p className="fdQ">{c.question}</p>
          <pre className="fdAns">{shown.answer}</pre>
          <p className="fdCites">
            Cited: {shown.citations.length ? shown.citations.join(", ") : "nothing"}
          </p>
          <p className="fdVerdict" data-ok={shown.passed ? "yes" : "no"}>
            {shown.passed
              ? planted ? "Still passes. This was a harmless rewording, so passing is correct." : "Passes: correct and properly cited."
              : `Flagged: ${shown.failures.map((f) => FAIL_TEXT[f] ?? f).join(", ")}.`}
          </p>
          {planted && !harmless && !shown.passed && <p className="fdNote">A fault the checks missed would show as &quot;Passes&quot; here. On these 5 questions every planted fault was caught.</p>}
        </div>
        <p className="fdNote">
          On the full set, <code>evalkit selftest</code> plants faults into all 342 passing answers: every planted fault was flagged (for example 246 of 246 wrong numbers and 328 of 328 dropped citations) and 0 of 328 harmless rewordings raised a false alarm. It is run on the same recorded answers it is checking, so it shows the checks work on these cases, not on every app. Five questions is a demonstration, not a measurement.
        </p>
      </div>
    </section>
  );
}
