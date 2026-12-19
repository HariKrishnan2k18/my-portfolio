"use client";

import { useState, type FormEvent } from "react";
import { FaWhatsapp } from "react-icons/fa";
import {
  FiArrowUpRight,
  FiDownload,
  FiFileText,
  FiGithub,
  FiInstagram,
  FiLinkedin,
  FiMail,
  FiPhone,
} from "react-icons/fi";
import { contact, site, socials } from "../data/site";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

const inputClass =
  "w-full rounded-xl border border-ink/8 bg-card px-5 py-3.5 text-ink shadow-[0_0_20px_rgba(0,0,0,0.05)] outline-none transition-all duration-200 placeholder:text-body focus:border-accent/50 focus:shadow-[0_8px_24px_rgba(0,0,0,0.08)]";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "error" | "sent">("idle");

  const phoneDigits = site.phone.replace(/\D/g, "");
  const linkedinUrl = socials.find((s) => s.icon === "linkedin")?.href ?? "https://www.linkedin.com/in/hari-krishnan-t";
  const githubUrl = socials.find((s) => s.icon === "github")?.href ?? "https://github.com/HariKrishnan2k18";

  const info = [
    { Icon: FiPhone, title: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
    { Icon: FiMail, title: "Mail", value: site.email, href: `mailto:${site.email}` },
  ];

  const socialCards = [
    {
      Icon: FaWhatsapp,
      title: "WhatsApp",
      subtitle: site.phone,
      href: `https://wa.me/${phoneDigits}`,
      color: "#25D366",
    },
    {
      Icon: FiLinkedin,
      title: "LinkedIn",
      subtitle: "hari-krishnan-t",
      href: linkedinUrl,
      color: "#0A66C2",
    },
    {
      Icon: FiGithub,
      title: "GitHub",
      subtitle: "HariKrishnan2k18",
      href: githubUrl,
      color: "var(--ink)",
    },
    {
      Icon: FiInstagram,
      title: "Instagram",
      subtitle: "@harikrishnan2k01",
      href: "https://www.instagram.com/harikrishnan2k01",
      color: "#E4405F",
    },
  ];

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name || !email || !message) {
      setStatus("error");
      return;
    }
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
    e.currentTarget.reset();
  }

  return (
    <section id="contact" className="bg-soft pb-24 pt-12 sm:pb-28 sm:pt-16 lg:pb-28 lg:pt-20">
      <div className="container-x">
        <SectionTitle label="Contact" title={contact.title} />

        <div className="mt-8 grid grid-cols-1 gap-10 lg:mt-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-start lg:gap-12">
          {/* Left column: Phone, Mail & Form */}
          <div className="min-w-0">
            <ul className="mb-8 flex flex-wrap items-center gap-x-8 gap-y-5">
              {info.map(({ Icon, title, value, href }, i) => (
                <Reveal as="li" key={title} dir="up" delay={i * 0.12} className="flex items-center gap-4">
                  <div className="grid h-[54px] w-[54px] shrink-0 place-items-center rounded-full bg-card shadow-[0_0_20px_rgba(0,0,0,0.08)] sm:h-[60px] sm:w-[60px]">
                    <Icon className="h-[20px] w-[20px] text-accent sm:h-[22px] sm:w-[22px]" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base sm:text-lg">{title}</h3>
                    <a href={href} className="break-all text-sm transition-colors hover:text-accent sm:break-normal sm:text-base">
                      {value}
                    </a>
                  </div>
                </Reveal>
              ))}
            </ul>

            <Reveal dir="left">
              <form onSubmit={onSubmit} noValidate className="space-y-5">
                {status === "error" && (
                  <p className="rounded bg-red-500/10 px-4 py-2 text-red-500">Please fill in all required fields.</p>
                )}
                {status === "sent" && (
                  <p className="rounded bg-green-500/10 px-4 py-2 text-green-600">
                    Your message has been prepared. Your mail app should open shortly.
                  </p>
                )}
                <div className="grid gap-5 sm:grid-cols-2">
                  <input name="name" type="text" placeholder="Name" autoComplete="name" className={inputClass} />
                  <input name="email" type="email" placeholder="Email" autoComplete="email" className={inputClass} />
                </div>
                <textarea name="message" placeholder="Message" rows={6} className={`${inputClass} resize-none`} />
                <button type="submit" className="btn-accent">
                  Send Message
                </button>
              </form>
            </Reveal>
          </div>

          {/* Right column: Stacked social & resume cards aligned from the top */}
          <Reveal dir="right" delay={0.15} className="min-w-0">
            <div className="flex flex-col gap-3.5">
              {socialCards.map(({ Icon, title, subtitle, href, color }) => (
                <a
                  key={title}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-xl border border-ink/8 bg-card px-5 py-4 shadow-[0_0_20px_rgba(0,0,0,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[0_10px_25px_rgba(0,0,0,0.08)]"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-soft transition-transform duration-200 group-hover:scale-110"
                      style={{ color }}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-base transition-colors group-hover:text-accent">{title}</h3>
                      <p className="truncate text-xs text-body sm:text-sm">{subtitle}</p>
                    </div>
                  </div>
                  <FiArrowUpRight className="h-4 w-4 shrink-0 text-ink/40 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </a>
              ))}

              <a
                href={site.resumeUrl}
                download="Harikrishnan_T_React_JS_Developer.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-xl border border-accent/25 bg-card px-5 py-4 shadow-[0_0_20px_rgba(0,0,0,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:shadow-[0_10px_25px_rgba(0,0,0,0.08)]"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent/10 text-accent transition-transform duration-200 group-hover:scale-110">
                    <FiFileText className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-base transition-colors group-hover:text-accent">Download Resume (PDF)</h3>
                    <p className="truncate text-xs text-body sm:text-sm">Harikrishnan_T_React_JS_Developer.pdf</p>
                  </div>
                </div>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-white transition-transform duration-200 group-hover:scale-105">
                  <FiDownload className="h-4 w-4" />
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
