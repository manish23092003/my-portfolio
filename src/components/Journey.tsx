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
          [ ACADEMIC TIMELINE ]
        </span>
        <span className="font-mono text-[11px] font-medium text-text-muted sm:hidden">
          Academics
        </span>
      </div>

      {/* Academic Timeline Entries */}
      <div className="flex flex-col">
        {journey.map((item) => (
          <div
            key={`${item.period}-${item.tag}`}
            className="grid grid-cols-1 md:grid-cols-12 gap-space-sm md:gap-space-md py-space-lg border-b border-hairline-border last:border-b-0"
          >
            {/* Left: Year + Stage Tag */}
            <div className="md:col-span-3 flex md:flex-col items-center md:items-start justify-between md:justify-start gap-2">
              <div className="flex items-center gap-2.5">
                <span
                  className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                    item.highlight ? "bg-terminal-success" : "bg-primary/70"
                  }`}
                />
                <span className="font-mono text-[13px] font-medium text-primary tabular-nums">
                  {item.period}
                </span>
              </div>
              <span className="md:ml-4 px-2 py-0.5 rounded-sm bg-surface-container-low border border-hairline-border/60 font-mono text-[11px] font-medium text-text-muted uppercase tracking-wider w-fit">
                {item.tag}
              </span>
            </div>

            {/* Right: Qualification, Institution & Score */}
            <div className="md:col-span-9 flex flex-col gap-1.5">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-2">
                <h3 className="font-sans text-[18px] font-medium text-primary leading-[26px]">
                  {item.title}
                </h3>
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm font-mono text-[11px] tracking-wide whitespace-nowrap w-fit ${
                    item.highlight
                      ? "bg-surface-container border border-primary/30 text-primary font-semibold"
                      : "bg-surface-container-low border border-hairline-border text-on-surface-variant font-medium"
                  }`}
                >
                  {item.highlight && (
                    <span className="w-1.5 h-1.5 rounded-full bg-terminal-success flex-shrink-0" />
                  )}
                  <span>{item.score}</span>
                </span>
              </div>
              <p className="font-sans text-[15px] font-medium text-on-surface leading-snug">
                {item.institution}
              </p>
              <p className="font-mono text-[12px] text-secondary">
                {item.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
