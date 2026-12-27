"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Closes an open box when the visitor clicks somewhere else or presses Escape.
export function CloseOutside({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (keep?: EventTarget | null) => {
      for (const box of ref.current?.querySelectorAll<HTMLDetailsElement>("details[open]") ?? []) {
        if (!(keep instanceof Node && box.contains(keep))) box.open = false;
      }
    };
    const onPointer = (event: Event) => {
      // Another skill closes this one by itself.
      if (event.target instanceof Element && event.target.closest("summary")) return;
      close(event.target);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return <div ref={ref}>{children}</div>;
}
