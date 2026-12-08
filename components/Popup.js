"use client";

import { useEffect } from "react";

export default function Popup({ open, onClose, emoji = "🎉", title, children, actionLabel = "Yay! 🎊", onAction }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose?.();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="popup-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="popup" onClick={(e) => e.stopPropagation()}>
        <span className="popup-shine" aria-hidden="true" />
        <span className="popup-confetti" aria-hidden="true">
          {Array.from({ length: 12 }).map((_, i) => (
            <i key={i} style={{ "--i": i }} />
          ))}
        </span>
        <button className="popup-close" onClick={onClose} aria-label="Close">×</button>
        <div className="popup-emoji">{emoji}</div>
        {title && <h2 className="popup-title">{title}</h2>}
        <div className="popup-body">{children}</div>
        <button className="btn btn-primary" onClick={onAction || onClose}>{actionLabel}</button>
      </div>
    </div>
  );
}
