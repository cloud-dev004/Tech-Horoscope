import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Lenis from "lenis";

// ── Smooth Scroll (Lenis) ─────────────────────────────────────────────────────
// Auto-disables smooth wheel physics if user prefers reduced motion
const prefersReduced =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const lenis = new Lenis({
  autoRaf: true,
  smoothWheel: !prefersReduced,
  lerp: prefersReduced ? 1 : 0.08,
  prevent: (node) =>
    node?.hasAttribute?.("data-lenis-prevent") ||
    Boolean(node?.closest?.("[data-lenis-prevent], .chatbot-panel")),
});

// Expose on window so Lenis can be paused/resumed by other code if ever needed.
window.__lenis = lenis;
// ─────────────────────────────────────────────────────────────────────────────

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
