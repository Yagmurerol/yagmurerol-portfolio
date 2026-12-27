"use client";

import { useState } from "react";
import {
  ArrowUpRight, Bot, Camera, Clapperboard, Clock, KeyRound, Landmark, Lock, PawPrint, QrCode, Salad, ScanEye, School, Truck,
} from "lucide-react";
import type { Area, Project } from "./content";

const stickers = {
  lite: Landmark, aiguard: ScanEye, memory: Camera, radde: KeyRound, vettrack: PawPrint, ecograb: Salad,
  heydou: School, interbank: QrCode, asistan: Bot, lojistik: Truck, sinema: Clapperboard,
};

function Sticker({ id }: { id: string }) {
  const Icon = stickers[id as keyof typeof stickers];
  return <span className="sticker"><Icon size={40} strokeWidth={1.75} aria-hidden="true" /></span>;
}

type Labels = {
  filterLabel: string;
  areas: Record<"all" | Area, string>;
  privateRepo: string;
  upcoming: string;
};

function Links({ project, labels }: { project: Project; labels: Labels }) {
  if (project.links.length === 0) {
    const Icon = project.upcoming ? Clock : Lock;
    return (
      <p className="project-status">
        <Icon size={15} aria-hidden="true" /> {project.upcoming ? labels.upcoming : labels.privateRepo}
      </p>
    );
  }
  return (
    <p className="project-links">
      {project.links.map((l) => (
        <a key={l.url} href={l.url} target="_blank" rel="noreferrer" aria-label={`${project.name}: ${l.label}`}>
          {l.label} <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      ))}
    </p>
  );
}

export default function Projects({ projects, labels, counts }: { projects: Project[]; labels: Labels; counts: string[] }) {
  const [area, setArea] = useState<"all" | Area>("all");
  const shown = projects.filter((p) => area === "all" || p.areas.includes(area));

  return (
    <>
      <div className="filters" role="group" aria-label={labels.filterLabel}>
        {(Object.keys(labels.areas) as ("all" | Area)[]).map((key) => (
          <button key={key} type="button" aria-pressed={area === key} onClick={() => setArea(key)}>
            {labels.areas[key]}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{counts[shown.length]}</p>
      <div className="projects">
        {shown.map((p) => (
          <article key={p.id} className="project">
            <div className="project-head">
              <Sticker id={p.id} />
              <div>
                <h3>{p.name}</h3>
                <p className="subtitle">{p.subtitle}</p>
                <p className="kind">{p.kind}</p>
              </div>
            </div>
            <div className="caption">
              <p>{p.desc}</p>
              <ul className="techs">
                {p.techs.map((tech) => <li key={tech}>{tech}</li>)}
              </ul>
              <Links project={p} labels={labels} />
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
