"use client";

import { useCallback, useEffect, useState } from "react";
import PageHeader from "@/components/PageHeader";
import { config } from "@/data/config";
import { celebrate } from "@/lib/celebrate";

export default function Gallery() {
  const photos = config.photos;
  const [idx, setIdx] = useState(null);

  const close = useCallback(() => setIdx(null), []);
  const next = useCallback(() => setIdx((i) => (i + 1) % photos.length), [photos.length]);
  const prev = useCallback(() => setIdx((i) => (i - 1 + photos.length) % photos.length), [photos.length]);

  useEffect(() => {
    if (idx === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [idx, close, next, prev]);

  function open(i, e) {
    setIdx(i);
    celebrate("confetti", { x: e.clientX, y: e.clientY, count: 70 });
  }

  return (
    <section className="page">
      <PageHeader
        emoji="📸"
        title="Our Memories"
        subtitle={`Kuch yaadein, kuch pagalpan — ${config.name} edition. Click any photo!`}
      />

      <div className="gallery">
        {photos.map((p, i) => (
          <button
            key={p.src + i}
            className="polaroid"
            style={{ "--i": i, "--r": `${(i % 2 ? 1 : -1) * (2 + (i % 3))}deg` }}
            onClick={(e) => open(i, e)}
          >
            <span className="tape" aria-hidden="true" />
            <span className="polaroid-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src} alt={p.caption} loading="lazy" />
            </span>
            <span className="polaroid-caption">{p.caption}</span>
          </button>
        ))}
      </div>

      {idx !== null && (
        <div className="lightbox" onClick={close} role="dialog" aria-modal="true">
          <button className="lb-btn lb-close" onClick={close} aria-label="Close">×</button>
          <button className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous">‹</button>
          <figure className="lb-figure" key={idx} onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photos[idx].src} alt={photos[idx].caption} />
            <figcaption>
              {photos[idx].caption}
              <span className="lb-count">{idx + 1} / {photos.length}</span>
            </figcaption>
          </figure>
          <button className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next">›</button>
        </div>
      )}
    </section>
  );
}
