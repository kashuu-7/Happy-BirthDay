"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Popup from "@/components/Popup";
import { config } from "@/data/config";
import { celebrate, playMusic } from "@/lib/celebrate";

const HINTS = ["Tap the gift 🎁", "Arre! Hil raha hai 👀", "Bas ek aur tap... 🤫"];

export default function Surprise() {
  const [taps, setTaps] = useState(0);
  const [phase, setPhase] = useState("closed"); // closed | opening | open
  const [popup, setPopup] = useState(false);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function tap(e) {
    if (phase !== "closed") return;
    const n = taps + 1;
    setTaps(n);
    celebrate("burst", { x: e.clientX, y: e.clientY, count: 30 + n * 15, power: 0.5 + n * 0.2 });
    if (n >= 3) {
      setPhase("opening");
      celebrate("confetti", { x: e.clientX, y: e.clientY, count: 200 });
      playMusic();
      timers.current.push(
        setTimeout(() => {
          setPhase("open");
          celebrate("mega", { duration: 7000 });
        }, 1100),
        setTimeout(() => setPopup(true), 3800)
      );
    }
  }

  return (
    <section className="page surprise-page">
      <PageHeader
        emoji="🎁"
        title="Your Surprise"
        subtitle={phase === "open" ? null : "Kuch khaas chupa hai is dabbe me..."}
      />

      {phase !== "open" && (
        <div className="gift-stage">
          <button
            key={taps}
            className={`gift tap-${Math.min(taps, 2)} ${phase === "opening" ? "opening" : ""}`}
            onClick={tap}
            aria-label="Open the gift"
          >
            <span className="gift-lid">
              <span className="bow bow-left" />
              <span className="bow bow-right" />
            </span>
            <span className="gift-box" />
          </button>
          {phase === "closed" && (
            <p className="gift-hint" key={`h${taps}`}>{HINTS[Math.min(taps, 2)]}</p>
          )}
        </div>
      )}

      {phase === "open" && (
        <div className="reveal">
          <div className="reveal-photo-wrap">
            <div className="rays" aria-hidden="true" />
            <div className="reveal-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={config.surprisePhoto} alt={config.name} />
            </div>
          </div>

          <h2 className="reveal-title shimmer-text">Happy Birthday, {config.name}!</h2>
          <p className="reveal-msg">{config.finalMessage}</p>

          <h3 className="section-title">Why you&apos;re awesome 💛</h3>
          <div className="reasons">
            {config.reasons.map((r, i) => (
              <div key={i} className="reason" style={{ "--i": i }}>
                <span className="reason-emoji">{r.emoji}</span>
                <p>{r.text}</p>
              </div>
            ))}
          </div>

          <div className="btn-row">
            <button className="btn btn-primary" onClick={() => celebrate("mega")}>Celebrate again 🎆</button>
            <Link href="/" className="btn btn-ghost">Back home 🏠</Link>
          </div>

          <p className="signature">Made with ❤️ by {config.from}</p>
        </div>
      )}

      <Popup open={popup} onClose={() => setPopup(false)} emoji="🥳" title="SURPRISE!" actionLabel="Love it ❤️">
        {config.from} ki taraf se dher saara pyaar. <br />
        Have the best year ever, {config.name}!
      </Popup>
    </section>
  );
}
