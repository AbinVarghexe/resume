interface SkillIconProps {
  name: string;
}

const SHARED_SKILLICON: Record<string, string> = {
  JavaScript: "js",
  C: "c",
  HTML: "html",
  CSS: "css",
  Docker: "docker",
  Git: "git",
  Photoshop: "ps",
  Illustrator: "ai",
  "Premiere Pro": "pr",
};

const THEMED_SKILLICON: Record<string, string> = {
  Python: "py",
  React: "react",
  "Next.js": "nextjs",
  "Tailwind CSS": "tailwind",
  "Material-UI": "materialui",
  Vite: "vite",
  TensorFlow: "tensorflow",
  AWS: "aws",
  "CI/CD": "githubactions",
  Vercel: "vercel",
  Firebase: "firebase",
  "Machine Learning": "sklearn",
  "Deep Learning": "pytorch",
  Figma: "figma",
  Blender: "blender",
};

export default function SkillIcon({ name }: SkillIconProps) {
  const cls = "size-4 shrink-0 rounded-[4px]";

  const sharedId = SHARED_SKILLICON[name];
  if (sharedId) {
    return (
      // Local SVG icon from skillicons.dev
      // eslint-disable-next-line @next/next/no-img-element
      <img src={`/skills/${sharedId}.svg`} alt="" width={16} height={16} className={cls} />
    );
  }

  const themedId = THEMED_SKILLICON[name];
  if (themedId) {
    return (
      <>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/skills/${themedId}-light.svg`}
          alt=""
          width={16}
          height={16}
          className={`${cls} dark:hidden`}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/skills/${themedId}-dark.svg`}
          alt=""
          width={16}
          height={16}
          className={`${cls} hidden dark:inline-block`}
        />
      </>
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
