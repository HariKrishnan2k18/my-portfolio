"use client";

import { useEffect, useState } from "react";
import { FiAward, FiChevronLeft, FiChevronRight, FiStar } from "react-icons/fi";
import { RiDoubleQuotesL } from "react-icons/ri";
import { achievements } from "../data/site";
import Reveal from "./Reveal";

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setActive((a) => (a + 1) % achievements.length), 6000);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section className="mb-[60px] overflow-hidden lg:mb-[150px]">
      {/* Giant looping background word */}
      <div className="my-20 select-none overflow-hidden lg:mb-[129px] lg:mt-[198px]" aria-hidden>
        <div className="marquee-track">
          {Array.from({ length: 6 }).map((_, i) => (
            <span
              key={i}
              className="px-[100px] font-heading text-[80px] font-extrabold leading-none text-ink/[0.06] sm:text-[120px] lg:text-[180px]"
            >
              Achievements
            </span>
          ))}
        </div>
      </div>

      <Reveal dir="up" className="container-x">
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative mx-auto max-w-[1150px] lg:left-[62px]"
        >
          <div className="grid">
            {achievements.map((item, i) => (
              <div
                key={item.author}
                className={`col-start-1 row-start-1 p-5 transition-opacity duration-700 lg:px-[125px] lg:py-[70px] ${
                  i === active ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
                aria-hidden={i !== active}
              >
                <div className="relative rounded-[10px] bg-card px-[30px] py-10 shadow-[0_0_20px_rgba(0,0,0,0.1)] sm:px-[50px] sm:py-[70px] lg:pb-[90px] lg:pl-[195px] lg:pr-[70px] lg:pt-[95px]">
                  {/* Award badge */}
                  <div
                    className={`mb-5 grid h-[60px] w-[60px] place-items-center overflow-hidden rounded-[10px] bg-gradient-to-br from-accent to-[#5e3a1a] transition-all duration-1000 lg:absolute lg:-left-[125px] lg:top-1/2 lg:mb-0 lg:h-[250px] lg:w-[250px] lg:-translate-y-1/2 ${
                      i === active ? "scale-100 opacity-100 delay-300" : "scale-110 opacity-0"
                    }`}
                  >
                    <FiAward className="h-8 w-8 text-white/90 lg:h-24 lg:w-24" />
                  </div>

                  <ul className="mb-6 flex gap-1 text-accent">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <li key={s}>
                        <FiStar className="h-[18px] w-[18px] fill-current" />
                      </li>
                    ))}
                  </ul>
                  <p className="mb-8 text-[17px] lg:text-[19px]">{item.text}</p>
                  <h3 className="text-lg">{item.author}</h3>
                  <span className="font-heading text-sm text-body">{item.job}</span>

                  <RiDoubleQuotesL className="absolute bottom-[60px] right-[70px] hidden h-[50px] w-[50px] text-ink/10 lg:block" />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-center gap-4 lg:-ml-[62px]">
            <button
              type="button"
              aria-label="Previous achievement"
              onClick={() => setActive((a) => (a - 1 + achievements.length) % achievements.length)}
              className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-ink/15 text-ink transition hover:border-accent hover:text-accent"
            >
              <FiChevronLeft />
            </button>
            <div className="flex gap-3">
              {achievements.map((item, i) => (
                <button
                  type="button"
                  key={item.author}
                  aria-label={`Show achievement ${i + 1}`}
                  onClick={() => setActive(i)}
                  className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
                    i === active ? "w-8 bg-accent" : "w-2.5 bg-ink/15 hover:bg-ink/30"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Next achievement"
              onClick={() => setActive((a) => (a + 1) % achievements.length)}
              className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-ink/15 text-ink transition hover:border-accent hover:text-accent"
            >
              <FiChevronRight />
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
