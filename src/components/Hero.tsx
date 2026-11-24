import Image from "next/image";
import { personalInfo } from "@/lib/data";

export default function Hero() {
  return (
    <section className="flex flex-col gap-space-lg pt-space-md">
      {/* Mobile Top Avatar & Status (shown only on mobile < md) */}
      <div className="flex items-center gap-space-md pb-2 md:hidden">
        <div className="relative w-14 h-14 rounded-full overflow-hidden bg-surface-container-high flex-shrink-0 shadow-sm border border-hairline-border">
          <Image
            src="/avatar.jpg"
            alt="Manish profile portrait"
            width={56}
            height={56}
            className="w-full h-full object-cover grayscale-[15%] contrast-[1.05]"
            priority
          />
        </div>
        <div className="flex flex-col gap-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-terminal-success animate-pulse-dot" />
            <span className="font-mono text-[11px] text-on-surface-variant font-medium">
              Available for new opportunities
            </span>
          </div>
          <span className="font-mono text-[11px] text-text-muted">
            {personalInfo.location}
          </span>
        </div>
      </div>

      {/* Desktop Status Meta Bar (hidden on mobile, matches desktop screenshot) */}
      <div className="hidden md:flex flex-wrap items-center justify-between gap-space-sm pb-space-xs border-b border-hairline-border">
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
            <span className="hidden md:block font-mono text-[13px] font-medium text-text-muted uppercase tracking-widest">
              {personalInfo.eyebrow}
            </span>
            <h1 className="font-sans text-[36px] md:text-[56px] font-semibold text-primary tracking-tight leading-[44px] md:leading-[64px]">
              Hi, I&apos;m {personalInfo.name}.
            </h1>
            <p className="font-sans text-[18px] md:text-[22px] font-medium md:font-normal text-secondary tracking-tight leading-[26px] md:leading-[30px]">
              {personalInfo.role}
            </p>
          </div>
          <p className="font-sans text-[15px] md:text-[17px] text-on-surface-variant leading-[24px] md:leading-[28px] max-w-2xl">
            {personalInfo.introduction}
          </p>

          {/* Social Links Row */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 font-mono text-[13px] text-primary pt-space-xs">
            <SocialLink href={`mailto:${personalInfo.email}`} label="Email" />
            <Separator />
            <SocialLink href={personalInfo.github} label="GitHub" external />
            <Separator />
            <SocialLink href={personalInfo.linkedin} label="LinkedIn" external />
            <Separator />
            <SocialLink href={personalInfo.x} label="X.com" external />
          </div>
        </div>

        {/* Right Column: Portrait + Spec Highlights (Desktop) */}
        <div className="hidden lg:flex lg:col-span-4 flex-col gap-space-md">
          <div className="relative w-full aspect-square max-w-[240px] bg-surface-container-low overflow-hidden rounded border border-hairline-border group">
            <Image
              src="/portrait.jpg"
              alt="Editorial portrait photograph of Manish, software engineer"
              width={240}
              height={240}
              className="w-full h-full object-cover grayscale contrast-110 group-hover:grayscale-0 transition-all duration-500"
              priority
            />
          </div>
          {/* Highlight Badges */}
          <div className="flex flex-col gap-space-xs pt-space-xs max-w-[240px]">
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
      className="inline-flex items-center gap-1 font-mono text-[13px] font-medium text-primary hover:text-secondary transition-colors group"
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
