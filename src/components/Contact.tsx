"use client";

import { useState, useCallback } from "react";
import { personalInfo, contactInfo } from "@/lib/data";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(personalInfo.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => {
      window.location.href = `mailto:${personalInfo.email}`;
    });
  }, []);

  return (
    <section className="flex flex-col gap-space-xl pb-space-xl" id="contact">
      {/* Section Header */}
      <div className="flex items-baseline justify-between border-b border-hairline-border pb-space-xs">
        <div className="flex items-center gap-space-xs whitespace-nowrap">
          <span className="font-mono text-[13px] font-semibold tracking-wider text-primary">
            06 //
          </span>
          <h2 className="font-mono text-[13px] uppercase tracking-wider text-primary font-medium">
            Contact
          </h2>
        </div>
        <span className="font-mono text-[11px] font-medium text-text-muted hidden sm:inline">
          [ TRANSMISSION READY ]
        </span>
        <span className="font-mono text-[11px] font-medium text-text-muted sm:hidden">
          Direct
        </span>
      </div>

      {/* Widescreen Editorial CTA */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
        {/* Left */}
        <div className="lg:col-span-7 flex flex-col gap-space-md">
          <h3 className="font-sans text-[24px] md:text-[32px] font-medium text-primary tracking-tight leading-[32px] md:leading-[40px]">
            {contactInfo.heading}
          </h3>
          <p className="font-sans text-[15px] md:text-[17px] text-on-surface-variant leading-[24px] md:leading-[28px]">
            {contactInfo.description}
          </p>
          {/* Status Indicator */}
          <div className="flex items-center gap-space-xs text-[13px] pt-space-xs">
            <span className="w-2 h-2 rounded-full bg-terminal-success flex-shrink-0 animate-pulse-dot" />
            <span className="text-on-surface font-medium">
              {contactInfo.statusText}
            </span>
          </div>
        </div>

        {/* Right: Direct Transmission Email Box */}
        <div className="lg:col-span-5 flex flex-col gap-space-md">
          <div className="p-space-md bg-surface-container-low rounded-sm flex flex-col gap-space-sm border border-hairline-border/50">
            <span className="font-mono text-[11px] font-medium text-text-muted uppercase tracking-wider">
              Direct Transmission
            </span>
            <div className="flex items-center justify-between gap-space-xs bg-surface-canvas px-3 py-2 rounded-sm border border-hairline-border/60">
              <span className="font-mono text-[13px] font-medium text-primary select-all truncate">
                {personalInfo.email}
              </span>
              <button
                id="copy-btn"
                onClick={handleCopy}
                className={`font-mono text-[11px] font-medium px-2 py-1 rounded-sm transition-colors cursor-pointer flex-shrink-0 ${
                  copied
                    ? "bg-terminal-success text-white"
                    : "bg-surface-container hover:bg-surface-container-high text-primary"
                }`}
              >
                {copied ? "COPIED" : "COPY"}
              </button>
            </div>
            <a
              className="w-full text-center py-2.5 px-4 rounded-sm bg-primary text-on-primary font-mono text-[13px] font-medium tracking-wide hover:opacity-90 transition-opacity cursor-pointer"
              href={`mailto:${personalInfo.email}`}
            >
              Send Direct Email
            </a>
          </div>

          {/* Social & Resume Links */}
          <div className="flex flex-wrap items-center justify-between gap-y-2 px-space-xs text-[13px] pt-space-xs border-t border-hairline-border">
            <ContactLink href={personalInfo.resumeUrl} label="Download Resume" />
            <ContactLink href={personalInfo.github} label="GitHub Profile" />
            <ContactLink href={personalInfo.linkedin} label="LinkedIn Network" />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      className="font-mono text-[11px] font-medium text-primary hover:text-secondary flex items-center gap-1 group cursor-pointer"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span>{label}</span>
      <span className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
        ↗
      </span>
    </a>
  );
}
