"use client";

import { useEffect, useState } from "react";
import { navLinks, site } from "../data/site";

/** Synthesizes a subtle UI click sound on mobile menu open/close. */
function playMenuTone(opening: boolean) {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(opening ? 520 : 340, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(opening ? 760 : 220, ctx.currentTime + 0.06);
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.07);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.075);
    setTimeout(() => ctx.close().catch(() => {}), 150);
  } catch {
    // Ignore audio errors if blocked by browser policy
  }
}

function Hamburger({ open, onClick }: { open: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      onClick={onClick}
      className="relative h-6 w-[30px] cursor-pointer"
    >
      <span
        className={`absolute left-0 top-[4px] h-[2px] w-[30px] bg-ink transition-all duration-300 ${
          open ? "top-[11px] rotate-45" : ""
        }`}
      />
      <span
        className={`absolute left-0 top-[11px] h-[2px] w-[30px] bg-ink transition-all duration-300 ${
          open ? "-translate-x-3 opacity-0" : ""
        }`}
      />
      <span
        className={`absolute left-0 top-[18px] h-[2px] w-[30px] bg-ink transition-all duration-300 ${
          open ? "top-[11px] -rotate-45" : ""
        }`}
      />
    </button>
  );
}

function Logo() {
  return (
    <a
      href="#home"
      className="bg-gradient-to-r from-[#d1701f] via-[#e84393] to-[#6c5ce7] bg-clip-text font-heading text-xl font-extrabold tracking-tight text-transparent transition-opacity hover:opacity-85 sm:text-2xl"
      style={{ fontFamily: "var(--font-poppins)" }}
    >
      {site.name.split(" ")[0]}
    </a>
  );
}

export default function Topbar() {
  const [scrolled, setScrolled] = useState(false);
  const [desktopOpen, setDesktopOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const offset = window.scrollY + window.innerHeight * 0.35;
      let current = "home";
      for (const { id } of navLinks) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= offset) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleDesktop = () => {
    setDesktopOpen((prev) => {
      playMenuTone(!prev);
      return !prev;
    });
  };

  const toggleMobile = () => {
    setMobileOpen((prev) => {
      playMenuTone(!prev);
      return !prev;
    });
  };

  const linkClass = (id: string) =>
    `font-medium transition-colors duration-300 hover:text-accent ${active === id ? "text-accent" : "text-ink"}`;

  return (
    <>
      {/* Desktop: clean logo on left, slide-out menu + hamburger on right */}
      <header
        className={`fixed inset-x-0 top-0 z-40 hidden transition-all duration-300 lg:block ${
          scrolled ? "bg-surface/95 shadow-[0_0_20px_rgba(0,0,0,0.08)] backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="container-x flex items-center justify-between py-5">
          <Logo />
          <div className="flex items-center gap-7">
            <nav
              aria-label="Primary"
              className={`overflow-hidden transition-all duration-300 ${
                desktopOpen ? "max-w-[700px] opacity-100" : "pointer-events-none max-w-0 opacity-0"
              }`}
            >
              <ul
                className="flex items-center gap-7 whitespace-nowrap text-[15px]"
                style={{ fontFamily: "var(--font-poppins)" }}
              >
                {navLinks.map(({ id, label }) => (
                  <li key={id}>
                    <a href={`#${id}`} onClick={() => setDesktopOpen(false)} className={linkClass(id)}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <Hamburger open={desktopOpen} onClick={toggleDesktop} />
          </div>
        </div>
      </header>

      {/* Mobile */}
      <header className="fixed inset-x-0 top-0 z-40 lg:hidden">
        <div className="flex items-center justify-between border-b border-ink/10 bg-surface/95 px-5 py-3.5 backdrop-blur-md sm:px-8">
          <Logo />
          <Hamburger open={mobileOpen} onClick={toggleMobile} />
        </div>
        <div
          className={`grid bg-surface transition-[grid-template-rows] duration-300 ${
            mobileOpen ? "grid-rows-[1fr] shadow-md" : "grid-rows-[0fr]"
          }`}
        >
          <ul className="overflow-hidden px-6" style={{ fontFamily: "var(--font-poppins)" }}>
            {navLinks.map(({ id, label }) => (
              <li key={id} className="py-1.5 first:pt-4 last:pb-5">
                <a href={`#${id}`} onClick={() => setMobileOpen(false)} className={linkClass(id)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </header>
    </>
  );
}
