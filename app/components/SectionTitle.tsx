import Reveal from "./Reveal";

export default function SectionTitle({ label, title }: { label: string; title: string }) {
  return (
    <Reveal dir="up" className="section-title max-w-[850px]">
      <span>{label}</span>
      <h3>{title}</h3>
    </Reveal>
  );
}
