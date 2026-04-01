"use client";

import { useEffect } from "react";

/**
 * SpotlightProvider
 * ─────────────────
 * Single global mouse-move listener that updates CSS custom properties
 * on the document root. All `.spotlight-card` elements read these vars
 * to render a radial glow that follows the cursor.
 *
 * Performance: ONE listener on `window`, zero React re-renders.
 */
export function SpotlightProvider() {
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return null; // Render-invisible — pure side-effect component.
}
