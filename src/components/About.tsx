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
            03 //
          </span>
          <h2 className="font-mono text-[13px] uppercase tracking-wider text-primary font-medium">
            About
          </h2>
        </div>
        <span className="font-mono text-[11px] font-medium text-text-muted hidden sm:inline">
          [ ENGINEERING ETHOS ]
        </span>
        <span className="font-mono text-[11px] font-medium text-text-muted sm:hidden">
          Ethos
        </span>
      </div>

      {/* 2-Column Editorial Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
        {/* Left: Quote + Foundation Box */}
        <div className="lg:col-span-5 flex flex-col gap-space-md">
          <blockquote className="font-sans text-[17px] md:text-[18px] font-normal text-primary leading-snug">
            {aboutQuote}
          </blockquote>
          <div className="p-space-md bg-surface-container-low rounded-sm flex flex-col gap-space-xs border border-hairline-border/50">
            <span className="font-mono text-[11px] font-medium text-text-muted uppercase tracking-wider">
              {aboutFoundation.label}
            </span>
            <p className="font-sans text-[13px] text-on-surface leading-relaxed">
              {aboutFoundation.text}
            </p>
          </div>
        </div>

        {/* Right: Authentic Background & Journey Narrative */}
        <div className="lg:col-span-7 flex flex-col gap-space-md font-sans text-[15px] text-on-surface-variant leading-relaxed">
          {aboutParagraphs.map((p, i) => (
            <p key={i}>{p}</p>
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
