export default function FlickeringGridBanner() {
  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none absolute inset-x-0 top-0 z-0 h-[110px] overflow-hidden"
    >
      <div
        className="h-full w-full bg-dot-grid text-neutral-300/80 dark:text-neutral-700/60"
        style={{
          maskImage: "linear-gradient(to bottom, black 10%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 10%, transparent 100%)",
        }}
      />
    </div>
  );
}
