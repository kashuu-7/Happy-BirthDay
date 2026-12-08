"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Balloons from "@/components/Balloons";
import Popup from "@/components/Popup";
import Countdown from "@/components/Countdown";
import Typewriter from "@/components/Typewriter";
import { config } from "@/data/config";
import { celebrate, playMusic } from "@/lib/celebrate";

const FEATURES = [
  { href: "/gallery", emoji: "📸", title: "Memories", text: "Photos of the legend" },
  { href: "/wishes", emoji: "💌", title: "Wishes", text: "Cards & a secret letter" },
  { href: "/cake", emoji: "🎂", title: "Cake", text: "Blow the candles!" },
  { href: "/surprise", emoji: "🎁", title: "Surprise", text: "Open your gift" },
];

const FLOATERS = ["🎈", "🎉", "🎁", "✨", "🥳", "🎂", "💫", "🎊"];

export default function Home() {
  const [welcome, setWelcome] = useState(false);
  const title = "Happy Birthday";

  useEffect(() => {
    const t = setTimeout(() => setWelcome(true), 900);
    return () => clearTimeout(t);
  }, []);

  function openGift() {
    setWelcome(false);
    playMusic();
    celebrate("mega");
  }

  return (
    <>
      <section className="hero">
        <Balloons count={10} />

        <div className="floating-emojis" aria-hidden="true">
          {FLOATERS.map((e, i) => (
            <span key={i} style={{ "--i": i }}>{e}</span>
          ))}
        </div>

        <div className="hero-content">
          <p className="hero-kicker">🎊 It&apos;s a special day 🎊</p>

          <h1 className="hero-title" aria-label={title}>
            {title.split("").map((ch, i) => (
              <span key={i} className="wave-letter" style={{ "--i": i }} aria-hidden="true">
                {ch === " " ? " " : ch}
              </span>
            ))}
          </h1>

          <h2 className="hero-name shimmer-text">{config.name}</h2>

          <p className="hero-tagline">
            <Typewriter text={config.tagline} delay={1400} speed={40} />
          </p>

          <Countdown date={config.birthday} name={config.name} />

          <div className="btn-row">
            <button className="btn btn-primary" onClick={() => celebrate("show", { duration: 5000 })}>
              Light the sky 🎆
            </button>
            <Link href="/gallery" className="btn btn-ghost">
              Start the tour →
            </Link>
          </div>
        </div>

        <div className="scroll-hint" aria-hidden="true">⌄</div>
      </section>

      <section className="features">
        {FEATURES.map((f, i) => (
          <Link key={f.href} href={f.href} className="feature-card" style={{ "--i": i }}>
            <span className="feature-emoji">{f.emoji}</span>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
            <span className="feature-arrow">→</span>
          </Link>
        ))}
      </section>

      <Popup
        open={welcome}
        onClose={() => setWelcome(false)}
        onAction={openGift}
        emoji="🎁"
        title={`Hey ${config.name}!`}
        actionLabel="Open it 🎉"
      >
        Kisi ne tumhare liye kuch bohot khaas banaya hai... <br />
        Ready ho? 👀
      </Popup>
    </>
  );
}
