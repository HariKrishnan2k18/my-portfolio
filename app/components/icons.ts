import type { IconType } from "react-icons";
import { SiJavascript, SiNextdotjs, SiNodedotjs, SiReact, SiTailwindcss, SiTypescript } from "react-icons/si";
import { FiAward, FiCheckCircle, FiCode, FiPenTool, FiTool } from "react-icons/fi";
import type { SkillIcon } from "../data/site";

export const skillIcons: Record<SkillIcon, { Icon: IconType; color: string; label: string }> = {
  js: { Icon: SiJavascript, color: "#F7DF1E", label: "JavaScript" },
  ts: { Icon: SiTypescript, color: "#3178C6", label: "TypeScript" },
  react: { Icon: SiReact, color: "#61DAFB", label: "React" },
  next: { Icon: SiNextdotjs, color: "#000000", label: "Next.js" },
  node: { Icon: SiNodedotjs, color: "#5FA04E", label: "Node.js" },
  tailwind: { Icon: SiTailwindcss, color: "#06B6D4", label: "Tailwind CSS" },
};

export const serviceIcons: Record<string, IconType> = {
  check: FiCheckCircle,
  design: FiPenTool,
  code: FiCode,
  award: FiAward,
  tools: FiTool,
};
