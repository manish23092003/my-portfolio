"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { achievements } from "@/lib/data";
import type { Achievement } from "@/lib/data";

export default function Achievements() {
  const [activeItem, setActiveItem] = useState<Achievement | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeItem) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeItem]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const closeLightbox = () => {
    dialogRef.current?.close();
    setActiveItem(null);
  };

  return (
    <section className="flex flex-col gap-space-xl" id="achievements">
      {/* Section Header */}
      <div className="flex flex-col gap-space-sm">
        <div className="flex items-baseline justify-between border-b border-hairline-border pb-space-xs">
          <div className="flex items-center gap-space-xs whitespace-nowrap">
            <span className="font-mono text-[13px] font-semibold tracking-wider text-primary">
              07 //
            </span>
            <h2 className="font-mono text-[13px] uppercase tracking-wider text-primary font-medium">
              Achievements &amp; Recognition
            </h2>
          </div>
          <span className="font-mono text-[11px] font-medium text-text-muted hidden sm:inline">
            [ HACKATHONS &amp; RECOGNITION ]
          </span>
          <span className="font-mono text-[11px] font-medium text-text-muted sm:hidden">
            Recognition
          </span>
        </div>
        <p className="font-sans text-[15px] text-on-surface-variant leading-relaxed">
          Milestones, hackathon accomplishments, and recognition from the developer community.
        </p>
      </div>

      {/* Balanced 2-Column Editorial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
        {achievements.map((item) => (
          <article
            key={item.id}
            className="flex flex-col bg-surface-container-low/40 border border-hairline-border hover:border-primary/30 rounded-md overflow-hidden transition-colors"
          >
            {/* Clickable Visual Frame (aspect-[4/3]) */}
            <button
              type="button"
              onClick={() => setActiveItem(item)}
              aria-label={`View full-resolution ${item.evidenceLabel} for ${item.event}`}
              className={`w-full aspect-[4/3] border-b border-hairline-border relative overflow-hidden group/media cursor-zoom-in text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/50 ${
                item.kind === "certificate"
                  ? "bg-white p-2.5 sm:p-3"
                  : "bg-surface-container"
              }`}
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                width={item.imageWidth}
                height={item.imageHeight}
                sizes="(max-width: 768px) 100vw, 460px"
                className={`w-full h-full transition-transform duration-300 group-hover/media:scale-[1.02] ${
                  item.kind === "certificate"
                    ? "object-contain"
                    : "object-cover object-center"
                }`}
              />
              <div className="absolute inset-0 bg-black/0 group-hover/media:bg-black/10 transition-colors duration-300 pointer-events-none" />
              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-1 rounded-sm bg-primary/90 text-on-primary font-mono text-[10px] font-medium tracking-wide opacity-0 translate-y-0.5 group-hover/media:opacity-100 group-hover/media:translate-y-0 transition-all duration-200 pointer-events-none shadow-sm">
                <span>View Full Image</span>
                <span>⤢</span>
              </span>
            </button>

            {/* Structured Achievement Details */}
            <div className="p-space-md flex flex-col gap-space-sm flex-1">
              {/* Rank / Achievement Pill + Right Meta */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-sm bg-surface-container border border-primary/25 font-mono text-[11px] font-semibold tracking-wider text-primary uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-terminal-success flex-shrink-0" />
                  <span>{item.badge}</span>
                </span>
                <span className="font-mono text-[11px] font-medium text-text-muted">
                  {item.metaRight}
                </span>
              </div>

              {/* Event & Award */}
              <div className="flex flex-col gap-0.5">
                <h3 className="font-sans text-[19px] font-medium text-primary tracking-tight leading-snug">
                  {item.event}
                </h3>
                <p className="font-sans text-[14px] font-medium text-on-surface">
                  {item.award}
                </p>
              </div>

              {/* Organizer & Location */}
              <p className="font-mono text-[12px] text-secondary">
                {item.organizer}
                {item.location ? ` • ${item.location}` : ""}
              </p>

              {/* Recognition Description */}
              <p className="font-sans text-[14px] text-on-surface-variant leading-relaxed">
                {item.recognition}
              </p>

              {/* Partners & Lightbox Action Footer */}
              <div className="mt-auto pt-3 border-t border-hairline-border flex flex-col gap-2.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-mono text-[11px] text-text-muted mr-1">
                    Partners:
                  </span>
                  {item.partners.map((partner) => (
                    <span
                      key={partner}
                      className="px-2 py-0.5 rounded-sm bg-surface-container text-secondary font-mono text-[11px] font-medium"
                    >
                      {partner}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                  <span className="text-text-muted">{item.evidenceLabel}</span>
                  <button
                    type="button"
                    onClick={() => setActiveItem(item)}
                    className="font-medium text-primary hover:text-secondary transition-colors inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>Open Full View</span>
                    <span>⤢</span>
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Accessible Native Dialog Lightbox */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby={headingId}
        onClose={() => {
          if (dialogRef.current) {
            dialogRef.current.returnValue = "";
          }
          setActiveItem(null);
        }}
        className="m-auto w-[min(92vw,960px)] max-h-[90vh] bg-surface-canvas text-on-surface border border-hairline-border rounded-md p-0 shadow-2xl overflow-hidden"
      >
        {activeItem && (
          <div className="flex flex-col max-h-[90vh]">
            {/* Lightbox Header */}
            <div className="flex items-center justify-between gap-4 px-4 sm:px-5 py-3 border-b border-hairline-border bg-surface-container-low">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-sm bg-surface-container border border-primary/25 font-mono text-[11px] font-semibold tracking-wider text-primary uppercase shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-terminal-success" />
                  {activeItem.badge}
                </span>
                <h2
                  id={headingId}
                  className="font-sans text-[15px] sm:text-[16px] font-medium text-primary truncate"
                >
                  {activeItem.event} — {activeItem.evidenceLabel}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                autoFocus
                aria-label="Close full-resolution preview"
                className="px-2.5 py-1 rounded-sm border border-hairline-border bg-surface-canvas hover:bg-surface-container text-primary font-mono text-[11px] font-medium transition-colors cursor-pointer shrink-0"
              >
                ESC / Close ✕
              </button>
            </div>

            {/* Full-Resolution Image Area */}
            <div
              className={`flex items-center justify-center p-3 sm:p-5 overflow-auto ${
                activeItem.kind === "certificate"
                  ? "bg-white"
                  : "bg-surface-container"
              }`}
            >
              <Image
                src={activeItem.image}
                alt={activeItem.imageAlt}
                width={activeItem.imageWidth}
                height={activeItem.imageHeight}
                unoptimized
                className="max-h-[68vh] w-auto max-w-full object-contain rounded-sm"
              />
            </div>

            {/* Lightbox Caption Metadata */}
            <div className="px-4 sm:px-5 py-3 border-t border-hairline-border bg-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px]">
              <div className="flex flex-col gap-0.5">
                <span className="font-sans font-medium text-primary">
                  {activeItem.award}
                </span>
                <span className="font-mono text-[11px] text-secondary">
                  {activeItem.organizer}
                  {activeItem.date ? ` • ${activeItem.date}` : ""}
                  {activeItem.location ? ` • ${activeItem.location}` : ""}
                </span>
              </div>
              <span className="font-mono text-[11px] text-text-muted">
                Partners: {activeItem.partners.join(", ")}
              </span>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
