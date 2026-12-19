import { about, site } from "../data/site";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

function ExperienceBadge() {
  return (
    <div className="absolute -bottom-8 right-2 z-[1] h-[135px] w-[135px] overflow-hidden rounded-full bg-card shadow-[0_0_20px_rgba(0,0,0,0.08)] sm:-bottom-8 sm:-right-6 sm:h-[180px] sm:w-[180px] lg:-bottom-10 lg:-right-10 lg:h-[210px] lg:w-[210px]">
      <span className="experience-year absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 !text-[46px] sm:!text-[60px] lg:!text-[70px]">
        {site.yearsOfExperience}
      </span>
      <svg viewBox="0 0 300 300" className="rotate-slow absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <path id="circlePath" d="M 150,150 m -105,0 a 105,105 0 1,1 210,0 a 105,105 0 1,1 -210,0" />
        </defs>
        <text className="fill-ink font-heading text-[19px] uppercase tracking-[2.5px]">
          <textPath href="#circlePath">Years of best and successful work experience •</textPath>
        </text>
      </svg>
    </div>
  );
}

export default function About() {
  const aboutPhoto = site.aboutAvatar || site.avatar;
  return (
    <section id="about" className="py-12 sm:py-16 lg:py-24">
      <div className="container-x flex flex-col items-center gap-14 lg:flex-row lg:gap-16 xl:gap-20">
        <Reveal dir="left" className="mx-auto w-full max-w-[440px] shrink-0 lg:mx-0 lg:w-[44%] lg:max-w-none">
          <div className="relative">
            <div
              className="relative aspect-square w-full rounded-[10px] bg-cover bg-top"
              style={
                aboutPhoto
                  ? { backgroundImage: `url(${aboutPhoto})` }
                  : {
                      backgroundImage:
                        "radial-gradient(circle at 30% 20%, rgba(255,255,255,.35), transparent 40%), linear-gradient(160deg, #f6d365, var(--accent) 60%, #5e3a1a)",
                    }
              }
            >
              {!aboutPhoto && (
                <span className="absolute inset-0 grid place-items-center font-heading text-[110px] font-black text-white/80">
                  {site.initials}
                </span>
              )}
            </div>
            <ExperienceBadge />
          </div>
        </Reveal>

        <Reveal dir="right" className="lg:w-1/2">
          <SectionTitle label="About Me" title={about.title} />
          <div className="w-full pt-8">
            {about.paragraphs.map((p) => (
              <p key={p} className="mb-4">
                {p}
              </p>
            ))}
            <ul className="mt-2 space-y-1">
              {about.bullets.map((b) => (
                <li key={b} className="flex gap-3">
                  <span aria-hidden>👍</span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
