"use client";

import { useState, useEffect } from "react";
import { navLinks, personalInfo } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-shadow duration-200 ${
        scrolled
          ? "bg-surface-canvas/90 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.04)]"
          : "bg-surface-canvas/90 backdrop-blur-md"
      }`}
    >
      <div className="h-16 max-w-5xl mx-auto px-margin md:px-margin-desktop flex items-center justify-between">
        {/* Left: Brand */}
        <div className="flex items-center gap-space-md">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="group flex items-center gap-space-xs text-on-surface hover:text-primary transition-colors cursor-pointer"
          >
            <span className="font-sans text-lg font-semibold tracking-tight text-primary">
              {personalInfo.name}
            </span>
            <span className="font-mono text-[11px] font-medium text-text-muted transition-transform group-hover:translate-x-0.5">
              /&gt;
            </span>
          </a>
          {/* Availability Badge */}
          <div className="hidden sm:flex items-center gap-space-xs px-space-sm py-0.5 rounded-full bg-surface-container-low">
            <span className="w-1.5 h-1.5 rounded-full bg-terminal-success animate-pulse-dot" />
            <span className="font-mono text-[11px] font-medium tracking-wide text-on-surface-variant">
              Available for new opportunities
            </span>
          </div>
        </div>

        {/* Center: Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-space-lg">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNav(e, link.href)}
              className="font-sans text-[13px] text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Avatar / Mobile menu toggle */}
        <div className="flex items-center gap-space-md">
          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-container-low transition-colors"
            aria-label="Toggle navigation menu"
          >
            <svg className="w-4 h-4 text-on-surface" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
          {/* Avatar icon */}
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <svg className="w-4 h-4 text-on-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Mobile Nav Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-surface-canvas/95 backdrop-blur-xl border-t border-hairline-border">
          <nav className="max-w-5xl mx-auto px-margin py-space-md flex flex-col gap-space-sm">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNav(e, link.href)}
                className="text-left font-sans text-[15px] text-on-surface-variant hover:text-primary transition-colors py-2 border-b border-hairline-border/50"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
