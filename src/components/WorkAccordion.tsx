"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import type { ExperienceItem } from "@/data/resume";
import OrgBadge from "@/components/OrgBadge";

interface WorkAccordionProps {
  items: readonly ExperienceItem[];
}

function renderBulletText(text: string) {
  const token = "blaupunkt-ev.com";
  if (!text.includes(token)) return text;

  const [before, after] = text.split(token);
  return (
    <>
      {before}
      <a
        href="https://blaupunkt-ev.com"
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
      >
        {token}
      </a>
      {after}
    </>
  );
}

export default function WorkAccordion({ items }: WorkAccordionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(items.map((item) => [item.id, true]))
  );

  const allOpen = items.every((item) => openIds[item.id]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAll = () => {
    const nextState = !allOpen;
    setOpenIds(Object.fromEntries(items.map((item) => [item.id, nextState])));
  };

  return (
    <section id="work" className="flex flex-col gap-y-5">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-bold tracking-tight text-foreground">
          Work Experience
        </h2>
        <button
          type="button"
          onClick={toggleAll}
          className="no-print cursor-pointer text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          {allOpen ? "Collapse all" : "Expand all"}
        </button>
      </div>

      <div className="grid gap-5">
        {items.map((item) => {
          const isOpen = Boolean(openIds[item.id]);
          const regionId = `work-region-${item.id}`;

          return (
            <div key={item.id} className="group">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={regionId}
                onClick={() => toggleItem(item.id)}
                className="flex w-full cursor-pointer items-start gap-x-3 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                <OrgBadge
                  name={item.organization}
                  logo={item.logo}
                  logoBg={item.logoBg}
                  monogram={item.monogram}
                />

                <div className="min-w-0 flex-1">
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2">
                    <div className="flex min-w-0 items-center gap-1.5">
                      <h3 className="truncate text-sm font-semibold leading-snug text-foreground sm:text-[15px]">
                        {item.organization}
                      </h3>
                      <ChevronRight
                        className={`no-print size-3.5 shrink-0 text-muted-foreground transition-transform duration-200 ${
                          isOpen
                            ? "rotate-90 opacity-100"
                            : "opacity-0 group-hover:translate-x-0.5 group-hover:opacity-100"
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <time className="shrink-0 font-mono text-[11px] tabular-nums text-muted-foreground sm:text-right sm:text-xs">
                      {item.period}
                    </time>
                  </div>

                  <p className="mt-0.5 text-xs text-muted-foreground sm:text-[13px]">
                    {item.role}
                    {item.location ? (
                      <span className="text-muted-foreground/70"> · {item.location}</span>
                    ) : null}
                  </p>
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    id={regionId}
                    role="region"
                    aria-label={`${item.organization} details`}
                    initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <ul className="mt-2.5 space-y-1.5 pl-12 pr-2 text-xs leading-relaxed text-muted-foreground sm:pl-[52px] sm:text-[13px]">
                      {item.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="relative pl-3 before:absolute before:left-0 before:top-[0.55em] before:size-1 before:rounded-full before:bg-muted-foreground/60"
                        >
                          {renderBulletText(bullet)}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
