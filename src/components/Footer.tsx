import { personalInfo, navLinks } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="w-full bg-surface-canvas border-t border-hairline-border/40">
      <div className="max-w-5xl mx-auto px-margin md:px-margin-desktop pt-space-xl pb-24 md:pb-space-xl flex flex-col md:flex-row items-baseline justify-between gap-space-md">
        <div className="flex flex-col gap-space-xs">
          <span className="font-sans text-[18px] font-medium text-primary tracking-tight">
            {personalInfo.name}
          </span>
          <span className="font-sans text-[13px] text-on-surface-variant">
            {personalInfo.role} • {personalInfo.location}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-x-space-md gap-y-2 md:gap-space-lg">
          {navLinks.slice(0, 5).map((link) => (
            <a
              key={link.href}
              className="font-mono text-[11px] font-medium text-on-surface-variant hover:text-primary transition-colors"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
          <span className="font-mono text-[11px] font-medium text-text-muted">
            © 2026
          </span>
        </div>
      </div>
    </footer>
  );
}
