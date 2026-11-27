import Image from "next/image";
import { personalInfo } from "@/lib/data";

export default function Hero() {
  return (
    <section className="flex flex-col gap-space-lg pt-space-md">
      {/* Mobile Top Avatar & Status (shown only on mobile < md) */}
      <div className="flex items-center gap-space-md pb-2 md:hidden">
        <div className="relative w-14 h-14 rounded-full overflow-hidden bg-surface-container-high flex-shrink-0 shadow-sm border border-hairline-border">
          <Image
            src="/manish-portfolio-portrait.jpg"
            alt={`${personalInfo.name} profile portrait`}
            width={56}
            height={56}
            unoptimized
            className="w-full h-full object-cover object-top scale-[2.0] origin-[50%_3%]"
            priority
          />
        </div>
        <div className="flex flex-col gap-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-terminal-success animate-pulse-dot" />
            <span className="font-mono text-[11px] text-on-surface-variant font-medium">
              {personalInfo.availability}
            </span>
          </div>
          <span className="font-mono text-[11px] text-text-muted">
            {personalInfo.location}
          </span>
        </div>
      </div>

      {/* Desktop Status Meta Bar */}
      <div className="hidden md:flex flex-wrap items-center justify-between gap-space-sm pb-space-xs border-b border-hairline-border">
        <div className="flex items-center gap-space-xs">
          <span className="w-2 h-2 rounded-full bg-terminal-success animate-pulse-dot" />
          <span className="font-mono text-[11px] font-medium text-on-surface-variant uppercase tracking-wider">
            {personalInfo.availability} — {personalInfo.location}
          </span>
        </div>
        <span className="font-mono text-[11px] font-medium text-text-muted">
          Software Engineering Portfolio
        </span>
      </div>

      {/* Main Hero Content */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-space-lg lg:gap-space-xl items-start pt-space-sm">
        {/* Left Column */}
        <div className="md:col-span-8 flex flex-col gap-space-md">
          <div className="flex flex-col gap-space-xs">
            <span className="hidden md:block font-mono text-[13px] font-medium text-text-muted uppercase tracking-widest">
              {personalInfo.eyebrow}
            </span>
            <h1 className="font-sans text-[36px] md:text-[44px] lg:text-[56px] font-semibold text-primary tracking-tight leading-[44px] md:leading-[52px] lg:leading-[64px]">
              Hi, I&apos;m {personalInfo.name}.
            </h1>
            <p className="font-sans text-[17px] md:text-[20px] font-medium md:font-normal text-secondary tracking-tight leading-[26px] md:leading-[28px]">
              {personalInfo.role}
            </p>
          </div>
          <p className="font-sans text-[15px] md:text-[17px] text-on-surface-variant leading-[24px] md:leading-[28px] max-w-2xl">
            {personalInfo.introduction}
          </p>

          {/* Actions & Social Links Row */}
          <div className="flex flex-wrap items-center gap-4 pt-space-xs">
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-primary text-on-primary font-mono text-[12px] md:text-[13px] font-medium tracking-wide hover:opacity-90 transition-opacity cursor-pointer group shadow-xs"
              title="Download Manish Soni's Resume"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.5V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
              </svg>
              <span>Download Resume</span>
              <span className="font-mono text-[11px] text-on-primary/70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                ↗
              </span>
            </a>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[13px] text-primary">
              <SocialLink href={`mailto:${personalInfo.email}`} label="Email" />
              <Separator />
              <SocialLink href={personalInfo.github} label="GitHub" external />
              <Separator />
              <SocialLink href={personalInfo.linkedin} label="LinkedIn" external />
            </div>
          </div>
        </div>

        {/* Right Column: Portrait + Real Metadata */}
        <div className="hidden md:flex md:col-span-4 flex-col gap-space-md">
          <div className="relative w-full aspect-square max-w-[200px] lg:max-w-[240px] bg-surface-container-low overflow-hidden rounded-lg border border-hairline-border group">
            <Image
              src="/manish-portfolio-portrait.jpg"
              alt={`Portrait of ${personalInfo.name}, Software Engineer`}
              width={240}
              height={240}
              unoptimized
              className="w-full h-full object-cover object-top scale-[1.55] origin-[50%_4%]"
              priority
            />
          </div>
          {/* Authentic Metadata Badges */}
          <div className="flex flex-col gap-space-xs pt-space-xs max-w-[200px] lg:max-w-[240px]">
            <MetaRow label="DEGREE" value="B.E. Information Science" />
            <MetaRow label="COLLEGE" value="SMVIT Bengaluru (VTU)" />
            <MetaRow label="ACADEMICS" value="8.51 CGPA (2022–2026)" />
            <MetaRow label="STATUS" value={personalInfo.availability} />
          </div>
        </div>
      </div>
    </section>
  );
}

function SocialLink({
  href,
  label,
  external,
}: {
  href: string;
  label: string;
  external?: boolean;
}) {
  return (
    <a
      className="inline-flex items-center gap-1 font-mono text-[13px] font-medium text-primary hover:text-secondary transition-colors group cursor-pointer"
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span>{label}</span>
      <span className="font-mono text-[11px] text-text-muted group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
        ↗
      </span>
    </a>
  );
}

function Separator() {
  return <span className="text-text-muted/40 font-mono">/</span>;
}

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-2 text-[13px] py-1 border-b border-hairline-border">
      <span className="text-text-muted font-mono text-[11px] font-medium shrink-0">{label}</span>
      <span className="font-sans text-[12px] lg:text-[13px] text-primary font-medium text-right whitespace-nowrap">{value}</span>
    </div>
  );
}
