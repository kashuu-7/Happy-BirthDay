"use client";

import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import Typewriter from "@/components/Typewriter";
import { config } from "@/data/config";
import { celebrate } from "@/lib/celebrate";

const GRADIENTS = [
  ["#ff4d6d", "#ff9f1c"],
  ["#4cc9f0", "#7209b7"],
  ["#06d6a0", "#118ab2"],
  ["#c77dff", "#f72585"],
  ["#ffd166", "#ef476f"],
  ["#f72585", "#4361ee"],
];

export default function Wishes() {
  const [flipped, setFlipped] = useState({});
  const [opened, setOpened] = useState(false);
  const [showLetter, setShowLetter] = useState(false);

  function flip(i, e) {
    if (!flipped[i]) celebrate("burst", { x: e.clientX, y: e.clientY, count: 40, power: 0.6 });
    setFlipped((f) => ({ ...f, [i]: !f[i] }));
  }

  function openEnvelope(e) {
    if (opened) return;
    setOpened(true);
    celebrate("confetti", { x: e.clientX, y: e.clientY, count: 150 });
    setTimeout(() => setShowLetter(true), 1300);
  }

  return (
    <section className="page">
      <PageHeader emoji="💌" title="Birthday Wishes" subtitle="Har card ke peeche ek dua hai — tap karke dekho!" />

      <div className="wish-grid">
        {config.wishes.map((w, i) => {
          const [c1, c2] = GRADIENTS[i % GRADIENTS.length];
          return (
            <button
              key={i}
              className={`flip-card ${flipped[i] ? "flipped" : ""}`}
              style={{ "--i": i, "--c1": c1, "--c2": c2 }}
              onClick={(e) => flip(i, e)}
              aria-pressed={!!flipped[i]}
            >
              <span className="flip-inner">
                <span className="flip-face flip-front">
                  <span className="flip-emoji">{w.emoji}</span>
                  <span className="flip-title">{w.title}</span>
                  <span className="flip-hint">Tap me ✨</span>
                </span>
                <span className="flip-face flip-back">
                  <span className="flip-back-emoji">{w.emoji}</span>
                  <span className="flip-text">{w.text}</span>
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <h2 className="section-title">A letter for you ✉️</h2>
      <div className="envelope-wrap">
        <button
          className={`envelope ${opened ? "open" : ""}`}
          onClick={openEnvelope}
          aria-label="Open the letter"
        >
          <span className="env-letter">
            <span className="env-line" />
            <span className="env-line" />
            <span className="env-line short" />
          </span>
          <span className="env-front" />
          <span className="env-flap" />
          <span className="env-seal">❤️</span>
        </button>
        {!opened && <p className="env-hint">Click the envelope 👆</p>}
      </div>

      {showLetter && (
        <article className="letter">
          <Typewriter text={config.letter} speed={28} />
        </article>
      )}
    </section>
  );
}
