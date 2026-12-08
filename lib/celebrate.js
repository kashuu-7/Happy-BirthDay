// Kisi bhi page se fireworks / confetti chalane ke helpers
export function celebrate(type = "fireworks", opts = {}) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("celebrate", { detail: { type, ...opts } }));
}

export function playMusic() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("birthday-music", { detail: { action: "play" } }));
}
