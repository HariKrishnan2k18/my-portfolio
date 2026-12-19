import { FiAward, FiBookOpen, FiBriefcase } from "react-icons/fi";
import { certifications, education, experiences } from "../data/site";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

export default function Experience() {
  return (
    <section id="experience" className="bg-soft py-12 sm:py-16 lg:py-20">
      <div className="container-x">
        <SectionTitle label="Experience" title="5 years delivering enterprise React & Next.js applications" />

        {/* Work Experience Timeline */}
        <div className="mt-8 grid gap-6 sm:mt-10 lg:grid-cols-2 lg:gap-8">
          {experiences.map((exp, i) => (
            <Reveal
              key={exp.company}
              dir={i % 2 === 0 ? "left" : "right"}
              delay={i * 0.12}
              className="flex flex-col rounded-[10px] bg-card p-5 shadow-[0_0_20px_rgba(0,0,0,0.08)] sm:p-7"
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent/10 text-accent">
                    <FiBriefcase className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-xl">{exp.company}</h3>
                    <p className="font-heading text-sm font-medium text-accent">{exp.designation}</p>
                  </div>
                </div>
                <span className="rounded-full bg-soft px-3.5 py-1 font-heading text-xs font-semibold text-ink/80">
                  {exp.period}
                </span>
              </div>

              <p className="mb-5 font-heading text-xs uppercase tracking-wider text-body">{exp.location}</p>

              <ul className="space-y-3 text-[15px] leading-relaxed">
                {exp.highlights.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        {/* Education & Certifications */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2 lg:gap-8">
          <Reveal dir="up" className="rounded-[10px] bg-card p-5 shadow-[0_0_20px_rgba(0,0,0,0.08)] sm:p-7">
            <div className="mb-5 flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent/10 text-accent">
                <FiBookOpen className="h-5 w-5" />
              </span>
              <h3 className="text-xl">Education</h3>
            </div>
            <p className="font-heading text-lg font-semibold text-ink">{education.degree}</p>
            <p className="mt-1 text-body">{education.institution}</p>
            <div className="mt-4 flex flex-wrap gap-3 font-heading text-xs font-medium">
              <span className="rounded-full bg-soft px-3.5 py-1 text-ink/80">{education.period}</span>
              <span className="rounded-full bg-soft px-3.5 py-1 text-ink/80">
                Languages: {education.languages}
              </span>
            </div>
          </Reveal>

          <Reveal dir="up" delay={0.12} className="rounded-[10px] bg-card p-5 shadow-[0_0_20px_rgba(0,0,0,0.08)] sm:p-7">
            <div className="mb-5 flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent/10 text-accent">
                <FiAward className="h-5 w-5" />
              </span>
              <h3 className="text-xl">Certifications</h3>
            </div>
            <ul className="space-y-3 text-[15px]">
              {certifications.map((cert) => (
                <li key={cert.title} className="flex flex-col gap-0.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                  <span className="text-ink/90">{cert.title}</span>
                  <span className="shrink-0 font-heading text-xs font-semibold text-accent">
                    {cert.issuer} • {cert.year}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
