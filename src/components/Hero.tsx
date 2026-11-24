import { personalInfo } from "@/lib/data";

export default function Hero() {
  return (
    <section className="flex flex-col gap-space-lg pt-space-md">
      {/* Status Meta Bar */}
      <div className="flex flex-wrap items-center justify-between gap-space-sm pb-space-xs border-b border-hairline-border">
        <div className="flex items-center gap-space-xs">
          <span className="w-2 h-2 rounded-full bg-terminal-success animate-pulse-dot" />
          <span className="font-mono text-[11px] font-medium text-on-surface-variant uppercase tracking-wider">
            Available for new opportunities — {personalInfo.location}
          </span>
        </div>
        <span className="font-mono text-[11px] font-medium text-text-muted">
          {personalInfo.coordinates}
        </span>
      </div>

      {/* Main Hero Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start pt-space-sm">
        {/* Left Column */}
        <div className="lg:col-span-8 flex flex-col gap-space-md">
          <div className="flex flex-col gap-space-xs">
            <span className="font-mono text-[13px] font-medium text-text-muted uppercase tracking-widest">
              {personalInfo.eyebrow}
            </span>
            <h1 className="font-sans text-[36px] md:text-[56px] font-semibold text-primary tracking-tight leading-[44px] md:leading-[64px]">
              Hi, I&apos;m {personalInfo.name}.
            </h1>
            <p className="font-sans text-[22px] font-normal text-secondary tracking-tight leading-[30px]">
              {personalInfo.role}
            </p>
          </div>
          <p className="font-sans text-[17px] text-on-surface-variant leading-[28px] max-w-2xl">
            {personalInfo.introduction}
          </p>
          {/* Social Links */}
          <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
            <SocialLink href={`mailto:${personalInfo.email}`} label="Email" />
            <Separator />
            <SocialLink href={personalInfo.github} label="GitHub" external />
            <Separator />
            <SocialLink href={personalInfo.linkedin} label="LinkedIn" external />
            <Separator />
            <SocialLink href={personalInfo.x} label="X.com" external />
          </div>
        </div>

        {/* Right Column: Portrait + Metadata */}
        <div className="lg:col-span-4 flex flex-col gap-space-md">
          <div className="relative w-full aspect-square max-w-[240px] bg-surface-container-low overflow-hidden rounded">
            <div className="w-full h-full bg-surface-container flex items-center justify-center text-text-muted">
              <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
            </div>
          </div>
          {/* Highlight Badges */}
          <div className="flex flex-col gap-space-xs pt-space-xs">
            <MetaRow label="DEGREE" value={personalInfo.degree} />
            <MetaRow label="SHIPPED" value={personalInfo.shipped} />
            <MetaRow label="DISCIPLINE" value={personalInfo.discipline} />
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
      className="inline-flex items-center gap-space-xs font-mono text-[13px] font-medium text-primary hover:text-secondary transition-colors group"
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
    <div className="flex items-center justify-between text-[13px] py-1 border-b border-hairline-border">
      <span className="text-text-muted font-mono text-[11px] font-medium">{label}</span>
      <span className="font-sans text-[13px] text-primary font-medium">{value}</span>
    </div>
  );
}
