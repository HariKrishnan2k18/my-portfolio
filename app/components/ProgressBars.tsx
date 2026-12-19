"use client";

import { useEffect, useRef, useState } from "react";

export default function ProgressBars({ skills }: { skills: readonly { label: string; value: number }[] }) {
  const ref = useRef<HTMLDivElement>(null);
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
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="space-y-6">
      {skills.map(({ label, value }, i) => (
        <div key={label}>
          <div className="mb-1 flex justify-between font-heading text-ink">
            <span>{label}</span>
            <span>{value}%</span>
          </div>
          <div className="h-[7px] w-full rounded-full bg-ink/[0.09]">
            <div
              className="progress-bar h-full rounded-full bg-accent"
              style={{ width: visible ? `${value}%` : 0, transitionDelay: `${i * 80}ms` }}
              role="progressbar"
              aria-valuenow={value}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={label}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
