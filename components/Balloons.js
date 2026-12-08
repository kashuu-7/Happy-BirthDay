"use client";

import { useEffect, useRef, useState } from "react";
import { celebrate } from "@/lib/celebrate";

const COLORS = ["#ff4d6d", "#ffd166", "#06d6a0", "#4cc9f0", "#c77dff", "#ff9f1c", "#f72585"];

function makeBalloon(id, spread = true) {
  const dur = 12 + Math.random() * 10;
  return {
    id,
    x: Math.random() * 92,
    size: 46 + Math.random() * 34,
    dur,
    delay: spread ? -Math.random() * dur : 0,
    color: COLORS[(Math.random() * COLORS.length) | 0],
    popped: false,
  };
}

// Udte hue balloons — click karo to phat jaate hain 🎈💥
export default function Balloons({ count = 10 }) {
  const [items, setItems] = useState([]);
  const nextId = useRef(0);

  useEffect(() => {
    setItems(Array.from({ length: count }, () => makeBalloon(nextId.current++)));
  }, [count]);

  function pop(id, e) {
    const color = items.find((b) => b.id === id)?.color;
    celebrate("burst", { x: e.clientX, y: e.clientY, count: 60, color, power: 0.8 });
    setItems((list) => list.map((b) => (b.id === id ? { ...b, popped: true } : b)));
    setTimeout(() => {
      setItems((list) => list.map((b) => (b.id === id ? makeBalloon(nextId.current++, false) : b)));
    }, 450);
  }

  return (
    <div className="balloons" aria-hidden="true">
      {items.map((b) => (
        <button
          key={b.id}
          tabIndex={-1}
          className={`balloon ${b.popped ? "popped" : ""}`}
          style={{
            "--x": `${b.x}%`,
            "--size": `${b.size}px`,
            "--dur": `${b.dur}s`,
            "--delay": `${b.delay}s`,
            "--color": b.color,
          }}
          onClick={(e) => pop(b.id, e)}
        >
          <span className="balloon-body" />
        </button>
      ))}
    </div>
  );
}
