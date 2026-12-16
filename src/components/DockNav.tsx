"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { FileDown, Globe, Home, Mail, Moon, Sun } from "lucide-react";
import {
  IconBrandBehance,
  IconBrandGithub,
  IconBrandLinkedin,
} from "@tabler/icons-react";
import { RESUME_DATA } from "@/data/resume";

interface DockNavProps {
  onOpenResumeModal: () => void;
}

interface DockButtonProps {
  label: string;
  mouseX: MotionValue<number>;
  enableMagnify: boolean;
  href?: string;
  onClick?: () => void;
  external?: boolean;
  children: React.ReactNode;
}

function DockButton({
  label,
  mouseX,
  enableMagnify,
  href,
  onClick,
  external,
  children,
}: DockButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthTransform = useTransform(distance, [-120, 0, 120], [40, 50, 40]);
  const width = useSpring(widthTransform, {
    mass: 0.1,
    stiffness: 180,
    damping: 14,
  });

  const baseClass =
    "group relative flex size-8.5 sm:size-10 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

  const tooltip = (
    <span className="pointer-events-none absolute -top-9 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-md border border-border bg-primary px-2 py-0.5 text-[11px] font-medium text-primary-foreground opacity-0 shadow-sm transition-opacity duration-150 group-hover:opacity-100 sm:block">
      {label}
    </span>
  );

  const inner = href ? (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-label={label}
      className={baseClass}
    >
      {tooltip}
      {children}
    </a>
  ) : (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`${baseClass} cursor-pointer`}
    >
      {tooltip}
      {children}
    </button>
  );

  if (prefersReducedMotion || !enableMagnify) {
    return (
      <div ref={ref} className="flex items-center justify-center">
        {inner}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      style={{ width }}
      className="flex items-center justify-center"
    >
      {inner}
    </motion.div>
  );
}

export default function DockNav({ onOpenResumeModal }: DockNavProps) {
  const mouseX = useMotionValue(Infinity);
  const [isDark, setIsDark] = useState(false);
  const [canMagnify, setCanMagnify] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setCanMagnify(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setCanMagnify(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("resume-theme", nextDark ? "dark" : "light");
    } catch {
      // Ignore storage write errors in private browsing.
    }
  };

  return (
    <div className="no-print pointer-events-none fixed inset-x-0 bottom-4 z-30 flex justify-center px-3">
      <nav
        aria-label="Quick navigation dock"
        onPointerMove={(e) => {
          if (canMagnify && e.pointerType === "mouse") mouseX.set(e.pageX);
        }}
        onPointerLeave={() => mouseX.set(Infinity)}
        className="pointer-events-auto flex h-12.5 w-fit max-w-full items-center gap-1 rounded-full border border-border bg-card/90 px-2 shadow-[0_0_16px_4px_rgba(0,0,0,0.06)] backdrop-blur-2xl dark:shadow-[0_0_20px_4px_rgba(0,0,0,0.45)] sm:h-14 sm:gap-1.5 sm:px-2.5"
      >
        <DockButton label="Top" href="#top" mouseX={mouseX} enableMagnify={canMagnify}>
          <Home className="size-4 sm:size-4.5" aria-hidden="true" />
        </DockButton>

        <DockButton
          label="Portfolio"
          href={RESUME_DATA.profile.website}
          external
          mouseX={mouseX}
          enableMagnify={canMagnify}
        >
          <Globe className="size-4 sm:size-4.5" aria-hidden="true" />
        </DockButton>

        <div aria-hidden="true" className="mx-0.5 h-5 w-px bg-border sm:h-6" />

        <DockButton
          label="GitHub"
          href={RESUME_DATA.profile.github}
          external
          mouseX={mouseX}
          enableMagnify={canMagnify}
        >
          <IconBrandGithub className="size-4 sm:size-4.5" stroke={1.85} aria-hidden="true" />
        </DockButton>

        <DockButton
          label="LinkedIn"
          href={RESUME_DATA.profile.linkedin}
          external
          mouseX={mouseX}
          enableMagnify={canMagnify}
        >
          <IconBrandLinkedin className="size-4 sm:size-4.5" stroke={1.85} aria-hidden="true" />
        </DockButton>

        <DockButton
          label="Behance"
          href={RESUME_DATA.profile.behance}
          external
          mouseX={mouseX}
          enableMagnify={canMagnify}
        >
          <IconBrandBehance className="size-4 sm:size-4.5" stroke={1.85} aria-hidden="true" />
        </DockButton>

        <DockButton
          label="Email"
          href={`mailto:${RESUME_DATA.profile.email}`}
          mouseX={mouseX}
          enableMagnify={canMagnify}
        >
          <Mail className="size-4 sm:size-4.5" aria-hidden="true" />
        </DockButton>

        <div aria-hidden="true" className="mx-0.5 h-5 w-px bg-border sm:h-6" />

        <DockButton
          label="Download PDF"
          onClick={onOpenResumeModal}
          mouseX={mouseX}
          enableMagnify={canMagnify}
        >
          <FileDown className="size-4 sm:size-4.5" aria-hidden="true" />
        </DockButton>

        <DockButton
          label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          onClick={toggleTheme}
          mouseX={mouseX}
          enableMagnify={canMagnify}
        >
          {isDark ? (
            <Sun className="size-4 sm:size-4.5" aria-hidden="true" />
          ) : (
            <Moon className="size-4 sm:size-4.5" aria-hidden="true" />
          )}
        </DockButton>
      </nav>
    </div>
  );
}
