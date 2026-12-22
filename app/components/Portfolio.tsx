"use client";

import { useCallback, useEffect, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiExternalLink, FiX } from "react-icons/fi";
import { projects, type Project } from "../data/site";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

function Cover({ project, className = "" }: { project: Project; className?: string }) {
  const [from, to] = project.gradient;
  const img = project.images?.[0];
  return (
    <div
      className={`grid place-items-center rounded-[10px] bg-cover bg-center ${className}`}
      style={{ backgroundImage: img ? `url(${img})` : `linear-gradient(135deg, ${from}, ${to})` }}
    >
      {!img && (
        <span className="px-6 text-center font-heading text-3xl font-extrabold text-white drop-shadow-md">
          {project.title}
        </span>
      )}
    </div>
  );
}

function Lightbox({ project, onClose }: { project: Project; onClose: () => void }) {
  const hasRealImages = Boolean(project.images && project.images.length > 0);
  const total = hasRealImages ? project.images!.length : project.slides.length;
  const [index, setIndex] = useState(0);

  const go = useCallback((d: number) => setIndex((i) => (total ? (i + d + total) % total : 0)), [total]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [go, onClose]);

  const currentSlide = project.slides[index] ?? project.slides[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[10px] bg-card"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white/90 text-black shadow transition hover:rotate-90"
        >
          <FiX className="h-5 w-5" />
        </button>

        <div className="relative h-[210px] bg-neutral-100 sm:h-[270px]">
          {hasRealImages ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.images![index]}
              alt={`${project.title} screenshot ${index + 1}`}
              className="h-full w-full object-contain"
            />
          ) : (
            <div
              className="flex h-full w-full flex-col items-center justify-center p-8 text-center text-white"
              style={{
                backgroundImage: `linear-gradient(135deg, ${currentSlide.gradient[0]}, ${currentSlide.gradient[1]})`,
              }}
            >
              <span className="mb-2 rounded-full bg-black/20 px-4 py-1 text-xs font-semibold uppercase tracking-widest">
                {project.title} • Screen {index + 1}
              </span>
              <h4 className="font-heading text-2xl font-extrabold !text-white sm:text-4xl">
                {currentSlide.caption}
              </h4>
            </div>
          )}

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/90 text-black shadow transition hover:scale-105"
              >
                <FiChevronLeft />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/90 text-black shadow transition hover:scale-105"
              >
                <FiChevronRight />
              </button>
              <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-0.5 text-sm text-white">
                {index + 1} / {total}
              </span>
            </>
          )}
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-xl sm:text-2xl">{project.title}</h3>
              <span className="font-heading text-sm text-accent">{project.subtitle}</span>
            </div>
            {total > 1 && (
              <div className="flex items-center gap-2">
                {Array.from({ length: total }).map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    className={`h-2.5 cursor-pointer rounded-full transition-all ${
                      i === index ? "w-7 bg-accent" : "w-2.5 bg-ink/20 hover:bg-ink/40"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
          <p className="mt-2.5 text-sm leading-relaxed sm:text-[15px]">{project.description}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full bg-soft px-3 py-0.5 font-heading text-xs font-medium text-ink/80"
              >
                {t}
              </span>
            ))}
          </div>
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent mt-4 inline-flex items-center gap-2"
            >
              <span>Visit project</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [open, setOpen] = useState<Project | null>(null);

  return (
    <section id="portfolio" className="bg-soft py-[60px] lg:pb-[100px] lg:pt-[140px]">
      <div className="container-x">
        <SectionTitle label="Projects" title="Enterprise & personal projects I've built" />
        <ul className="grid grid-cols-1 gap-x-[50px] gap-y-[50px] pt-[60px] sm:grid-cols-2 lg:grid-cols-3 lg:pt-[97px]">
          {projects.map((project, i) => (
            <Reveal as="li" key={project.title} delay={0.1 + (i % 3) * 0.15} className="relative">
              <button
                type="button"
                onClick={() => setOpen(project)}
                className="pf-card group relative block w-full cursor-pointer text-left"
                aria-label={`Open ${project.title}`}
              >
                <div className="pf-media">
                  <Cover project={project} className="aspect-square w-full" />
                </div>
                <div className="pointer-events-none absolute inset-0 z-[2] rounded-[10px] bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-all duration-300 group-hover:from-black/90 group-hover:via-black/45" />
                <div className="pointer-events-none absolute bottom-6 left-6 right-6 z-[3] transition-transform duration-300 group-hover:-translate-y-1">
                  <h3 className="text-xl !text-white">{project.title}</h3>
                  <span className="font-heading text-sm text-white/85">{project.subtitle}</span>
                </div>
              </button>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute right-4 top-4 z-[4] inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 font-heading text-xs font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110"
                >
                  <span>Live Demo</span>
                  <FiExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </Reveal>
          ))}
        </ul>
      </div>
      {open && <Lightbox project={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
