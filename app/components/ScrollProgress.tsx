"use client";

import { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";

/**
 * Top scroll-progress bar and floating scroll-to-top button
 * that smoothly animates in once the user scrolls past the hero.
 */
export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0);
      setShowTop(scrollTop > 400);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-transparent">
        <div
          className="h-full bg-accent transition-[width] duration-75 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <button
        type="button"
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`scroll-top-btn fixed bottom-6 right-6 z-40 grid h-12 w-12 cursor-pointer place-items-center rounded-full bg-accent text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
        }`}
      >
        <FiArrowUp className="h-5 w-5" />
      </button>
    </>
  );
}
