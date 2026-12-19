"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { FiMoon, FiMousePointer, FiSettings, FiSun } from "react-icons/fi";
import { accentColors, site } from "../data/site";

const PREF_EVENT = "portfolio-pref-change";

function subscribe(cb: () => void) {
  window.addEventListener(PREF_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(PREF_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

function useStoredPref(key: string, fallback: string) {
  const value = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(key) ?? fallback,
    () => fallback,
  );
  const setValue = (next: string) => {
    localStorage.setItem(key, next);
    window.dispatchEvent(new Event(PREF_EVENT));
  };
  return [value, setValue] as const;
}

/**
 * Floating settings drawer matching the template's color/cursor/theme switcher.
 * Persists choices in localStorage.
 */
export default function ThemeSettings() {
  const [open, setOpen] = useState(false);
  const [accent, setAccent] = useStoredPref("portfolio-accent", site.accent);
  const [darkStr, setDarkStr] = useStoredPref("portfolio-dark", "false");
  const [cursorStr, setCursorStr] = useStoredPref("portfolio-cursor", "show");

  const dark = darkStr === "true";
  const magicCursor = cursorStr !== "hide";

  useEffect(() => {
    document.documentElement.style.setProperty("--accent", accent);
  }, [accent]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    document.documentElement.setAttribute("data-magic-cursor", magicCursor ? "show" : "hide");
  }, [magicCursor]);

  return (
    <div
      className={`fixed right-0 top-[25%] z-40 flex items-start transition-transform duration-300 ${
        open ? "translate-x-0" : "translate-x-[210px]"
      }`}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Theme settings"
        aria-expanded={open}
        className="grid h-11 w-11 cursor-pointer place-items-center rounded-l-md bg-neutral-900 text-white shadow-lg"
      >
        <FiSettings className="h-5 w-5 animate-[spin_6s_linear_infinite]" />
      </button>

      <div className="w-[210px] rounded-bl-md bg-neutral-900 p-5 text-white shadow-xl">
        <p className="mb-3 font-heading text-xs font-semibold uppercase tracking-wider text-white/70">
          Unlimited Colors
        </p>
        <div className="mb-5 grid grid-cols-4 gap-2.5">
          {accentColors.map((c) => (
            <button
              key={c.name}
              type="button"
              onClick={() => setAccent(c.hex)}
              aria-label={`Use ${c.name} accent`}
              title={c.name}
              className={`h-7 w-7 cursor-pointer rounded-full transition-transform hover:scale-110 ${
                accent.toLowerCase() === c.hex.toLowerCase() ? "ring-2 ring-white ring-offset-2 ring-offset-black" : ""
              }`}
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>

        <p className="mb-2.5 font-heading text-xs font-semibold uppercase tracking-wider text-white/70">
          Theme Mode
        </p>
        <div className="mb-5 flex gap-2">
          <button
            type="button"
            onClick={() => setDarkStr("false")}
            className={`flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded px-2.5 py-1.5 text-xs font-medium transition ${
              !dark ? "bg-accent text-white" : "bg-white/10 text-white/70 hover:bg-white/20"
            }`}
          >
            <FiSun className="h-3.5 w-3.5" /> Light
          </button>
          <button
            type="button"
            onClick={() => setDarkStr("true")}
            className={`flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded px-2.5 py-1.5 text-xs font-medium transition ${
              dark ? "bg-accent text-white" : "bg-white/10 text-white/70 hover:bg-white/20"
            }`}
          >
            <FiMoon className="h-3.5 w-3.5" /> Dark
          </button>
        </div>

        <p className="mb-2.5 font-heading text-xs font-semibold uppercase tracking-wider text-white/70">
          Magic Cursor
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setCursorStr("show")}
            className={`flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded px-2.5 py-1.5 text-xs font-medium transition ${
              magicCursor ? "bg-accent text-white" : "bg-white/10 text-white/70 hover:bg-white/20"
            }`}
          >
            <FiMousePointer className="h-3.5 w-3.5" /> On
          </button>
          <button
            type="button"
            onClick={() => setCursorStr("hide")}
            className={`flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded px-2.5 py-1.5 text-xs font-medium transition ${
              !magicCursor ? "bg-accent text-white" : "bg-white/10 text-white/70 hover:bg-white/20"
            }`}
          >
            Off
          </button>
        </div>
      </div>
    </div>
  );
}
