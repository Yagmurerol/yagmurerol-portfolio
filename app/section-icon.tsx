import { BriefcaseBusiness, Cpu, Image as Picture, Mail, UserRound } from "lucide-react";

const icons = {
  "#about": UserRound,
  "#skills": Cpu,
  "#experience": BriefcaseBusiness,
  "#projects": Picture,
  "#contact": Mail,
};

export default function SectionIcon({ href, size = 17 }: { href: string; size?: number }) {
  const Icon = icons[href as keyof typeof icons];
  return Icon ? <Icon size={size} aria-hidden="true" /> : null;
}
