"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { 
  IconStack2,
  IconArrowUpRight,
  IconFileText,
  IconDownload,
  IconBriefcase,
  IconCode,
  IconCertificate,
  IconTrophy,
  IconUsers,
  IconSchool,
  IconExternalLink,
  IconMail,
  IconPhone,
  IconMapPin
} from "@tabler/icons-react";
import ResumePaperLayout from "@/components/ResumePaperLayout";
import ResumeDock from "@/components/ResumeDock";
import ResumeDownloadModal from "@/components/ResumeDownloadModal";

export default function ResumePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <ResumePaperLayout>
      {/* ── 1. Top Navigation Pill ── */}
      <div className="flex justify-center">
        <motion.a
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          href="https://abinvarghese.app"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 rounded-full border border-neutral-300/80 bg-white/90 px-4 py-1.5 text-xs font-semibold text-neutral-600 shadow-2xs backdrop-blur-xs transition hover:border-neutral-500 hover:text-neutral-900"
        >
          <span className="flex h-2 w-2 rounded-full bg-neutral-400 ring-2 ring-neutral-200 group-hover:bg-neutral-900 transition" />
          <span className="text-[10px] text-neutral-400">▶</span>
          <span>abinvarghese.app</span>
        </motion.a>
      </div>

      {/* ── 2. Profile Avatar (Rounded Hexagonal Shape) & Identity ── */}
      <div className="mt-4 sm:mt-8 md:mt-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative flex items-center justify-center"
        >
          {/* 8-Lobed Scalloped Avatar Container */}
          <div className="relative w-32 h-32 sm:w-44 sm:h-44 md:w-48 md:h-48 filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.18)] sm:drop-shadow-[0_16px_32px_rgba(0,0,0,0.20)]">
            {/* White Outer Border Mask Layer */}
            <div 
              className="absolute inset-0 bg-white"
              style={{
                WebkitMaskImage: "url(/avatar-mask.png)",
                maskImage: "url(/avatar-mask.png)",
                WebkitMaskSize: "contain",
                maskSize: "contain",
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskPosition: "center",
                maskPosition: "center",
              }}
            />

            {/* Inset Profile Photo Layer */}
            <div 
              className="absolute inset-[3px] sm:inset-[4px] bg-[#f5f2eb] overflow-hidden"
              style={{
                WebkitMaskImage: "url(/avatar-mask.png)",
                maskImage: "url(/avatar-mask.png)",
                WebkitMaskSize: "contain",
                maskSize: "contain",
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskPosition: "center",
                maskPosition: "center",
              }}
            >
              <Image
                src="/abin-varghese.png"
                alt="Abin Varghese"
                fill
                priority
                className="object-cover object-top scale-105"
              />
            </div>
          </div>
        </motion.div>

        {/* ── Massive Name Heading ── */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-4 sm:mt-5 text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-neutral-950 text-center leading-[1.08]"
        >
          Abin Varghese
        </motion.h1>

        {/* ── Sub-header / Role ── */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="mt-1.5 sm:mt-2 text-sm sm:text-lg md:text-xl font-medium text-neutral-600 text-center flex items-center justify-center flex-wrap gap-1 sm:gap-1.5 px-2"
        >
          <span>Software Engineer Intern</span>
          <span className="inline-flex items-center align-middle p-0.5 rounded bg-neutral-100 border border-neutral-300">
            <IconStack2 size={15} stroke={2.2} className="text-black" />
          </span>
          <span>Full Stack &amp; Cloud</span>
        </motion.p>

        {/* Quick Contact Line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-2.5 sm:mt-3 flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 gap-y-1 text-xs text-neutral-600 font-medium px-2"
        >
          <a href="mailto:abinnnvarghese@gmail.com" className="hover:text-neutral-900 transition flex items-center gap-1 break-all">
            <IconMail size={13} className="text-black shrink-0" />
            <span>abinnnvarghese@gmail.com</span>
          </a>
          <span className="hidden xs:inline text-neutral-300">•</span>
          <a href="tel:+916282824259" className="hover:text-neutral-900 transition flex items-center gap-1 whitespace-nowrap">
            <IconPhone size={13} className="text-black shrink-0" />
            <span>+91 6282824259</span>
          </a>
          <span className="hidden xs:inline text-neutral-300">•</span>
          <span className="flex items-center gap-1 whitespace-nowrap">
            <IconMapPin size={13} className="text-black shrink-0" />
            <span>Thodupuzha, Kerala, India</span>
          </span>
        </motion.div>
      </div>

      {/* ── 3. Floating iOS-Style App Icon Dock ── */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35 }}
      >
        <ResumeDock onOpenResumeModal={() => setIsModalOpen(true)} />
      </motion.div>

      {/* ── 4. Full Structured Resume Document (Clean Line Breakers, No Boxes) ── */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.45 }}
        className="space-y-6 sm:space-y-8 text-sm sm:text-[15px] leading-relaxed text-neutral-700 max-w-3xl lg:max-w-4xl mx-auto pt-2 sm:pt-4"
      >
        {/* ── SECTION: Summary ── */}
        <section className="space-y-2">
          <div className="flex items-center gap-2 pb-1.5 border-b border-neutral-300/90">
            <h2 className="text-xs sm:text-sm font-black uppercase tracking-wider text-neutral-950">
              Summary
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] leading-relaxed text-neutral-800 pt-0.5">
            Final-year B.Tech Computer Science student with 2+ years building scalable web applications (<strong>React</strong>, <strong>Next.js</strong>, <strong>Python</strong>, <strong>Firebase</strong>), cloud/CI/CD workflows (<strong>AWS</strong>, <strong>Docker</strong> at NeST Technologies), and deep learning models (<strong>TensorFlow</strong> at Luminar Technolab). Delivered production systems for 1,000+ users and led campus engineering teams (GDG on Campus).
          </p>
        </section>

        {/* Line Breaker */}
        <hr className="border-neutral-200/90" />

        {/* ── SECTION: Education ── */}
        <section className="space-y-2.5 sm:space-y-3">
          <div className="flex items-center gap-2 pb-1.5 border-b border-neutral-300/90">
            <IconSchool size={16} className="text-black shrink-0" />
            <h2 className="text-xs sm:text-sm font-black uppercase tracking-wider text-neutral-950">
              Education
            </h2>
          </div>
          <div className="pt-0.5">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-1">
              <h3 className="font-bold text-neutral-900 text-sm sm:text-[16px]">B.Tech in Computer Science &amp; Engineering</h3>
              <span className="text-[11px] sm:text-xs font-semibold text-neutral-500">2023 – 2027 (Expected)</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-1 mt-0.5">
              <p className="text-xs sm:text-sm text-neutral-700 font-medium">
                Amal Jyothi College of Engineering (Autonomous), Kanjirappally
              </p>
              <span className="text-[11px] sm:text-xs font-bold text-neutral-900">CGPA: 7.39</span>
            </div>
          </div>
        </section>

        {/* Line Breaker */}
        <hr className="border-neutral-200/90" />

        {/* ── SECTION: Work Experience ── */}
        <section className="space-y-4 sm:space-y-5">
          <div className="flex items-center gap-2 pb-1.5 border-b border-neutral-300/90">
            <IconBriefcase size={16} className="text-black shrink-0" />
            <h2 className="text-xs sm:text-sm font-black uppercase tracking-wider text-neutral-950">
              Work Experience
            </h2>
          </div>

          <div className="space-y-5 sm:space-y-6 pt-0.5">
            {/* INCIAL */}
            <div className="space-y-1.5 sm:space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-1">
                <div>
                  <h3 className="font-bold text-neutral-900 text-sm sm:text-[16px]">INCIAL</h3>
                  <p className="text-xs font-semibold text-neutral-800">Frontend Developer &amp; Design Head (Intern)</p>
                </div>
                <span className="text-[11px] sm:text-xs font-medium text-neutral-500">Mar 2024 – Jun 2026</span>
              </div>
              <ul className="space-y-1 sm:space-y-1.5 text-xs sm:text-sm text-neutral-700 list-disc list-outside pl-4 pt-1">
                <li>
                  Built and shipped client web products with React, Next.js, and Tailwind CSS, reducing design-to-dev handoff friction through Figma-aligned components.
                </li>
                <li>
                  Contributed to <a href="https://blaupunkt-ev.com" target="_blank" rel="noopener noreferrer" className="font-medium text-neutral-900 underline decoration-neutral-400 hover:decoration-neutral-900">Blaupunkt EV (blaupunkt-ev.com)</a> — a multilingual production platform with localized routing, animation, and email workflows.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Line Breaker */}
        <hr className="border-neutral-200/90" />

        {/* ── SECTION: Technical Projects ── */}
        <section className="space-y-4 sm:space-y-5">
          <div className="flex items-center gap-2 pb-1.5 border-b border-neutral-300/90">
            <IconCode size={16} className="text-black shrink-0" />
            <h2 className="text-xs sm:text-sm font-black uppercase tracking-wider text-neutral-950">
              Featured Projects
            </h2>
          </div>

          <div className="space-y-5 sm:space-y-6 pt-0.5">
            {/* Project 2: LightSuvara */}
            <div className="space-y-1.5 sm:space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-1">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <h3 className="font-bold text-neutral-900 text-sm sm:text-[16px]">LightSuvara — Educational Admin Dashboard</h3>
                  <span className="text-[11px] sm:text-xs text-neutral-500 font-medium">(Team Project)</span>
                </div>
                <div className="flex items-center gap-3 text-[11px] sm:text-xs">
                  <a 
                    href="https://light-suvara-web-app.vercel.app" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-1 font-semibold text-neutral-900 hover:underline"
                  >
                    <span>Live Demo</span>
                    <IconExternalLink size={12} className="text-black" />
                  </a>
                  <span className="text-neutral-400">2026</span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-neutral-700">
                Built the web admin panel managing 1,000+ users across schools, animators, and admins, with role-based access, event workflows, grading, and PDF report generation.
              </p>
              <p className="text-[11px] sm:text-xs text-neutral-500 pt-0.5">
                <strong className="text-neutral-800">Tech Stack:</strong> React, Tailwind CSS, Firebase, Vite, Shadcn UI.
              </p>
            </div>

            {/* Subtle Sub-divider */}
            <div className="border-t border-dashed border-neutral-200/80" />

            {/* Project 1: Blaupunkt EV */}
            <div className="space-y-1.5 sm:space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-1">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <h3 className="font-bold text-neutral-900 text-sm sm:text-[16px]">Blaupunkt EV</h3>
                  <span className="text-[11px] sm:text-xs text-neutral-500 font-medium">(INCIAL)</span>
                </div>
                <div className="flex items-center gap-3 text-[11px] sm:text-xs">
                  <a 
                    href="https://blaupunkt-main.vercel.app" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-1 font-semibold text-neutral-900 hover:underline"
                  >
                    <span>Live Demo</span>
                    <IconExternalLink size={12} className="text-black" />
                  </a>
                  <span className="text-neutral-400">2025</span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-neutral-700">
                Built a localization-ready product catalog and contact platform serving international markets, with Resend-powered email workflows and PDF generation.
              </p>
              <p className="text-[11px] sm:text-xs text-neutral-500 pt-0.5">
                <strong className="text-neutral-800">Tech Stack:</strong> Next.js, React, Tailwind CSS, next-intl, Framer Motion, PDF-lib.
              </p>
            </div>

            {/* Subtle Sub-divider */}
            <div className="border-t border-dashed border-neutral-200/80" />

            {/* Project 3: Intern-Hub */}
            <div className="space-y-1.5 sm:space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-1">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <h3 className="font-bold text-neutral-900 text-sm sm:text-[16px]">InternHub AJCE — Centralized Internship Platform</h3>
                  <span className="text-[11px] sm:text-xs text-neutral-500 font-medium">(INCIAL)</span>
                </div>
                <div className="flex items-center gap-3 text-[11px] sm:text-xs">
                  <a 
                    href="https://intern-hub-sable.vercel.app" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-1 font-semibold text-neutral-900 hover:underline"
                  >
                    <span>Live Demo</span>
                    <IconExternalLink size={12} className="text-black" />
                  </a>
                  <span className="text-neutral-400">2024</span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-neutral-700">
                Contributed to a centralized internship hub for TBI AJCE students, onboarding 100+ users at launch.
              </p>
              <p className="text-[11px] sm:text-xs text-neutral-500 pt-0.5">
                <strong className="text-neutral-800">Tech Stack:</strong> HTML, CSS, JavaScript.
              </p>
            </div>
          </div>
        </section>

        {/* Line Breaker */}
        <hr className="border-neutral-200/90" />

        {/* ── SECTION: Technical Skills ── */}
        <section className="space-y-3 sm:space-y-3.5">
          <div className="flex items-center gap-2 pb-1.5 border-b border-neutral-300/90">
            <h2 className="text-xs sm:text-sm font-black uppercase tracking-wider text-neutral-950">
              Skills &amp; Capabilities
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 sm:gap-y-4 pt-0.5 text-xs sm:text-sm">
            <div>
              <span className="font-bold text-neutral-900 block mb-0.5">Languages &amp; Frameworks:</span>
              <p className="text-neutral-700">Python, JavaScript, C, HTML, CSS, React, Next.js, Tailwind CSS, Shadcn UI, Material-UI, Framer Motion, Vite, TensorFlow</p>
            </div>
            <div>
              <span className="font-bold text-neutral-900 block mb-0.5">Design &amp; Creative:</span>
              <p className="text-neutral-700">Figma, UI/UX Design, Design Systems, Wireframing, Prototyping, Responsive Design, Photoshop, Illustrator, Premiere Pro, Blender</p>
            </div>
            <div>
              <span className="font-bold text-neutral-900 block mb-0.5">Dev Tools &amp; Cloud:</span>
              <p className="text-neutral-700">AWS, Docker, CI/CD, Git, Vercel, Firebase</p>
            </div>
            <div>
              <span className="font-bold text-neutral-900 block mb-0.5">AI / ML:</span>
              <p className="text-neutral-700">Machine Learning, Deep Learning, Neural Networks (ANN, CNN), Image Classification, NumPy, Pandas</p>
            </div>
          </div>
        </section>

        {/* Line Breaker */}
        <hr className="border-neutral-200/90" />

        {/* ── SECTION: Internships ── */}
        <section className="space-y-3.5 sm:space-y-4">
          <div className="flex items-center gap-2 pb-1.5 border-b border-neutral-300/90">
            <IconBriefcase size={16} className="text-black shrink-0" />
            <h2 className="text-xs sm:text-sm font-black uppercase tracking-wider text-neutral-950">
              Internships
            </h2>
          </div>

          <div className="space-y-4 sm:space-y-5 pt-0.5">
            {/* NeST */}
            <div className="space-y-1 sm:space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-1">
                <div>
                  <h3 className="font-bold text-neutral-900 text-sm sm:text-[15px]">DevOps Intern</h3>
                  <p className="text-xs text-neutral-600 font-medium">NeST Technologies, Kochi</p>
                </div>
                <span className="text-[11px] sm:text-xs font-medium text-neutral-500">Feb 2026 – Mar 2026</span>
              </div>
              <ul className="space-y-1 text-xs sm:text-sm text-neutral-700 list-disc list-outside pl-4 pt-1">
                <li>Worked with AWS cloud services, Docker containerization, and web development with CI/CD pipelines.</li>
              </ul>
            </div>

            {/* Subtle Sub-divider */}
            <div className="border-t border-dashed border-neutral-200/80" />

            {/* Luminar */}
            <div className="space-y-1 sm:space-y-1.5">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-1">
                <div>
                  <h3 className="font-bold text-neutral-900 text-sm sm:text-[15px]">Data Science &amp; Deep Learning Intern</h3>
                  <p className="text-xs text-neutral-600 font-medium">Luminar Technolab, Kochi</p>
                </div>
                <span className="text-[11px] sm:text-xs font-medium text-neutral-500">Jun 2025</span>
              </div>
              <ul className="space-y-1 text-xs sm:text-sm text-neutral-700 list-disc list-outside pl-4 pt-1">
                <li>Built and optimized ANN and CNN models with TensorFlow, improving Food-101 image classification through data augmentation (rotation, zoom).</li>
                <li>Tuned optimizers (Adam, SGD) and loss functions, visualized metrics with Matplotlib and Seaborn, and deployed a custom model on Kaggle.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Line Breaker */}
        <hr className="border-neutral-200/90" />

        {/* ── SECTION: Achievements & Awards ── */}
        <section className="space-y-2.5 sm:space-y-3">
          <div className="flex items-center gap-2 pb-1.5 border-b border-neutral-300/90">
            <IconTrophy size={16} className="text-black shrink-0" />
            <h2 className="text-xs sm:text-sm font-black uppercase tracking-wider text-neutral-950">
              Honors &amp; Hackathon Awards
            </h2>
          </div>
          <ul className="space-y-2 text-xs sm:text-sm text-neutral-700 list-disc list-outside pl-4 pt-0.5">
            <li>
              <strong className="text-neutral-900">Best Mission Concept Award (Senior Category):</strong>{" "}
              NASA Space Apps Challenge 2025; built an AI model to classify exoplanets.
            </li>
            <li>
              <strong className="text-neutral-900">1st Place (out of 150 teams):</strong>{" "}
              UI/UX Hackathon by ACM AJCE, 2025.
            </li>
            <li>
              <strong className="text-neutral-900">Selected for Smart India Hackathon (SIH):</strong>{" "}
              Institutional Level Finalist, 2024.
            </li>
          </ul>
        </section>

        {/* Line Breaker */}
        <hr className="border-neutral-200/90" />

        {/* ── SECTION: Certifications & Leadership ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 pt-0.5">
          {/* Certifications */}
          <section className="space-y-2 sm:space-y-2.5">
            <div className="flex items-center gap-2 pb-1.5 border-b border-neutral-300/90">
              <IconCertificate size={16} className="text-black shrink-0" />
              <h2 className="text-xs sm:text-sm font-black uppercase tracking-wider text-neutral-950">
                Certifications
              </h2>
            </div>
            <ul className="space-y-1 text-xs sm:text-sm text-neutral-700 list-disc list-outside pl-4 pt-0.5">
              <li><strong>Cloud Computing</strong> — NPTEL, IIT Kharagpur (2026)</li>
              <li><strong>Enterprise Data Science</strong> — IBM (2024)</li>
              <li><strong>Introduction to Front-End Development</strong> — Coursera (2024)</li>
            </ul>
          </section>

          {/* Leadership */}
          <section className="space-y-2 sm:space-y-2.5">
            <div className="flex items-center gap-2 pb-1.5 border-b border-neutral-300/90">
              <IconUsers size={16} className="text-black shrink-0" />
              <h2 className="text-xs sm:text-sm font-black uppercase tracking-wider text-neutral-950">
                Leadership &amp; Community
              </h2>
            </div>
            <ul className="space-y-1 text-xs sm:text-sm text-neutral-700 list-disc list-outside pl-4 pt-0.5">
              <li><strong>Web Team Lead</strong> — GDG on Campus AJCE (Oct 2025 – Apr 2026)</li>
              <li><strong>Professional Organizer</strong> — GDG on Campus AJCE (Nov 2026 – Present)</li>
              <li><strong>Chief Creative Officer (CCO)</strong> — MakerHub IEDC AJCE (Jul 2025 – Apr 2026)</li>
            </ul>
          </section>
        </div>

        {/* Line Breaker */}
        <hr className="border-neutral-200/90" />

        {/* ── SECTION: Instant Developer CV Action (Design Deck Removed) ── */}
        <div className="my-6 sm:my-8 pt-1 sm:pt-2 flex justify-center">
          <a
            href="/resume/Abin_Varghese_Resume.pdf"
            download="Abin Varghese_resume.pdf"
            className="group inline-flex items-center justify-between gap-3 sm:gap-8 rounded-xl sm:rounded-2xl border border-neutral-300/90 bg-white/95 px-4 py-3.5 sm:px-6 sm:py-4.5 shadow-2xs transition hover:border-black hover:shadow-xs w-full max-w-md"
          >
            <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
              <div className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-black text-white shadow-2xs">
                <IconFileText size={20} stroke={2} className="text-white" />
              </div>
              <div className="text-left min-w-0">
                <p className="text-sm font-bold text-neutral-900 leading-tight truncate">Download Developer CV</p>
                <p className="text-[11px] sm:text-xs text-neutral-500 mt-0.5 truncate">Official PDF Document · Code &amp; Systems</p>
              </div>
            </div>
            <IconDownload size={20} className="text-neutral-500 group-hover:text-black transition shrink-0" />
          </a>
        </div>

        {/* ── SECTION: Outbound Links ── */}
        <div className="pt-4 sm:pt-6 border-t border-neutral-300/90">
          <p className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2.5 sm:mb-3">
            Connect &amp; Profiles
          </p>
          <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-2 text-xs sm:text-sm text-neutral-700">
            <a
              href="https://github.com/AbinVarghexe"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold hover:text-black transition"
            >
              <IconArrowUpRight size={15} className="text-black shrink-0" />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/toabinvarghese"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold hover:text-black transition"
            >
              <IconArrowUpRight size={15} className="text-black shrink-0" />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://www.behance.net/toabinvarghese"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold hover:text-black transition"
            >
              <IconArrowUpRight size={15} className="text-black shrink-0" />
              <span>Behance</span>
            </a>
            <a
              href="mailto:abinnnvarghese@gmail.com"
              className="inline-flex items-center gap-1 font-semibold hover:text-black transition"
            >
              <IconArrowUpRight size={15} className="text-black shrink-0" />
              <span>Email</span>
            </a>
            <a
              href="tel:+916282824259"
              className="inline-flex items-center gap-1 font-semibold hover:text-black transition"
            >
              <IconArrowUpRight size={15} className="text-black shrink-0" />
              <span>+91 6282824259</span>
            </a>
          </div>
        </div>
      </motion.div>

      {/* ── 5. Interactive Download Modal ── */}
      <ResumeDownloadModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </ResumePaperLayout>
  );
}
