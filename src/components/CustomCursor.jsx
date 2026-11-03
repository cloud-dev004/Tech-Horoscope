import { useEffect, useRef, useState } from "react";

/**
 * Ultra-smooth Custom Cursor.
 * Uses a single requestAnimationFrame loop with translate3d and lerp interpolation.
 * Automatically disabled on touch screens and when prefers-reduced-motion is active.
 * Retains standard interactive cursors on links and form controls.
 */
const CustomCursor = () => {
  const cursorRef = useRef(null);
  const [isEnabled, setIsEnabled] = useState(false);

  useEffect(() => {
    // Disable on touch devices or reduced-motion environments
    const isTouch =
      window.matchMedia("(pointer: coarse)").matches ||
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (isTouch || prefersReducedMotion) {
      return;
    }

    setIsEnabled(true);

    let mouseX = -100;
    let mouseY = -100;
    let currentX = -100;
    let currentY = -100;
    let isHoveringInteractive = false;
    let rafId = null;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Check if hovering interactive element
      const target = e.target;
      isHoveringInteractive = Boolean(
        target &&
          target.closest?.(
            'a, button, input, textarea, select, [role="button"], label, .cursor-pointer',
          ),
      );
    };

    const handleMouseLeave = () => {
      mouseX = -100;
      mouseY = -100;
    };

    // Smooth lerp loop
    const render = () => {
      // 0.22 lerp factor for snappy, responsive trailing
      currentX += (mouseX - currentX) * 0.22;
      currentY += (mouseY - currentY) * 0.22;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX - 5}px, ${currentY - 5}px, 0px) scale(${
          isHoveringInteractive ? 1.6 : 1
        })`;
        cursorRef.current.style.opacity = mouseX < 0 ? "0" : isHoveringInteractive ? "0.45" : "0.75";
      }

      rafId = requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave, { passive: true });
    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  if (!isEnabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-[#D72638] pointer-events-none z-[99999] transition-transform duration-75 will-change-transform shadow-[0_0_8px_rgba(215,38,56,0.6)]"
      style={{
        transform: "translate3d(-100px, -100px, 0)",
      }}
    />
  );
};

export default CustomCursor;
