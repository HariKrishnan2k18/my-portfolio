import { services } from "../data/site";
import { serviceIcons } from "./icons";
import ProgressBars from "./ProgressBars";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

export default function Services() {
  return (
    <section id="service" className="pb-10 pt-[60px] lg:pb-[103px] lg:pt-[140px]">
      <div className="container-x flex flex-col gap-16 lg:flex-row lg:gap-[100px]">
        <div className="lg:w-1/2">
          <SectionTitle label="Skills" title={services.title} />
          <Reveal dir="left" delay={0.1} className="mb-9 mt-8 space-y-4">
            {services.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
          <ProgressBars skills={services.skills} />
        </div>

        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-[50px] sm:pb-[50px] lg:w-1/2">
          {services.cards.map(({ icon, title }, i) => {
            const Icon = serviceIcons[icon];
            return (
              <Reveal
                as="li"
                key={title}
                delay={(i % 2) * 0.2}
                className={i % 2 === 1 ? "relative sm:top-[50px]" : ""}
              >
                <div className="flex items-center gap-5 rounded-[10px] bg-card px-[30px] py-[25px] shadow-[0_0_20px_rgba(0,0,0,0.1)] transition-transform duration-300 hover:-translate-y-2 sm:block sm:px-10 sm:py-[55px]">
                  <Icon className="h-10 w-10 shrink-0 text-accent sm:mb-[30px] sm:h-[50px] sm:w-[50px]" />
                  <h3 className="text-xl">{title}</h3>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
