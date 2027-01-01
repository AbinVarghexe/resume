export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  location?: string;
  logo?: string;
  logoBg?: "dark" | "light" | "full";
  monogram?: string;
  href?: string;
  bullets: readonly string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  cgpa: string;
  period: string;
  location: string;
  logo?: string;
  logoBg?: "dark" | "light" | "full";
  href?: string;
}

export interface SkillGroup {
  category: string;
  items: readonly string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  context: string;
  year: string;
  metric: string;
  featured?: boolean;
  logo: string;
  repoUrl: string;
  repoLabel: string;
  liveUrl?: string;
  highlights: readonly string[];
  tech: readonly string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  event: string;
  year: string;
  description: string;
  logo?: string;
  logoBg?: "dark" | "light" | "full";
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  logo?: string;
  logoBg?: "dark" | "light" | "full";
  monogram: string;
}

export const RESUME_DATA = {
  profile: {
    name: "Abin Varghese",
    role: "Frontend & Full Stack Developer",
    headline:
      "Final-year CS student building production React & Next.js platforms, multilingual web apps, and AI-powered systems.",
    location: "Thodupuzha, Kerala, India",
    email: "abinnnvarghese@gmail.com",
    phone: "+91 62828 24259",
    phoneHref: "tel:+916282824259",
    website: "https://abinvarghese.app",
    websiteLabel: "abinvarghese.app",
    github: "https://github.com/AbinVarghexe",
    linkedin: "https://www.linkedin.com/in/toabinvarghese",
    behance: "https://www.behance.net/toabinvarghese",
    avatar: "/abin-avatar.webp",
    resumePdfUrl: "/resume/Abin_Varghese_Resume.pdf",
    resumeFilename: "Abin Varghese_resume.pdf",
    pageUrl: "https://resume.abinvarghese.app",
  },
  summary:
    "Final-year B.Tech Computer Science student and Frontend Developer with 2+ years building production web applications with React, Next.js, Tailwind CSS, and Firebase. Delivered multilingual client platforms and an admin dashboard for 1,000+ users. Hands-on with AWS, Docker, CI/CD, and TensorFlow. Web Team Lead (GDG on Campus) and CCO (MakerHub IEDC).",
  experience: [
    {
      id: "incial",
      organization: "INCIAL",
      role: "Frontend Developer & Design Head (Intern)",
      period: "Mar 2024 – Jun 2026",
      logo: "/logos/incial.png",
      logoBg: "dark",
      bullets: [
        "Built and shipped client web products with React, Next.js, and Tailwind CSS, reducing design-to-dev handoff friction through Figma-aligned components.",
        "Contributed to Blaupunkt EV (blaupunkt-ev.com), a multilingual production platform with localized routing, animations, and email workflows.",
      ],
    },
    {
      id: "nest",
      organization: "NeST Technologies",
      role: "DevOps Intern",
      period: "Feb 2026 – Mar 2026",
      location: "Kochi, India",
      logo: "/logos/nest.png",
      logoBg: "light",
      monogram: "NT",
      bullets: [
        "Worked with AWS cloud services, Docker containerization, and web development with CI/CD pipelines.",
      ],
    },
    {
      id: "luminar",
      organization: "Luminar Technolab",
      role: "Data Science & Deep Learning Intern",
      period: "Jun 2025",
      location: "Kochi, India",
      logo: "/logos/luminar.png",
      logoBg: "light",
      monogram: "LT",
      bullets: [
        "Built and optimized ANN and CNN models with TensorFlow, improving Food-101 image classification through data augmentation (rotation, zoom).",
        "Tuned optimizers (Adam, SGD) and loss functions, visualized metrics with Matplotlib and Seaborn, and deployed a custom model on Kaggle.",
      ],
    },
    {
      id: "gdg",
      organization: "GDG on Campus AJCE",
      role: "Web Team Lead",
      period: "Oct 2025 – Apr 2026",
      location: "Kanjirappally, Kerala",
      logo: "/logos/gdg.svg",
      logoBg: "light",
      bullets: [
        "Led the campus web team, then continued as Professional Organizer (Nov 2026 – Present).",
      ],
    },
    {
      id: "makerhub",
      organization: "MakerHub IEDC AJCE",
      role: "Chief Creative Officer (CCO)",
      period: "Jul 2025 – Apr 2026",
      location: "Kanjirappally, Kerala",
      logo: "/logos/makerhub.png",
      logoBg: "light",
      monogram: "MH",
      bullets: [
        "Led the creative team and design initiatives for the college innovation and entrepreneurship hub.",
      ],
    },
  ] satisfies readonly ExperienceItem[],
  education: [
    {
      id: "ajce",
      institution: "Amal Jyothi College of Engineering (Autonomous)",
      degree: "B.Tech in Computer Science & Engineering",
      cgpa: "CGPA: 7.54",
      period: "2023 – 2027 (Expected)",
      location: "Kanjirappally, Kerala",
      logo: "/logos/ajce.png",
      logoBg: "light",
    },
  ] satisfies readonly EducationItem[],
  skillGroups: [
    {
      category: "Languages",
      items: ["JavaScript", "Python", "C", "HTML", "CSS"],
    },
    {
      category: "Frameworks & Libraries",
      items: [
        "React",
        "Next.js",
        "Tailwind CSS",
        "Shadcn UI",
        "Material-UI",
        "Framer Motion",
        "Vite",
        "TensorFlow",
      ],
    },
    {
      category: "Cloud, DevOps & Tools",
      items: ["AWS", "Docker", "CI/CD", "Git", "Vercel", "Firebase"],
    },
    {
      category: "AI / ML",
      items: [
        "Machine Learning",
        "Deep Learning",
        "Neural Networks (ANN, CNN)",
        "Image Classification",
        "NumPy",
        "Pandas",
      ],
    },
    {
      category: "Design",
      items: [
        "UI/UX Design",
        "Responsive Design",
        "Figma",
        "Photoshop",
        "Illustrator",
        "Premiere Pro",
        "Blender",
      ],
    },
  ] satisfies readonly SkillGroup[],
  projects: [
    {
      id: "lightsuvara",
      logo: "/logos/projects/lightsuvara.png",
      title: "LightSuvara Educational Management Admin Dashboard",
      context: "Team Project",
      year: "2026",
      metric: "1,000+ Users",
      featured: true,
      repoUrl: "https://github.com/AbinVarghexe/LigthSuvara-Web-App",
      repoLabel: "github.com/AbinVarghexe/LigthSuvara-Web-App",
      liveUrl: "https://light-suvara-web-app.vercel.app",
      highlights: [
        "Built the web admin panel managing 1,000+ users across schools, animators, and admins.",
        "Implemented role-based access, event workflows, grading, and PDF report generation.",
      ],
      tech: ["React", "Tailwind CSS", "Firebase", "Vite", "Shadcn UI"],
    },
    {
      id: "blaupunkt-ev",
      logo: "/logos/projects/blaupunkt.svg",
      title: "Blaupunkt EV",
      context: "INCIAL",
      year: "2025",
      metric: "International Markets",
      repoUrl: "https://github.com/AbinVarghexe/Blaupunkt-Main",
      repoLabel: "github.com/AbinVarghexe/Blaupunkt-Main",
      liveUrl: "https://blaupunkt-ev.com",
      highlights: [
        "Built a localization-ready product catalog and contact platform serving international markets.",
        "Integrated Resend-powered email workflows and PDF generation (PDF-lib).",
      ],
      tech: ["Next.js", "React", "Tailwind CSS", "next-intl", "Framer Motion"],
    },
    {
      id: "rc-vehicle",
      logo: "/logos/ajce.png",
      title: "Autonomous RC Vehicle",
      context: "VLSI Minor",
      year: "2026",
      metric: "Team of Five",
      repoUrl: "https://github.com/AbinVarghexe/rccar",
      repoLabel: "github.com/AbinVarghexe/rccar",
      highlights: [
        "A self driving four wheel car on a Raspberry Pi 4 that processes its camera feed on board, without the cloud.",
        "Follows lanes and ArUco markers, detects objects with YOLOv8 and stops before obstacles using an ultrasonic sensor.",
      ],
      tech: ["Raspberry Pi 4", "Python", "OpenCV", "YOLOv8", "Flask"],
    },
    {
      id: "drone-swarm",
      logo: "/logos/ajce.png",
      title: "Autonomous Drone Swarm for Disaster Response",
      context: "B.Tech Project",
      year: "2025 – 2026",
      metric: "Simulation",
      repoUrl: "https://github.com/AbinVarghexe/SARAS-Swarm-System",
      repoLabel: "github.com/AbinVarghexe/SARAS-Swarm-System",
      highlights: [
        "A swarm simulation that splits a disaster area into sectors, assigns them to drones by auction and reassigns them if one drops out.",
        "Includes a web ground station for the operator. A research paper on the system is in preparation.",
      ],
      tech: ["Python", "YOLOv8", "ONNX", "MAVLink"],
    },
    {
      id: "internhub",
      logo: "/logos/projects/internhub.png",
      title: "InternHub AJCE: Centralized Internship Platform",
      context: "INCIAL",
      year: "2024",
      metric: "100+ Users at Launch",
      repoUrl: "https://github.com/AbinVarghexe/Intern-Hub",
      repoLabel: "github.com/AbinVarghexe/Intern-Hub",
      liveUrl: "https://intern-hub-sable.vercel.app",
      highlights: [
        "Contributed to a centralized internship hub for TBI AJCE students, onboarding 100+ users at launch.",
      ],
      tech: ["HTML", "CSS", "JavaScript"],
    },
  ] satisfies readonly ProjectItem[],
  achievements: [
    {
      id: "nasa-space-apps",
      title: "Best Mission Concept Award (Senior Category)",
      event: "NASA Space Apps Challenge 2025",
      year: "2025",
      description: "Developed an AI model to classify exoplanets.",
      logo: "/logos/nasa.svg",
      logoBg: "light",
    },
    {
      id: "acm-hackathon",
      title: "1st Place out of 150 Teams",
      event: "UI/UX Hackathon by ACM AJCE",
      year: "2025",
      description: "Won 1st place among 150 competing teams in product & interface design.",
      logo: "/logos/acm-ajce.png",
      logoBg: "dark",
    },
    {
      id: "sih-2024",
      title: "Institutional Level Selection",
      event: "Smart India Hackathon (SIH)",
      year: "2024",
      description: "Selected at the institutional level for Smart India Hackathon 2024.",
      logo: "/logos/sih.png",
      logoBg: "light",
    },
  ] satisfies readonly AchievementItem[],
  certifications: [
    {
      id: "nptel-cloud",
      title: "NPTEL Cloud Computing",
      issuer: "IIT Kharagpur",
      year: "2026",
      logo: "/logos/nptel.png",
      logoBg: "light",
      monogram: "IIT",
    },
    {
      id: "ibm-ds",
      title: "IBM Enterprise Data Science",
      issuer: "IBM",
      year: "2024",
      logo: "/logos/ibm.png",
      logoBg: "light",
      monogram: "IBM",
    },
    {
      id: "coursera-fe",
      title: "Introduction to Front-End Development",
      issuer: "Coursera",
      year: "2024",
      logo: "/logos/coursera.svg",
      logoBg: "full",
      monogram: "CR",
    },
  ] satisfies readonly CertificationItem[],
} as const;
