import { experiences } from "@/lib/data";

export default function Experience() {
  return (
    <section className="flex flex-col gap-space-xl" id="experience">
      {/* Section Header */}
      <div className="flex items-baseline justify-between border-b border-hairline-border pb-space-xs">
        <div className="flex items-center gap-space-xs whitespace-nowrap">
          <span className="font-mono text-[13px] font-semibold tracking-wider text-primary">
            02 //
          </span>
          <h2 className="font-mono text-[13px] uppercase tracking-wider text-primary font-medium">
            Experience
          </h2>
        </div>
        <span className="font-mono text-[11px] font-medium text-text-muted hidden sm:inline">
          [ WORK EXPERIENCE ]
        </span>
        <span className="font-mono text-[11px] font-medium text-text-muted sm:hidden">
          Industry
        </span>
      </div>

      {/* Experience Timeline Entries */}
      <div className="flex flex-col">
        {experiences.map((item) => (
          <div
            key={`${item.period}-${item.company}`}
            className="grid grid-cols-1 md:grid-cols-12 gap-space-sm md:gap-space-md py-space-lg border-b border-hairline-border last:border-b-0"
          >
            {/* Left: Period + Type Tag */}
            <div className="md:col-span-3 flex md:flex-col items-center md:items-start justify-between md:justify-start gap-2">
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 bg-terminal-success" />
                <span className="font-mono text-[13px] font-medium text-primary tabular-nums">
                  {item.period}
                </span>
              </div>
              <span className="md:ml-4 px-2 py-0.5 rounded-sm bg-surface-container-low border border-hairline-border/60 font-mono text-[11px] font-medium text-text-muted uppercase tracking-wider w-fit">
                {item.tag}
              </span>
            </div>

            {/* Right: Role, Company & Highlights */}
            <div className="md:col-span-9 flex flex-col gap-2">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-2">
                <h3 className="font-sans text-[19px] font-medium text-primary leading-[26px]">
                  {item.role}
                </h3>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm bg-surface-container border border-primary/30 text-primary font-mono text-[11px] font-semibold tracking-wide whitespace-nowrap w-fit">
                  {item.company}
                </span>
              </div>

              <ul className="flex flex-col gap-1.5 pt-1 font-sans text-[14px] md:text-[15px] text-on-surface-variant leading-relaxed">
                {item.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="text-text-muted font-mono text-xs mt-1">·</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
