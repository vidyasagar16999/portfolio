"use client";

import { useEffect, useRef } from "react";

// A field of dots that lights up around the mouse. It is decoration only.
export function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const move = (event: PointerEvent) => {
      const box = element.getBoundingClientRect();
      element.style.setProperty("--x", `${event.clientX - box.left}px`);
      element.style.setProperty("--y", `${event.clientY - box.top}px`);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return <div ref={ref} aria-hidden className="spotlight pointer-events-none absolute inset-0" />;
}
