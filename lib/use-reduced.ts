"use client";
import { useEffect, useState } from "react";

/**
 * Hydration-safe reduced-motion flag: false on the server and first client render,
 * then follows the OS preference. Motion animations are also globally
 * shortened via <MotionConfig reducedMotion="user"> in app/providers.tsx.
 */
export function useReduced() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}
