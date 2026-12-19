"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
  FiBriefcase,
  FiCode,
  FiCornerUpLeft,
  FiCpu,
  FiHome,
  FiMail,
  FiMoon,
  FiSun,
  FiUser,
  FiX,
} from "react-icons/fi";
import {
  SiBootstrap,
  SiCss,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJest,
  SiJira,
  SiMongodb,
  SiMui,
  SiNextdotjs,
  SiNodedotjs,
  SiNpm,
  SiReact,
  SiRedux,
  SiStorybook,
  SiTailwindcss,
  SiTypescript,
  SiVitest,
} from "react-icons/si";
import type { IconType } from "react-icons";
import { navLinks } from "../data/site";

const PREF_EVENT = "portfolio-pref-change";

function subscribeDark(cb: () => void) {
  window.addEventListener(PREF_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(PREF_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

const navIcons: Record<(typeof navLinks)[number]["id"], IconType> = {
  home: FiHome,
  about: FiUser,
  experience: FiBriefcase,
  service: FiCpu,
  portfolio: FiCode,
  contact: FiMail,
};

const popupSkills: { label: string; Icon: IconType; color: string }[] = [
  { label: "HTML5", Icon: SiHtml5, color: "#E34F26" },
  { label: "CSS", Icon: SiCss, color: "#1572B6" },
  { label: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
  { label: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { label: "React.js", Icon: SiReact, color: "#61DAFB" },
  { label: "Next.js", Icon: SiNextdotjs, color: "currentColor" },
  { label: "Redux Toolkit", Icon: SiRedux, color: "#764ABC" },
  { label: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
  { label: "Bootstrap", Icon: SiBootstrap, color: "#7952B3" },
  { label: "Material UI", Icon: SiMui, color: "#007FFF" },
  { label: "Storybook", Icon: SiStorybook, color: "#FF4785" },
  { label: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
  { label: "Express.js", Icon: SiExpress, color: "currentColor" },
  { label: "MongoDB", Icon: SiMongodb, color: "#47A248" },
  { label: "Vitest", Icon: SiVitest, color: "#6E9F18" },
  { label: "Jest", Icon: SiJest, color: "#C21325" },
  { label: "Git", Icon: SiGit, color: "#F05032" },
  { label: "GitHub", Icon: SiGithub, color: "currentColor" },
  { label: "Figma", Icon: SiFigma, color: "#F24E1E" },
  { label: "npm", Icon: SiNpm, color: "#CB3837" },
  { label: "Jira", Icon: SiJira, color: "#0052CC" },
];

export default function FloatingDock() {
  const [active, setActive] = useState<string>("home");
  const [skillsOpen, setSkillsOpen] = useState(false);

  const darkStr = useSyncExternalStore(
    subscribeDark,
    () => localStorage.getItem("portfolio-dark") ?? "false",
    () => "false",
  );
  const dark = darkStr === "true";

  useEffect(() => {
    const onScroll = () => {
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

  useEffect(() => {
    const openSkills = () => setSkillsOpen(true);
    window.addEventListener("portfolio-open-skills", openSkills);
    return () => window.removeEventListener("portfolio-open-skills", openSkills);
  }, []);

  useEffect(() => {
    if (!skillsOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSkillsOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [skillsOpen]);

  const toggleTheme = () => {
    localStorage.setItem("portfolio-dark", dark ? "false" : "true");
    window.dispatchEvent(new Event(PREF_EVENT));
  };

  return (
    <>
      {/* Skills Popup Modal */}
      {skillsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Skills"
          onClick={() => setSkillsOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-surface/92 px-4 pb-24 pt-10 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[80vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-ink/10 bg-card/95 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.14)] sm:p-10"
          >
            {/* Header row with back button, centered SKILLS title, and close button */}
            <div className="mb-8 flex items-center justify-between sm:mb-10">
              <button
                type="button"
                onClick={() => setSkillsOpen(false)}
                aria-label="Back"
                className="grid h-9 w-11 cursor-pointer place-items-center rounded-lg bg-soft text-ink/80 transition-colors hover:bg-accent hover:text-white"
              >
                <FiCornerUpLeft className="h-4 w-4" />
              </button>

              <h2 className="font-heading text-2xl font-extrabold uppercase tracking-wider text-ink sm:text-3xl">
                Skills
              </h2>

              <button
                type="button"
                onClick={() => setSkillsOpen(false)}
                aria-label="Close skills popup"
                className="grid h-9 w-9 cursor-pointer place-items-center rounded-lg bg-soft text-ink/80 transition-colors hover:bg-accent hover:text-white"
              >
                <FiX className="h-4 w-4" />
              </button>
            </div>

            {/* Rounded square skill tiles */}
            <ul className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              {popupSkills.map(({ label, Icon, color }) => (
                <li key={label} className="group relative flex flex-col items-center">
                  <div
                    title={label}
                    className="grid h-[68px] w-[68px] place-items-center rounded-2xl border border-ink/12 bg-surface shadow-[0_2px_10px_rgba(0,0,0,0.04)] transition-all duration-200 group-hover:-translate-y-1.5 group-hover:border-accent/40 group-hover:shadow-[0_10px_24px_rgba(0,0,0,0.1)] sm:h-[78px] sm:w-[78px]"
                  >
                    <Icon
                      className="h-8 w-8 text-ink transition-transform duration-200 group-hover:scale-110 sm:h-9 sm:w-9"
                      style={{ color }}
                      aria-label={label}
                    />
                  </div>
                  <span className="mt-1.5 font-heading text-[11px] font-medium text-ink/75 transition-colors group-hover:text-accent">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Floating bottom dock */}
      <nav
        aria-label="Floating dock navigation"
        className="fixed bottom-3 left-1/2 z-[60] -translate-x-1/2 sm:bottom-5"
      >
        <div className="floating-dock-pill flex items-center gap-1 rounded-full border border-ink/10 bg-surface/85 px-2 py-1.5 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-md sm:gap-1.5 sm:px-2.5 sm:py-2">
          {navLinks.map(({ id, label }) => {
            const Icon = navIcons[id];
            const isSkills = id === "service";
            const isActive = isSkills ? skillsOpen || active === id : !skillsOpen && active === id;

            if (isSkills) {
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSkillsOpen((o) => !o)}
                  aria-label={label}
                  aria-expanded={skillsOpen}
                  className={`floating-dock-btn group relative grid h-10 w-10 cursor-pointer place-items-center rounded-full transition-all duration-200 hover:-translate-y-1 hover:scale-110 sm:h-11 sm:w-11 ${
                    isActive
                      ? "bg-accent text-white shadow-sm"
                      : "bg-soft/80 text-ink/80 hover:bg-soft hover:text-accent"
                  }`}
                >
                  <Icon className="h-[18px] w-[18px] sm:h-[19px] sm:w-[19px]" />
                  <span className="dock-tooltip pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-ink px-2.5 py-1 font-heading text-[11px] font-medium text-surface opacity-0 shadow-sm transition-all duration-200 group-hover:-top-10 group-hover:opacity-100">
                    {label}
                  </span>
                </button>
              );
            }

            return (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setSkillsOpen(false)}
                aria-label={label}
                className={`floating-dock-btn group relative grid h-10 w-10 place-items-center rounded-full transition-all duration-200 hover:-translate-y-1 hover:scale-110 sm:h-11 sm:w-11 ${
                  isActive
                    ? "bg-accent text-white shadow-sm"
                    : "bg-soft/80 text-ink/80 hover:bg-soft hover:text-accent"
                }`}
              >
                <Icon className="h-[18px] w-[18px] sm:h-[19px] sm:w-[19px]" />
                <span className="dock-tooltip pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-ink px-2.5 py-1 font-heading text-[11px] font-medium text-surface opacity-0 shadow-sm transition-all duration-200 group-hover:-top-10 group-hover:opacity-100">
                  {label}
                </span>
              </a>
            );
          })}

          <span className="mx-0.5 h-6 w-px bg-ink/15 sm:mx-1" aria-hidden />

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            className="floating-dock-btn group relative grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-soft/80 text-ink/80 transition-all duration-200 hover:-translate-y-1 hover:scale-110 hover:bg-soft hover:text-accent sm:h-11 sm:w-11"
          >
            {dark ? (
              <FiSun className="h-[18px] w-[18px] sm:h-[19px] sm:w-[19px]" />
            ) : (
              <FiMoon className="h-[18px] w-[18px] sm:h-[19px] sm:w-[19px]" />
            )}
            <span className="dock-tooltip pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-ink px-2.5 py-1 font-heading text-[11px] font-medium text-surface opacity-0 shadow-sm transition-all duration-200 group-hover:-top-10 group-hover:opacity-100">
              {dark ? "Light" : "Dark"}
            </span>
          </button>
        </div>
      </nav>
    </>
  );
}
