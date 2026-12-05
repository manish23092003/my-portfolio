import {
  aboutQuote,
  aboutFoundation,
  aboutParagraphs,
  aboutBadges,
} from "@/lib/data";

export default function About() {
  return (
    <section className="flex flex-col gap-space-xl" id="about">
      {/* Section Header */}
      <div className="flex items-baseline justify-between border-b border-hairline-border pb-space-xs">
        <div className="flex items-center gap-space-xs whitespace-nowrap">
          <span className="font-mono text-[13px] font-semibold tracking-wider text-primary">
            04 //
          </span>
          <h2 className="font-mono text-[13px] uppercase tracking-wider text-primary font-medium">
            About
          </h2>
        </div>
        <span className="font-mono text-[11px] font-medium text-text-muted hidden sm:inline">
          [ ENGINEERING ETHOS &amp; BACKGROUND ]
        </span>
        <span className="font-mono text-[11px] font-medium text-text-muted sm:hidden">
          Background
        </span>
      </div>

      {/* 2-Column Editorial Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
        {/* Left: Quote + Education Foundation Box */}
        <div className="lg:col-span-5 flex flex-col gap-space-md">
          <blockquote className="font-sans text-[17px] md:text-[18px] font-normal text-primary leading-snug">
            {aboutQuote}
          </blockquote>
          <div className="p-space-md bg-surface-container-low rounded-sm flex flex-col gap-space-xs border border-hairline-border/50">
            <span className="font-mono text-[11px] font-medium text-text-muted uppercase tracking-wider">
              {aboutFoundation.label}
            </span>
            <div className="flex flex-col gap-1 text-[13px] pt-1">
              <span className="font-sans text-primary font-medium">
                {aboutFoundation.degree}
              </span>
              <span className="font-sans text-on-surface-variant text-[12px]">
                {aboutFoundation.branch}
              </span>
              <span className="font-sans text-on-surface-variant text-[12px]">
                {aboutFoundation.institution}
              </span>
              <div className="flex items-center gap-space-sm font-mono text-[11px] text-text-muted pt-1">
                <span>{aboutFoundation.duration}</span>
                <span>•</span>
                <span className="text-primary font-medium">{aboutFoundation.cgpa}</span>
              </div>
              <div className="mt-2 pt-2 border-t border-hairline-border/60 flex flex-col gap-1.5 font-mono text-[11px] text-on-surface">
                {aboutFoundation.certifications.map((cert) => (
                  <div key={cert} className="flex items-start gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-terminal-success mt-1.5 flex-shrink-0" />
                    <span>{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Authentic Background Prose */}
        <div className="lg:col-span-7 flex flex-col gap-space-md font-sans text-[15px] text-on-surface-variant leading-relaxed">
          {aboutParagraphs.map((p, i) => (
            <p
              key={i}
              className={i === 0 ? "text-[16px] text-on-surface leading-[26px]" : undefined}
            >
              {p}
            </p>
          ))}
          {/* Badge row */}
          <div className="pt-space-sm flex flex-wrap items-center gap-x-space-lg gap-y-2 text-[13px] text-primary font-medium">
            {aboutBadges.map((badge) => (
              <div key={badge} className="flex items-center gap-space-xs">
                <svg className="w-4 h-4 text-secondary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{badge}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
