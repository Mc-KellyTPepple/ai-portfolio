"use client";

import { useState } from "react";
import gallery from "@/data/animalGallery.json";

type Item = (typeof gallery.items)[number];
const LABELS = ["cat", "dog", "bird"] as const;

function top(i: Item) {
  return LABELS.reduce((a, b) => ((i.probs as Record<string, number>)[b] > (i.probs as Record<string, number>)[a] ? b : a));
}

export default function FoolIt() {
  const [n, setN] = useState(0);
  const [guess, setGuess] = useState<string | null>(null);
  const [hits, setHits] = useState(0);
  const [done, setDone] = useState(false);
  const item = gallery.items[n];
  const said = top(item);
  const probs = item.probs as Record<string, number>;
  const last = n === gallery.items.length - 1;

  function choose(l: string) {
    if (guess) return;
    setGuess(l);
    if (l === said) setHits((h) => h + 1);
  }
  function next() {
    if (last) setDone(true);
    else { setN(n + 1); setGuess(null); }
  }
  function again() { setN(0); setGuess(null); setHits(0); setDone(false); }

  return (
    <section id="fool-it" className="section">
      <div className="sectionHeading">
        <p className="eyebrow">Play</p>
        <h2>What will the model say?</h2>
        <p>
          The model only knows cat, dog and bird. For each photo, guess which of the three it will pick. Some photos are of animals it was never
          shown, such as a fox or a penguin. It still has to answer with one of the three. These are the model&apos;s real answers on freely licensed photos
          from Wikimedia Commons, taken from the first usable search results rather than picked for effect.
        </p>
      </div>
      <div className="pqCard">
        {!done ? (
          <>
            <p className="pqCount">Photo {n + 1} of {gallery.items.length}</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="pqImg" src={`/animal-gallery/${item.img}`} alt="An animal photo. Guess which label the model will give it." width={640} height={420} decoding="async" />
            <div className="pqOpts" role="group" aria-label="Which label will the model pick?">
              {LABELS.map((l) => (
                <button key={l} type="button" className="pqOpt" disabled={!!guess}
                  data-state={!guess ? "" : l === said ? "right" : l === guess ? "wrong" : ""} onClick={() => choose(l)}>
                  {l}
                </button>
              ))}
            </div>
            {guess && (
              <div className="pqReveal" aria-live="polite">
                <p>
                  <strong>{guess === said ? "You called it." : "Not what you guessed."}</strong> The model said <strong>{said}</strong> (
                  {Math.round(probs[said] * 100)}% sure). {item.inClass ? `This is a ${item.kind}, so the model ${said === item.kind ? "got it right" : "got it wrong"}.` : `This is a ${item.kind}, which is not one of its three classes, so any answer is wrong.`}
                </p>
                <p className="fdNote">cat {Math.round(probs.cat * 100)}% · dog {Math.round(probs.dog * 100)}% · bird {Math.round(probs.bird * 100)}%</p>
                <button type="button" className="btn btnPrimary" onClick={next}>{last ? "See the score" : "Next photo"}</button>
              </div>
            )}
          </>
        ) : (
          <div className="pqDone" aria-live="polite">
            <p className="pqScore">You predicted {hits} of {gallery.items.length}</p>
            <p>
              The lesson: a classifier with three labels always names one of them, even for a fox. It does not say &quot;none of these&quot;. A production
              version would add an &quot;other&quot; class or a confidence threshold, and test it on animals outside the training set.
            </p>
            <button type="button" className="btn btnGhost" onClick={again}>Play again</button>
          </div>
        )}
        <details className="fdNote">
          <summary>Photo credits</summary>
          <ul>
            {gallery.items.map((i) => (
              <li key={i.img}>
                <a href={i.page} target="_blank" rel="noopener noreferrer">{i.title.replace("File:", "")}</a>, {i.author}, {i.license}
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}
