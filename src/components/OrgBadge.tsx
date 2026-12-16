import Image from "next/image";

interface OrgBadgeProps {
  name: string;
  logo?: string;
  logoBg?: "dark" | "light" | "full";
  monogram?: string;
}

export default function OrgBadge({ name, logo, logoBg = "light", monogram }: OrgBadgeProps) {
  const baseRing =
    "relative flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border shadow-2xs ring-2 ring-border/40 sm:size-10";

  if (logo) {
    const bgClass =
      logoBg === "dark"
        ? "bg-[#090b10]"
        : logoBg === "full"
          ? "bg-transparent"
          : "bg-white p-1";

    const isSvg = logo.endsWith(".svg");

    return (
      <div className={`${baseRing} ${bgClass}`}>
        {isSvg ? (
          // Local SVG assets rendered directly to avoid Next image optimizer overhead.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={logo}
            alt={`${name} logo`}
            className="h-full w-full object-contain"
          />
        ) : (
          <Image
            src={logo}
            alt={`${name} logo`}
            width={40}
            height={40}
            className="h-full w-full object-contain"
          />
        )}
      </div>
    );
  }

  return (
    <div className={`${baseRing} bg-muted/70 text-foreground/80`}>
      <span className="font-mono text-[11px] font-semibold tracking-tight">
        {monogram ?? name.slice(0, 2).toUpperCase()}
      </span>
    </div>
  );
}
