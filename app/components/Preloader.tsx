"use client";

import { useEffect, useState } from "react";

/** Split-screen vertical line preloader matching the original template. */
export default function Preloader() {
  const [phase, setPhase] = useState<"loading" | "done" | "gone">("loading");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("done"), 650);
    const t2 = setTimeout(() => setPhase("gone"), 1350);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div className={`preloader ${phase === "done" ? "is-done" : ""}`} aria-hidden="true">
      <div className="loader-line" />
    </div>
  );
}
