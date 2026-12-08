"use client";

import { useEffect, useRef, useState } from "react";

// "Happy Birthday" tune — Web Audio se generate hoti hai, koi mp3 file nahi chahiye
const N = {
  G4: 392, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99,
};
const SONG = [
  ["G4", 0.75], ["G4", 0.25], ["A4", 1], ["G4", 1], ["C5", 1], ["B4", 2],
  ["G4", 0.75], ["G4", 0.25], ["A4", 1], ["G4", 1], ["D5", 1], ["C5", 2],
  ["G4", 0.75], ["G4", 0.25], ["G5", 1], ["E5", 1], ["C5", 1], ["B4", 1], ["A4", 2],
  ["F5", 0.75], ["F5", 0.25], ["E5", 1], ["C5", 1], ["D5", 1], ["C5", 3],
];

export default function MusicButton() {
  const [on, setOn] = useState(false);
  const ctxRef = useRef(null);
  const loopRef = useRef(null);

  function playOnce(ctx) {
    const beat = 0.34;
    let t = ctx.currentTime + 0.05;
    const master = ctx.createGain();
    master.gain.value = 0.16;
    master.connect(ctx.destination);

    for (const [note, len] of SONG) {
      const dur = len * beat;
      [1, 2].forEach((mult, k) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = k ? "sine" : "triangle";
        osc.frequency.value = N[note] * mult;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(k ? 0.12 : 0.9, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, t + dur * 0.95);
        osc.connect(g).connect(master);
        osc.start(t);
        osc.stop(t + dur);
      });
      t += dur;
    }
    return (t - ctx.currentTime) * 1000;
  }

  function start() {
    if (ctxRef.current) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    ctxRef.current = ctx;
    const loop = () => {
      if (!ctxRef.current) return;
      const ms = playOnce(ctx);
      loopRef.current = setTimeout(loop, ms + 1200);
    };
    loop();
    setOn(true);
  }

  function stop() {
    clearTimeout(loopRef.current);
    ctxRef.current?.close();
    ctxRef.current = null;
    setOn(false);
  }

  useEffect(() => {
    const onEvent = (e) => e.detail?.action === "play" && start();
    window.addEventListener("birthday-music", onEvent);
    return () => {
      window.removeEventListener("birthday-music", onEvent);
      clearTimeout(loopRef.current);
      ctxRef.current?.close();
      ctxRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <button
      className={`music-btn ${on ? "on" : ""}`}
      onClick={on ? stop : start}
      aria-label={on ? "Pause birthday song" : "Play birthday song"}
    >
      <span className="music-icon">{on ? "🔊" : "🎵"}</span>
      <span className="music-label">{on ? "Pause song" : "Play song"}</span>
    </button>
  );
}
