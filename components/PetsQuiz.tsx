"use client";

import { useState } from "react";
import quiz from "@/data/petsQuiz.json";

type Item = (typeof quiz.items)[number];

export default function PetsQuiz() {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [you, setYou] = useState(0);
  const [model, setModel] = useState(0);
  const [done, setDone] = useState(false);
  const item: Item = quiz.items[i];
  const last = i === quiz.items.length - 1;

  function pick(o: string) {
    if (picked) return;
    setPicked(o);
    if (o === item.truth) setYou((n) => n + 1);
    if (item.modelRight) setModel((n) => n + 1);
  }
  function next() {
    if (last) setDone(true);
    else {
      setI(i + 1);
      setPicked(null);
    }
  }
  function again() {
    setI(0); setPicked(null); setYou(0); setModel(0); setDone(false);
  }

  return (
    <section id="quiz" className="section">
      <div className="sectionHeading">
        <p className="eyebrow">Try it</p>
        <h2>Can you beat the model?</h2>
        <p>
          {quiz.n} random photos from the test set, which the model never trained on. Pick the breed. The four choices
          are the right answer plus the model&apos;s three next-best guesses, so they are not easy. The photos were chosen
          by a fixed random seed, not by me, and the model&apos;s answers are its real output.
        </p>
      </div>
      <div className="pqCard">
        {!done ? (
          <>
            <p className="pqCount">
              Photo {i + 1} of {quiz.n}
            </p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="pqImg" src={`/pets-quiz/${item.img}`} alt="A pet from the test set. Choose its breed." width={480} height={360} decoding="async" />
            <div className="pqOpts" role="group" aria-label="Choose the breed">
              {item.options.map((o) => {
                const state = !picked ? "" : o === item.truth ? "right" : o === picked ? "wrong" : "";
                return (
                  <button key={o} type="button" className="pqOpt" data-state={state} disabled={!!picked} onClick={() => pick(o)}>
                    {o}
                  </button>
                );
              })}
            </div>
            {picked && (
              <div className="pqReveal" aria-live="polite">
                <p>
                  <strong>{picked === item.truth ? "You got it." : `Not quite. It is a ${item.truth}.`}</strong>{" "}
                  The model said <strong>{item.model[0].breed}</strong> ({Math.round(item.model[0].p * 100)}% sure)
                  {item.modelRight ? ", which is right." : ", which is wrong."}
                </p>
                <button type="button" className="btn btnPrimary" onClick={next}>
                  {last ? "See the score" : "Next photo"}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="pqDone" aria-live="polite">
            <p className="pqScore">
              You {you}/{quiz.n}, model {model}/{quiz.n}
            </p>
            <p>
              {you > model ? "You beat the model on these photos." : you === model ? "A tie on these photos." : "The model won on these photos."}{" "}
              Twelve photos is a tiny sample. Over the full 3,669-image test set the INT8 model scores 82.9%, and it had to choose from all 37
              breeds, not four.
            </p>
            <button type="button" className="btn btnGhost" onClick={again}>
              Play again
            </button>
          </div>
        )}
        <p className="pqNote">
          Photos: Oxford-IIIT Pet dataset (Parkhi et al.), CC BY-SA 4.0. Model: the fine-tuned MobileNetV3-Small, INT8 ONNX, run on the original
          photo with the same resize and crop used for testing.
        </p>
      </div>
    </section>
  );
}
