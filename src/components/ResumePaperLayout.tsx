import type { ReactNode } from "react";
import Image from "next/image";

interface ResumePaperLayoutProps {
  children: ReactNode;
}

export default function ResumePaperLayout({ children }: ResumePaperLayoutProps) {
  return (
    <div className="relative min-h-dvh w-full text-foreground selection:bg-primary selection:text-primary-foreground">
      {/* ── 1. Fixed Cutting Mat Desk Background ── */}
      <div className="no-print pointer-events-none fixed inset-0 z-0 h-screen w-screen overflow-hidden">
        <Image
          src="/desk-bg.jpg"
          alt=""
          fill
          priority
          quality={95}
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/5 mix-blend-multiply" />
      </div>

      {/* ── 2. Scrollable Paper Viewport ── */}
      <div className="paper-container relative z-10 flex min-h-dvh w-full justify-center px-3 pt-5 pb-28 sm:px-6 sm:pt-10 sm:pb-32 md:pt-14">
        {/* ── 3. Physical Warm Paper Sheet ── */}
        <div className="paper-sheet relative w-full max-w-[840px] overflow-hidden rounded-2xl border border-[#e5e1d3] bg-[#faf8f4] px-5 pt-10 pb-12 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.65),0_12px_28px_-5px_rgba(0,0,0,0.40)] ring-1 ring-black/10 sm:rounded-3xl sm:px-10 sm:pt-14 sm:pb-16 md:px-14 md:pt-16">
          {/* Sky Atmosphere fading smoothly into the warm paper */}
          <div
            aria-hidden="true"
            className="no-print pointer-events-none absolute inset-x-0 top-0 z-0 h-[340px] overflow-hidden sm:h-[400px]"
          >
            <Image
              src="/sky-hero.webp"
              alt=""
              fill
              priority
              sizes="(max-width: 840px) 100vw, 840px"
              className="object-cover object-top opacity-70"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(250,248,244,0.18) 0%, rgba(250,248,244,0.45) 45%, rgba(250,248,244,0.88) 78%, #faf8f4 100%)",
              }}
            />
          </div>

          {/* Paper Texture: Tactile Fiber Noise Overlay */}
          <div
            aria-hidden="true"
            className="no-print pointer-events-none absolute inset-0 z-0 opacity-[0.065] mix-blend-multiply"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
              backgroundSize: "120px 120px",
            }}
          />

          {/* Paper Grid: Fine Notebook Drafting Grid */}
          <div
            aria-hidden="true"
            className="no-print pointer-events-none absolute inset-0 z-0 opacity-30"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(0, 0, 0, 0.04) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(0, 0, 0, 0.04) 1px, transparent 1px)
              `,
              backgroundSize: "24px 24px",
            }}
          />

          {/* Subtle Inner Paper Edge Bevel */}
          <div
            aria-hidden="true"
            className="no-print pointer-events-none absolute inset-0 z-0 rounded-2xl shadow-[inset_0_1px_2px_rgba(255,255,255,0.85),inset_0_-1px_2px_rgba(0,0,0,0.05)] sm:rounded-3xl"
          />

          {/* Structured Content Column */}
          <div className="relative z-10 mx-auto max-w-2xl">{children}</div>
        </div>
      </div>
    </div>
  );
}
