import { ArrowUpRight, Globe } from "lucide-react";
import { IconBrandGithub } from "@tabler/icons-react";
import type { ProjectItem } from "@/data/resume";
import SkillIcon from "@/components/SkillIcon";

interface ProjectCardProps {
  project: ProjectItem;
  className?: string;
}

export default function ProjectCard({ project, className = "" }: ProjectCardProps) {
  const primaryHref = project.liveUrl ?? project.repoUrl;

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-white/85 transition-all duration-200 hover:ring-2 hover:ring-black/5 ${className}`}
    >
      {/* Top Architectural Preview Strip (Magic UI-inspired card header with floating action pills) */}
      <div className="relative flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/55 px-4 py-3.5">
        <div
          aria-hidden="true"
          className="bg-dot-grid pointer-events-none absolute inset-0 text-foreground/[0.06]"
        />
        <div className="relative z-10 flex items-center gap-2 min-w-0">
          <span className="whitespace-nowrap rounded-md border border-border bg-white/95 px-2 py-0.5 font-mono text-[11px] font-medium text-muted-foreground">
            {project.context}
          </span>
          <span className="hidden xs:inline-flex truncate rounded-md bg-secondary px-2 py-0.5 font-mono text-[11px] font-medium text-secondary-foreground">
            {project.metric}
          </span>
        </div>

        <div className="no-print relative z-10 flex shrink-0 flex-wrap items-center gap-1.5">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-md bg-primary px-2.5 py-1 text-[11px] font-semibold text-primary-foreground shadow-2xs transition-opacity hover:opacity-90"
            >
              <Globe className="size-3" aria-hidden="true" />
              <span>Website</span>
            </a>
          ) : null}
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-md bg-primary px-2.5 py-1 text-[11px] font-semibold text-primary-foreground shadow-2xs transition-opacity hover:opacity-90"
          >
            <IconBrandGithub className="size-3" aria-hidden="true" />
            <span>GitHub</span>
          </a>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start gap-3">
          <span
            className={`flex h-10 shrink-0 items-center justify-center rounded-xl border border-border bg-white p-1.5 ${
              project.logo.includes("/projects/") ? "w-20" : "w-10"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={project.logo} alt="" className="h-full w-full object-contain" />
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="text-[15px] font-semibold leading-snug text-foreground">
              <a
                href={primaryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:underline underline-offset-4"
              >
                {project.title}
              </a>
            </h3>
            <time className="mt-1 block font-mono text-xs tabular-nums text-muted-foreground">
              {project.year}
            </time>
          </div>
          <a
            href={primaryHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title}`}
            className="no-print rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <ul className="flex-1 space-y-1.5 text-xs leading-relaxed text-muted-foreground">
          {project.highlights.map((point) => (
            <li
              key={point}
              className="relative pl-3 before:absolute before:left-0 before:top-[0.55em] before:size-1 before:rounded-full before:bg-muted-foreground/60"
            >
              {point}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {project.tech.map((item) => (
            <span
              key={item}
              className="inline-flex h-6 w-fit items-center gap-1 rounded-md border border-border bg-white px-2 text-[11px] font-medium text-foreground"
            >
              <SkillIcon name={item} />
              {item}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
