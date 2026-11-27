import { journey } from "@/lib/data";

export default function Journey() {
  return (
    <section className="flex flex-col gap-space-xl" id="journey">
      {/* Section Header */}
      <div className="flex items-baseline justify-between border-b border-hairline-border pb-space-xs">
        <div className="flex items-center gap-space-xs whitespace-nowrap">
          <span className="font-mono text-[13px] font-semibold tracking-wider text-primary">
            04 //
          </span>
          <h2 className="font-mono text-[13px] uppercase tracking-wider text-primary font-medium">
            Journey
          </h2>
        </div>
        <span className="font-mono text-[11px] font-medium text-text-muted hidden sm:inline">
          [ CHRONOLOGY &amp; IMPACT ]
        </span>
        <span className="font-mono text-[11px] font-medium text-text-muted sm:hidden">
          Chronology
        </span>
      </div>

      {/* Timeline Entries */}
      <div className="flex flex-col">
        {journey.map((item, i) => (
          <div
            key={i}
            className="grid grid-cols-1 md:grid-cols-12 gap-space-sm md:gap-space-md py-space-lg border-b border-hairline-border last:border-b-0"
          >
            {/* Left: Date + Category Tag */}
            <div className="md:col-span-3 flex md:flex-col items-center md:items-start justify-between md:justify-start gap-2">
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary/70 flex-shrink-0" />
                <span className="font-mono text-[13px] font-medium text-primary tabular-nums">
                  {item.period}
                </span>
              </div>
              <span className="md:ml-4 px-2 py-0.5 rounded-sm bg-surface-container-low border border-hairline-border/60 font-mono text-[11px] font-medium text-text-muted uppercase tracking-wider w-fit">
                {item.tag}
              </span>
            </div>
            {/* Right: Content */}
            <div className="md:col-span-9 flex flex-col gap-space-xs">
              <h3 className="font-sans text-[18px] font-medium text-primary leading-[26px]">
                {item.title}
              </h3>
              {item.subtitle && (
                <p className="font-mono text-[12px] text-secondary">
                  {item.subtitle}
                </p>
              )}
              <p className="font-sans text-[15px] text-on-surface-variant leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
