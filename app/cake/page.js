"use client";

import { useEffect, useRef, useState } from "react";
import PageHeader from "@/components/PageHeader";
import Popup from "@/components/Popup";
import { config } from "@/data/config";
import { celebrate, playMusic } from "@/lib/celebrate";

const CANDLE_COLORS = ["#ff4d6d", "#4cc9f0", "#ffd166", "#06d6a0", "#c77dff", "#ff9f1c", "#f72585"];

export default function Cake() {
  const count = config.candles || 5;
  const [lit, setLit] = useState(() => Array(count).fill(true));
  const [popup, setPopup] = useState(false);
  const done = useRef(false);
  const timers = useRef([]);

  const remaining = lit.filter(Boolean).length;

  useEffect(() => {
    if (remaining === 0 && !done.current) {
      done.current = true;
      celebrate("mega", { duration: 6500 });
      playMusic();
      const t = setTimeout(() => setPopup(true), 1400);
      return () => clearTimeout(t);
    }
  }, [remaining]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function blow(i) {
    setLit((l) => {
      if (!l[i]) return l;
      const n = [...l];
      n[i] = false;
      return n;
    });
  }

  function blowAll() {
    lit.forEach((on, i) => {
      if (on) timers.current.push(setTimeout(() => blow(i), i * 200));
    });
  }

  function relight() {
    done.current = false;
    setPopup(false);
    setLit(Array(count).fill(true));
    celebrate("fireworks", { count: 2 });
  }

  return (
    <section className="page cake-page">
      <PageHeader emoji="🎂" title={`Make a wish, ${config.name}!`} subtitle="Aankhen band karo, wish maango, aur candles bujhao 🕯️" />

      <div className={`cake-stage ${remaining ? "lit" : "dark"}`}>
        <div className="cake-glow" aria-hidden="true" />
        <div className="cake">
          <div className="candles">
            {lit.map((on, i) => (
              <button
                key={i}
                className={`candle ${on ? "" : "out"}`}
                style={{ "--c": CANDLE_COLORS[i % CANDLE_COLORS.length], "--i": i }}
                onClick={() => blow(i)}
                aria-label={on ? `Blow candle ${i + 1}` : `Candle ${i + 1} is out`}
              >
                <span className="flame" />
                {!on && (
                  <span className="smoke" aria-hidden="true">
                    <i /><i /><i />
                  </span>
                )}
              </button>
            ))}
          </div>
          <div className="tier t3"><span className="cake-text">{config.name}</span></div>
          <div className="tier t2" />
          <div className="tier t1" />
          <div className="plate" />
        </div>
      </div>

      <p className="cake-status" key={remaining}>
        {remaining > 0
          ? `${remaining} candle${remaining > 1 ? "s" : ""} left — click karo ya sab ek saath bujhao!`
          : "Wish granted! ✨🎉"}
      </p>

      <div className="btn-row">
        {remaining > 0 ? (
          <button className="btn btn-primary" onClick={blowAll}>Blow all 💨</button>
        ) : (
          <button className="btn btn-primary" onClick={relight}>Light again 🔥</button>
        )}
      </div>

      <Popup
        open={popup}
        onClose={() => setPopup(false)}
        emoji="🌟"
        title="Wish Granted!"
        actionLabel="Ameen 🤲"
      >
        Jo bhi maanga hai {config.name}, Allah woh sab poora kare. <br />
        Happy Birthday! 🎂
      </Popup>
    </section>
  );
}
