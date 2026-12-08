"use client";

import { useEffect, useState } from "react";

export default function Countdown({ date, name }) {
  const [now, setNow] = useState(null);

  useEffect(() => {
    setNow(Date.now());
    const iv = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(iv);
  }, []);

  if (!date || now === null) return null;

  const target = new Date(`${date}T00:00:00`).getTime();
  const ms = target - now;

  if (now >= target && now < target + 86400000) {
    return <div className="today-badge">🎉 Aaj {name} ka birthday hai! 🎉</div>;
  }
  if (ms < 0) return null;

  const parts = [
    ["Days", Math.floor(ms / 86400000)],
    ["Hours", Math.floor((ms / 3600000) % 24)],
    ["Mins", Math.floor((ms / 60000) % 60)],
    ["Secs", Math.floor((ms / 1000) % 60)],
  ];

  return (
    <div className="countdown">
      {parts.map(([label, value]) => (
        <div className="cd-box" key={label}>
          <span className="cd-num" key={value}>{String(value).padStart(2, "0")}</span>
          <span className="cd-label">{label}</span>
        </div>
      ))}
    </div>
  );
}
