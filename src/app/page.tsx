"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Download, Mail, MapPin, Phone } from "lucide-react";
import { RESUME_DATA } from "@/data/resume";
import BlurFade from "@/components/BlurFade";
import DockNav from "@/components/DockNav";
import OrgBadge from "@/components/OrgBadge";
import ProjectCard from "@/components/ProjectCard";
import ResumeDownloadModal from "@/components/ResumeDownloadModal";
import ResumePaperLayout from "@/components/ResumePaperLayout";
import SectionDivider from "@/components/SectionDivider";
import SkillIcon from "@/components/SkillIcon";
import WorkAccordion from "@/components/WorkAccordion";

export default function ResumePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const {
    profile,
    summary,
    experience,
    education,
    skillGroups,
    projects,
    achievements,
    certifications,
  } = RESUME_DATA;

  return (
    <>
      <ResumePaperLayout>
        <main id="top" className="flex flex-col gap-12 sm:gap-14">
          {/* ── 1. Hero (over sky header fading into paper) ── */}
          <section id="hero">
            <div className="flex flex-col-reverse justify-between gap-6 sm:flex-row sm:items-center">
              <div className="flex-1 space-y-2.5">
                <BlurFade delay={0.04}>
                  <h1 className="text-3xl font-semibold tracking-tighter text-neutral-950 sm:text-4xl lg:text-5xl">
                    {profile.name}
                  </h1>
                </BlurFade>

                <BlurFade delay={0.08}>
                  <p className="text-base font-medium text-neutral-800 sm:text-lg">
                    {profile.role}
                  </p>
                </BlurFade>

                <BlurFade delay={0.12}>
                  <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 pt-1 text-xs font-medium text-neutral-700">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                      <span>{profile.location}</span>
                    </span>
                    <a
                      href={`mailto:${profile.email}`}
                      className="inline-flex items-center gap-1 transition-colors hover:text-neutral-950"
                    >
                      <Mail className="size-3.5 shrink-0" aria-hidden="true" />
                      <span>{profile.email}</span>
                    </a>
                    <a
                      href={profile.phoneHref}
                      className="inline-flex items-center gap-1 transition-colors hover:text-neutral-950"
                    >
                      <Phone className="size-3.5 shrink-0" aria-hidden="true" />
                      <span className="tabular-nums">{profile.phone}</span>
                    </a>
                  </div>
                </BlurFade>

                <BlurFade delay={0.16}>
                  <div className="no-print flex flex-wrap items-center gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(true)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-primary px-3.5 py-1.5 text-xs font-medium text-primary-foreground shadow-xs transition-opacity hover:opacity-90"
                    >
                      <Download className="size-3.5" aria-hidden="true" />
                      <span>Download Resume</span>
                    </button>
                    <a
                      href={profile.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-border bg-white/90 px-3 py-1.5 text-xs font-medium text-foreground shadow-2xs backdrop-blur-xs transition-colors hover:bg-white"
                    >
                      <span>{profile.websiteLabel}</span>
                      <ArrowUpRight className="size-3.5 text-muted-foreground" aria-hidden="true" />
                    </a>
                  </div>
                </BlurFade>
              </div>

              <BlurFade delay={0.08} className="shrink-0">
                <div className="relative size-24 overflow-hidden rounded-full border border-white/90 bg-muted shadow-lg ring-4 ring-white/75 md:size-32">
                  <Image
                    src={profile.avatar}
                    alt={profile.name}
                    fill
                    priority
                    sizes="(max-width: 768px) 96px, 128px"
                    className="object-cover object-top"
                  />
                </div>
              </BlurFade>
            </div>
          </section>

          {/* ── 2. About / Summary ── */}
          <section id="about" className="flex flex-col gap-y-3">
            <BlurFade delay={0.18}>
              <h2 className="text-xl font-bold tracking-tight text-foreground">
                About
              </h2>
            </BlurFade>
            <BlurFade delay={0.22}>
              <p className="text-pretty text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                {summary}
              </p>
            </BlurFade>
          </section>

          {/* ── 3. Work Experience ── */}
          <BlurFade delay={0.24}>
            <WorkAccordion items={experience} />
          </BlurFade>

          {/* ── 4. Education ── */}
          <section id="education" className="flex flex-col gap-y-5">
            <h2 className="text-xl font-bold tracking-tight text-foreground">
              Education
            </h2>
            <div className="flex flex-col gap-5">
              {education.map((edu) => (
                <div key={edu.id} className="flex items-start gap-x-3">
                  <OrgBadge name={edu.institution} logo={edu.logo} logoBg={edu.logoBg} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2">
                      <h3 className="text-sm font-semibold leading-snug text-foreground sm:text-[15px]">
                        {edu.institution}
                      </h3>
                      <time className="shrink-0 font-mono text-[11px] tabular-nums text-muted-foreground sm:text-right sm:text-xs">
                        {edu.period}
                      </time>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground sm:text-[13px]">
                      {edu.degree} ·{" "}
                      <span className="font-medium text-foreground">{edu.cgpa}</span>
                      <span className="text-muted-foreground/80"> · {edu.location}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── 5. Skills ── */}
          <section id="skills" className="flex flex-col gap-y-4">
            <h2 className="text-xl font-bold tracking-tight text-foreground">
              Skills
            </h2>
            <div className="flex flex-col gap-3.5">
              {skillGroups.map((group) => (
                <div key={group.category} className="space-y-2">
                  <h3 className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex h-8 w-fit items-center gap-1.5 rounded-xl border border-border bg-white/85 px-3 text-xs font-medium text-foreground ring-1 ring-black/5 sm:text-[13px]"
                      >
                        <SkillIcon name={skill} />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── 6. Projects ── */}
          <section id="projects" className="flex flex-col gap-y-8 pt-2">
            <SectionDivider
              badge="My Projects"
              title="Featured Projects"
              description="Production dashboards, localization-ready web platforms, and campus engineering builds."
            />

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {projects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  className={project.featured ? "sm:col-span-2" : ""}
                />
              ))}
            </div>
          </section>

          {/* ── 7. Achievements & Hackathons ── */}
          <section id="achievements" className="flex flex-col gap-y-8 pt-2">
            <SectionDivider
              badge="Achievements"
              title="Honors & Hackathons"
              description="Recognition from national and international hackathons across AI/ML and UI/UX engineering."
            />

            <div className="relative pl-1">
              {achievements.map((item, idx) => {
                const isLast = idx === achievements.length - 1;
                return (
                  <div
                    key={item.id}
                    className={`relative flex gap-4 ${isLast ? "" : "pb-7"}`}
                  >
                    {!isLast ? (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-[19px] top-10 w-px bg-border"
                      />
                    ) : null}

                    <div className="relative z-10">
                      <OrgBadge name={item.event} logo={item.logo} logoBg={item.logoBg} />
                    </div>

                    <div className="min-w-0 flex-1 space-y-1 pt-0.5">
                      <time className="block font-mono text-xs tabular-nums text-muted-foreground">
                        {item.year}
                      </time>
                      <h3 className="text-sm font-semibold leading-snug text-foreground sm:text-[15px]">
                        {item.title}
                      </h3>
                      <p className="text-xs font-medium text-muted-foreground">
                        {item.event}
                      </p>
                      <p className="text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ── 8. Certifications ── */}
          <section id="certifications" className="flex flex-col gap-y-5">
            <h2 className="text-xl font-bold tracking-tight text-foreground">
              Certifications
            </h2>
            <div className="flex flex-col gap-4">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="flex items-center justify-between gap-x-3"
                >
                  <div className="flex min-w-0 items-center gap-x-3">
                    <OrgBadge
                      name={cert.issuer}
                      logo={cert.logo}
                      logoBg={cert.logoBg}
                      monogram={cert.monogram}
                    />
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold leading-snug text-foreground sm:text-[15px]">
                        {cert.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {cert.issuer}
                      </p>
                    </div>
                  </div>
                  <time className="shrink-0 text-right font-mono text-[11px] tabular-nums text-muted-foreground sm:text-xs">
                    {cert.year}
                  </time>
                </div>
              ))}
            </div>
          </section>

          {/* ── 9. Contact ── */}
          <section id="contact" className="pt-4">
            <div className="relative overflow-visible rounded-xl border border-border bg-white/80 p-8 text-center shadow-2xs sm:p-10">
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-xl border border-border bg-primary px-4 py-1 text-xs font-medium text-primary-foreground shadow-2xs sm:text-sm">
                Contact
              </span>

              <div
                aria-hidden="true"
                className="no-print pointer-events-none absolute inset-x-0 top-0 h-1/2 overflow-hidden rounded-t-xl"
              >
                <div
                  className="bg-dot-grid h-full w-full text-foreground/[0.08]"
                  style={{
                    maskImage: "linear-gradient(to bottom, black, transparent)",
                    WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
                  }}
                />
              </div>

              <div className="relative z-10 mx-auto max-w-md space-y-3">
                <h2 className="text-3xl font-bold tracking-tighter text-foreground sm:text-4xl">
                  Get in Touch
                </h2>
                <p className="text-balance text-sm leading-relaxed text-muted-foreground">
                  Open to frontend, full-stack, and product engineering roles. Reach me directly at{" "}
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
                  >
                    {profile.email}
                  </a>{" "}
                  or call{" "}
                  <a
                    href={profile.phoneHref}
                    className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
                  >
                    {profile.phone}
                  </a>
                  .
                </p>

                <div className="no-print flex flex-wrap items-center justify-center gap-2 pt-2">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-medium text-primary-foreground shadow-2xs transition-opacity hover:opacity-90"
                  >
                    <Mail className="size-3.5" aria-hidden="true" />
                    <span>Send Email</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-white px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted"
                  >
                    <Download className="size-3.5" aria-hidden="true" />
                    <span>Download PDF</span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        </main>
      </ResumePaperLayout>

      <DockNav onOpenResumeModal={() => setIsModalOpen(true)} />

      <ResumeDownloadModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
