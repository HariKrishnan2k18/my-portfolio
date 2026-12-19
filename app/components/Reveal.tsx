"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  dir?: "up" | "down" | "left" | "right" | "zoom";
  delay?: number;
  duration?: number;
  className?: string;
  as?: "div" | "li" | "article" | "section";
};

/**
 * Scroll-triggered entrance animation (WOW.js equivalent).
 * Uses React state so parent re-renders never strip the visible class.
 */
export default function Reveal({
  children,
  dir = "up",
  delay = 0,
  duration = 0.85,
  className = "",
  as = "div",
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      {
        threshold: 0.05,
        rootMargin: "0px 0px -50px 0px",
      },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Tag = as;
  return (
    <Tag
      ref={ref as never}
      data-dir={dir}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{
        transitionDelay: `${delay}s`,
        transitionDuration: `${duration}s`,
      }}
    >
      {children}
    </Tag>
  );
}
