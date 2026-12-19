"use client";

import { useEffect, useRef } from "react";

/** Two-part "magic" cursor: a dot that tracks the pointer and a trailing ring. */
export default function MagicCursor() {
  const inner = useRef<HTMLDivElement>(null);
  const outer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;

    const onMove = (e: MouseEvent) => {
      const t = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      if (inner.current) inner.current.style.transform = t;
      if (outer.current) outer.current.style.transform = t;
    };
    const onOver = (e: MouseEvent) => {
      const hovering = !!(e.target as HTMLElement).closest("a, button, [role='button'], input, textarea");
      inner.current?.classList.toggle("is-hover", hovering);
      outer.current?.classList.toggle("is-hover", hovering);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
    };
  }, []);

  return (
    <>
      <div ref={outer} className="cursor-outer" aria-hidden />
      <div ref={inner} className="cursor-inner" aria-hidden />
    </>
  );
}
