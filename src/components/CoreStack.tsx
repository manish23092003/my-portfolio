import { coreStack } from "@/lib/data";

const stackIcons: Record<string, string> = {
  Java: "☕",
  "JavaScript (ES6+)": "{JS}",
  React: "⚛",
  "Node.js": "⬢",
  Express: "⚡",
  PostgreSQL: "🗄",
  MongoDB: "🍃",
  "Git & GitHub": "⌥",
  AWS: "☁",
};

export default function CoreStack() {
  return (
    <section className="flex flex-col gap-space-xl" id="stack">
      {/* Section Header */}
      <div className="flex items-baseline justify-between border-b border-hairline-border pb-space-xs">
        <div className="flex items-center gap-space-xs whitespace-nowrap">
          <span className="font-mono text-[13px] font-semibold tracking-wider text-primary">
            02 //
          </span>
          <h2 className="font-mono text-[13px] uppercase tracking-wider text-primary font-medium">
            Core Stack
          </h2>
        </div>
        <span className="font-mono text-[11px] font-medium text-text-muted hidden sm:inline">
          [ PRIMARY RUNTIMES &amp; INFRASTRUCTURE ]
        </span>
        <span className="font-mono text-[11px] font-medium text-text-muted sm:hidden">
          Toolkit
        </span>
      </div>

      {/* Desktop Grid Presentation (3x3 with hairlines) */}
      <div className="hidden md:grid md:grid-cols-3 gap-px bg-hairline-border">
        {coreStack.map((item) => (
          <div
            key={item.name}
            className="bg-surface-canvas p-space-md flex flex-col justify-between hover:bg-surface-container-low transition-colors min-h-[110px]"
          >
            <div className="flex items-center justify-between">
              <span className="font-sans text-[15px] text-primary font-medium">
                {item.name}
              </span>
              <span className="font-mono text-[11px] font-medium text-text-muted">
                {item.tag}
              </span>
            </div>
            <span className="font-sans text-[13px] text-on-surface-variant">
              {item.description}
            </span>
          </div>
        ))}
      </div>

      {/* Mobile Badge Presentation (3-column compact badges matching mobile reference) */}
      <div className="grid grid-cols-3 gap-2 md:hidden">
        {coreStack.map((item) => (
          <div
            key={item.name}
            className="flex items-center gap-1.5 p-2.5 rounded bg-surface-container-low hover:bg-surface-container transition-colors min-w-0"
          >
            <span className="font-mono text-xs font-semibold text-primary flex-shrink-0">
              {stackIcons[item.name] || "•"}
            </span>
            <span className="font-mono text-[11px] font-medium text-on-surface truncate">
              {item.name.replace(" (ES6+)", "").replace(" & GitHub", "")}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
