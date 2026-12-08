"use client";

import { useEffect, useState } from "react";

export default function Typewriter({ text, speed = 45, delay = 0, className = "" }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    setN(0);
    let i = 0;
    let iv;
    const t = setTimeout(() => {
      iv = setInterval(() => {
        i += 1;
        setN(i);
        if (i >= text.length) clearInterval(iv);
      }, speed);
    }, delay);
    return () => {
      clearTimeout(t);
      clearInterval(iv);
    };
  }, [text, speed, delay]);

  return (
    <span className={`typewriter ${className}`} aria-label={text}>
      <span aria-hidden="true">{text.slice(0, n)}</span>
      <span className={`caret ${n >= text.length ? "done" : ""}`} aria-hidden="true">|</span>
    </span>
  );
}
