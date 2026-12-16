interface SectionDividerProps {
  badge: string;
  title: string;
  description: string;
}

export default function SectionDivider({ badge, title, description }: SectionDividerProps) {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 text-center">
      <div className="flex w-full items-center gap-3">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent from-5% via-border via-95% to-transparent" />
        <span className="inline-flex items-center rounded-xl border border-border bg-primary px-4 py-1 text-xs font-medium text-primary-foreground shadow-2xs sm:text-sm">
          {badge}
        </span>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent from-5% via-border via-95% to-transparent" />
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl font-bold tracking-tighter text-foreground sm:text-4xl">
          {title}
        </h2>
        <p className="mx-auto max-w-lg text-pretty text-sm text-muted-foreground sm:text-base">
          {description}
        </p>
      </div>
    </div>
  );
}
