"use client";

import { useState } from "react";
import game from "@/data/leafGame.json";

const TIER: Record<string, string> = { high: "a confident diagnosis", medium: "a possible diagnosis, not certain", low: "\"I can't tell\"" };

export default function LeafGame() {
  const [n, setN] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const [you, setYou] = useState(0);
  const [app, setApp] = useState(0);
  const [done, setDone] = useState(false);
  const item = game.items[n];
  const last = n === game.items.length - 1;

  function choose(o: string) {
    if (pick) return;
    setPick(o);
    if (o === item.truth) setYou((v) => v + 1);
    if (item.modelRight) setApp((v) => v + 1);
  }
  function next() {
    if (last) setDone(true);
    else { setN(n + 1); setPick(null); }
  }
  function again() { setN(0); setPick(null); setYou(0); setApp(0); setDone(false); }

  return (
    <section id="leaf-game" className="section">
      <div className="sectionHeading">
        <p className="eyebrow">Play</p>
        <h2>Can you diagnose it better than the app?</h2>
        <p>
          {game.items.length} real leaf photos taken outside a lab, freely licensed from Wikimedia Commons. Pick the disease from four choices, which are the
          right answer plus the app&apos;s next-best guesses. Then see what the app itself said, including whether it was confident, unsure or
          said it could not tell. The labels come from each photo&apos;s description on Commons, not from a plant pathologist, so treat them as
          likely rather than certain.
        </p>
      </div>
      <div className="pqCard">
        {!done ? (
          <>
            <p className="pqCount">Photo {n + 1} of {game.items.length}</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="pqImg" src={`/leaf-game/${item.img}`} alt="A leaf photo. Choose the disease." width={640} height={420} decoding="async" />
            <div className="pqOpts" role="group" aria-label="Choose the disease">
              {item.options.map((o) => (
                <button key={o} type="button" className="pqOpt" disabled={!!pick}
                  data-state={!pick ? "" : o === item.truth ? "right" : o === pick ? "wrong" : ""} onClick={() => choose(o)}>
                  {o}
                </button>
              ))}
            </div>
            {pick && (
              <div className="pqReveal" aria-live="polite">
                <p>
                  <strong>{pick === item.truth ? "You got it." : `The label says ${item.truth}.`}</strong> The app gave {TIER[item.level]}: its first choice was{" "}
                  <strong>{item.top[0].name}</strong> ({Math.round(item.top[0].p * 100)}%), which is {item.modelRight ? "right" : "wrong"}.
                </p>
                <p className="fdNote">
                  App&apos;s top three: {item.top.map((t) => `${t.name} ${Math.round(t.p * 100)}%`).join(" · ")}
                </p>
                <button type="button" className="btn btnPrimary" onClick={next}>{last ? "See the score" : "Next photo"}</button>
              </div>
            )}
          </>
        ) : (
          <div className="pqDone" aria-live="polite">
            <p className="pqScore">You {you}/{game.items.length}, app {app}/{game.items.length}</p>
            <p>
              Thirteen photos is a tiny, informal sample and not a measurement. The measured number is on this page: 71.2% on 236 PlantDoc field
              photos, with a confident answer on about two thirds of them. The point of this game is to see why the app says &quot;possible&quot; and &quot;I can&apos;t tell&quot;
              instead of always guessing.
            </p>
            <button type="button" className="btn btnGhost" onClick={again}>Play again</button>
          </div>
        )}
        <details className="fdNote">
          <summary>Photo credits</summary>
          <ul>
            {game.items.map((i) => (
              <li key={i.img}><a href={i.page} target="_blank" rel="noopener noreferrer">{i.title}</a>, {i.author}, {i.license}</li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}
