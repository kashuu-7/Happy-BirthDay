"use client";

import { useEffect, useRef } from "react";

const COLORS = ["#ff4d6d", "#ffd166", "#06d6a0", "#4cc9f0", "#c77dff", "#ff9f1c", "#ffffff", "#f72585"];
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[(Math.random() * arr.length) | 0];

/**
 * Full-screen canvas: fireworks (patakhe), sparks aur confetti.
 * Trigger: celebrate("show" | "fireworks" | "burst" | "confetti" | "mega")
 */
export default function Celebration() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let W = 0;
    let H = 0;
    let raf = 0;
    const timers = new Set();
    const rockets = [];
    const sparks = [];
    const bits = [];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function later(fn, ms) {
      const t = setTimeout(() => {
        timers.delete(t);
        fn();
      }, ms);
      timers.add(t);
    }

    function launch(x) {
      const g = 0.12;
      const h = rand(H * 0.45, H * 0.8);
      rockets.push({
        x: x ?? rand(W * 0.1, W * 0.9),
        y: H + 10,
        vx: rand(-0.7, 0.7),
        vy: -Math.sqrt(2 * g * h),
        g,
        color: pick(COLORS),
        trail: [],
      });
    }

    function explode(x, y, color, count = rand(80, 120), power = 1) {
      if (sparks.length > 3000) return;
      const ring = Math.random() < 0.35;
      const second = Math.random() < 0.5 ? pick(COLORS) : color;
      for (let i = 0; i < count; i++) {
        const a = (Math.PI * 2 * i) / count + (ring ? 0 : rand(-0.2, 0.2));
        const sp = (ring ? 5 : rand(1, 6.5)) * power;
        sparks.push({
          x, y, px: x, py: y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          life: 1,
          decay: rand(0.008, 0.018),
          color: i % 3 === 0 ? second : color,
          size: rand(1.4, 2.8),
        });
      }
    }

    function makeBit(x, y, vx, vy) {
      return {
        x, y, vx, vy,
        w: rand(6, 11), h: rand(8, 16),
        rot: rand(0, Math.PI * 2), vr: rand(-0.2, 0.2),
        color: pick(COLORS), wobble: rand(0, Math.PI * 2),
      };
    }

    function confettiRain(count = 160) {
      for (let i = 0; i < count; i++) bits.push(makeBit(rand(0, W), rand(-H * 0.6, -10), rand(-1, 1), rand(1, 3)));
    }

    function confettiBurst(x, y, count = 120) {
      for (let i = 0; i < count; i++) {
        const a = rand(-Math.PI * 0.95, -Math.PI * 0.05);
        const sp = rand(4, 13);
        bits.push(makeBit(x, y, Math.cos(a) * sp, Math.sin(a) * sp));
      }
    }

    function show(duration = 4500, rate = 260) {
      launch();
      const id = setInterval(() => {
        launch();
        if (Math.random() < 0.45) launch();
      }, rate);
      timers.add(id);
      later(() => {
        clearInterval(id);
        timers.delete(id);
      }, duration);
    }

    function onCelebrate(e) {
      const d = e.detail || {};
      switch (d.type) {
        case "show":
          show(d.duration, d.rate);
          break;
        case "fireworks":
          for (let i = 0; i < (d.count || 5); i++) later(() => launch(), i * 220);
          break;
        case "burst":
          explode(d.x ?? W / 2, d.y ?? H / 2, d.color || pick(COLORS), d.count || 90, d.power || 1);
          break;
        case "confetti":
          if (d.x != null) confettiBurst(d.x, d.y, d.count);
          else confettiRain(d.count);
          break;
        case "mega":
          show(d.duration || 6000, 200);
          confettiRain(220);
          break;
        default:
          break;
      }
    }

    // Kahin bhi click karo to chhoti si sparkle
    function onPointer(e) {
      if (e.target.closest && e.target.closest("button, a, input, textarea")) return;
      explode(e.clientX, e.clientY, pick(COLORS), 22, 0.45);
    }

    function tick() {
      ctx.clearRect(0, 0, W, H);
      ctx.lineCap = "round";
      ctx.globalCompositeOperation = "lighter";

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 10) r.trail.shift();
        r.x += r.vx;
        r.y += r.vy;
        r.vy += r.g;
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.moveTo(r.trail[0].x, r.trail[0].y);
        for (const p of r.trail) ctx.lineTo(p.x, p.y);
        ctx.strokeStyle = r.color;
        ctx.lineWidth = 2.5;
        ctx.stroke();
        if (r.vy >= -0.5) {
          explode(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.px = s.x;
        s.py = s.y;
        s.vx *= 0.975;
        s.vy = s.vy * 0.975 + 0.05;
        s.x += s.vx;
        s.y += s.vy;
        s.life -= s.decay;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = s.life;
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.size;
        ctx.beginPath();
        ctx.moveTo(s.px - s.vx * 2, s.py - s.vy * 2);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
      }

      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      for (let i = bits.length - 1; i >= 0; i--) {
        const b = bits[i];
        b.vx *= 0.985;
        b.vy = b.vy * 0.985 + 0.12;
        b.wobble += 0.1;
        b.x += b.vx + Math.sin(b.wobble) * 0.6;
        b.y += b.vy;
        b.rot += b.vr;
        if (b.y > H + 30) {
          bits.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.rot);
        ctx.scale(1, Math.cos(b.wobble));
        ctx.fillStyle = b.color;
        ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
        ctx.restore();
      }

      raf = requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("celebrate", onCelebrate);
    window.addEventListener("pointerdown", onPointer);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach((t) => clearTimeout(t));
      window.removeEventListener("resize", resize);
      window.removeEventListener("celebrate", onCelebrate);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  return <canvas ref={ref} className="celebration-canvas" aria-hidden="true" />;
}
