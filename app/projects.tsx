"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, Clock, Lock } from "lucide-react";
import type { Area, Project } from "./content";

type Labels = {
  filterLabel: string;
  areas: Record<"all" | Area, string>;
  privateRepo: string;
  upcoming: string;
  aiAlt: string;
  memoryAlt: string[];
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

function Picture({ id, labels }: { id: string; labels: Labels }) {
  if (id === "aiguard")
    return (
      <div className="shot">
        <Image src="/projeler/ai-guard.webp" alt={labels.aiAlt} width={1200} height={750} sizes="(max-width: 800px) 92vw, 560px" />
      </div>
    );
  if (id === "memory")
    return (
      <div className="phones">
        {["anilar", "detay", "harita"].map((n, i) => (
          <Image key={n} src={`/projeler/memory-lane-${n}.webp`} alt={labels.memoryAlt[i]} width={450} height={917} sizes="190px" />
        ))}
      </div>
    );
  return null;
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
          <article key={p.id} className={`project project-${p.id}`}>
            <div className="project-head">
              <h3>{p.name}</h3>
              {p.subtitle && <p>{p.subtitle}</p>}
            </div>
            <div className="project-main">
              <p>{p.desc}</p>
              <ul className="techs">
                {p.techs.map((tech) => <li key={tech}>{tech}</li>)}
              </ul>
              <Links project={p} labels={labels} />
            </div>
            <Picture id={p.id} labels={labels} />
          </article>
        ))}
      </div>
    </>
  );
}
