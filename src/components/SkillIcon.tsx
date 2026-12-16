interface SkillIconProps {
  name: string;
}

const SKILLICON_FILE: Record<string, string> = {
  JavaScript: "/skills/js.svg",
  Python: "/skills/py-light.svg",
  C: "/skills/c.svg",
  HTML: "/skills/html.svg",
  CSS: "/skills/css.svg",
  React: "/skills/react-light.svg",
  "Next.js": "/skills/nextjs-light.svg",
  "Tailwind CSS": "/skills/tailwind-light.svg",
  "Material-UI": "/skills/materialui-light.svg",
  Vite: "/skills/vite-light.svg",
  TensorFlow: "/skills/tensorflow-light.svg",
  AWS: "/skills/aws-light.svg",
  Docker: "/skills/docker.svg",
  "CI/CD": "/skills/githubactions-light.svg",
  Git: "/skills/git.svg",
  Vercel: "/skills/vercel-light.svg",
  Firebase: "/skills/firebase-light.svg",
  "Machine Learning": "/skills/sklearn-light.svg",
  "Deep Learning": "/skills/pytorch-light.svg",
  Figma: "/skills/figma-light.svg",
  Photoshop: "/skills/ps.svg",
  Illustrator: "/skills/ai.svg",
  "Premiere Pro": "/skills/pr.svg",
  Blender: "/skills/blender-light.svg",
};

export default function SkillIcon({ name }: SkillIconProps) {
  const cls = "size-4 shrink-0 rounded-[4px]";
  const src = SKILLICON_FILE[name];

  if (src) {
    return (
      // Local SVG icon from skillicons.dev
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt="" width={16} height={16} className={cls} />
    );
  }

  switch (name) {
    case "Framer Motion":
      return (
        <svg viewBox="0 0 24 24" className="size-3.5 shrink-0" aria-hidden="true">
          <path d="M5 4h14v6H12L5 4zm0 6h7l7 6H5v-6zm0 6h7v5l-7-5z" className="fill-foreground" />
        </svg>
      );
    case "Shadcn UI":
      return (
        <svg viewBox="0 0 24 24" className="size-3.5 shrink-0" aria-hidden="true">
          <path
            d="M19 12l-7 7M17 5L5 17"
            className="stroke-foreground"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return null;
  }
}
