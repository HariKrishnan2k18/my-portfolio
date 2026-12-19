"use client";

import { FiPlus } from "react-icons/fi";
import { heroSkills, site } from "../data/site";
import { skillIcons } from "./icons";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-soft pb-20 pt-[64px] lg:pb-8 lg:pt-[72px]"
    >
      <div className="container-x grid grid-cols-1 items-center gap-8 py-6 text-center sm:gap-10 sm:py-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 lg:py-8 lg:text-left">
        {/* Left column */}
        <div className="order-2 flex w-full min-w-0 flex-col gap-7 sm:gap-9 lg:order-1 lg:gap-11">
          <div className="hero-enter block overflow-hidden" style={{ animationDelay: "0.7s" }}>
            <h1 className="hero-job !leading-[1.15]">{site.role}</h1>
          </div>

          <p
            className="hero-enter mx-auto max-w-[680px] text-[15px] leading-[1.85] sm:text-[17px] lg:mx-0"
            style={{ animationDelay: "0.85s" }}
          >
            {site.heroIntro} Specialised in Micro Frontends (MFE), reusable Storybook design systems, RTK Query,
            automated testing, and high-performance React/Next.js architecture.
          </p>

          {/* Core tech stack */}
          <div
            className="hero-enter flex flex-col items-center gap-4 pt-6 lg:flex-row lg:items-center lg:gap-6 lg:pt-12"
            style={{ animationDelay: "1.0s" }}
          >
            <div className="shrink-0 font-heading text-[13px] font-medium leading-[1.4] text-ink/70 lg:border-r lg:border-ink/15 lg:pr-6">
              Core tech
              <br />
              stack
            </div>
            <ul className="flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
              {heroSkills.map((key) => {
                const { Icon, color, label } = skillIcons[key];
                return (
                  <li
                    key={key}
                    title={label}
                    className="grid h-[48px] w-[48px] shrink-0 place-items-center rounded-full bg-card shadow-[0_0_10px_rgba(0,0,0,0.08)] transition-transform hover:-translate-y-1 sm:h-[54px] sm:w-[54px]"
                  >
                    <Icon className="h-[20px] w-[20px] sm:h-[24px] sm:w-[24px]" style={{ color }} aria-label={label} />
                  </li>
                );
              })}
              <li>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new Event("portfolio-open-skills"))}
                  title="View all skills"
                  aria-label="View all skills"
                  className="group relative grid h-[48px] w-[48px] shrink-0 cursor-pointer place-items-center rounded-full border border-accent/30 bg-accent/10 text-accent shadow-[0_0_10px_rgba(0,0,0,0.08)] transition-all hover:-translate-y-1 hover:bg-accent hover:text-white sm:h-[54px] sm:w-[54px]"
                >
                  <FiPlus className="h-[20px] w-[20px] transition-transform duration-200 group-hover:rotate-90 sm:h-[22px] sm:w-[22px]" />
                  <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-ink px-2.5 py-1 font-heading text-[11px] font-medium text-surface opacity-0 shadow-sm transition-all duration-200 group-hover:-top-10 group-hover:opacity-100">
                    All Skills
                  </span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Right column: Morphing avatar */}
        <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
          <div className="hero-avatar-enter relative h-[230px] w-[230px] shrink-0 sm:h-[320px] sm:w-[320px] lg:h-[420px] lg:w-[420px] xl:h-[460px] xl:w-[460px]">
            <div
              className="morph-avatar absolute inset-0 grid place-items-center"
              style={
                site.avatar
                  ? { backgroundImage: `url(${site.avatar})`, backgroundPosition: "center top" }
                  : { backgroundImage: "linear-gradient(135deg, var(--accent), #ff5e94 55%, #9200ee)" }
              }
            >
              {!site.avatar && (
                <span className="font-heading text-6xl font-black text-white/90 sm:text-8xl lg:text-9xl">
                  {site.initials}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
