import { projects } from "@/lib/data";
import type { Project } from "@/lib/data";

export default function ProjectList() {
  return (
    <section className="flex flex-col gap-space-xl" id="work">
      {/* Section Header */}
      <div className="flex items-baseline justify-between border-b border-hairline-border pb-space-xs">
        <div className="flex items-center gap-space-xs whitespace-nowrap">
          <span className="font-mono text-[13px] font-semibold tracking-wider text-primary">
            01 //
          </span>
          <h2 className="font-mono text-[13px] uppercase tracking-wider text-primary font-medium">
            Selected Work
          </h2>
        </div>
        <span className="font-mono text-[11px] font-medium text-text-muted hidden sm:inline">
          [ 05 SYSTEMS DEPLOYED ]
        </span>
        <span className="font-mono text-[11px] font-medium text-text-muted sm:hidden">
          5 projects
        </span>
      </div>

      {/* Project Items */}
      <div className="flex flex-col">
        {projects.map((project) => (
          <ProjectItem key={project.number} project={project} />
        ))}
      </div>
    </section>
  );
}

function ProjectItem({ project }: { project: Project }) {
  return (
    <article className="group py-space-lg border-b border-hairline-border flex flex-col gap-space-md hover:bg-surface-container-low/40 px-space-xs transition-colors">
      {/* Title Row */}
      <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-space-xs">
        <div className="flex items-baseline gap-space-md flex-wrap">
          <span className="font-mono text-[11px] font-medium text-text-muted">
            {project.number}
          </span>
          <h3 className="font-sans text-[20px] md:text-[22px] font-medium text-primary tracking-tight leading-[28px] md:leading-[30px]">
            {project.title}
          </h3>
          <span className="px-space-xs py-0.5 rounded-sm bg-surface-container font-mono text-[11px] font-medium text-on-surface-variant uppercase tracking-wider">
            {project.category}
          </span>
        </div>
        <div className="flex items-center gap-space-md pt-space-xs md:pt-0">
          <a
            className="font-mono text-[11px] font-medium text-primary hover:text-secondary flex items-center gap-0.5 group/link"
            href={project.primaryLink.url}
          >
            <span>{project.primaryLink.label}</span>
            <span className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform">
              ↗
            </span>
          </a>
          <span className="text-text-muted/40 font-mono text-xs">/</span>
          <a
            className="font-mono text-[11px] font-medium text-text-muted hover:text-primary flex items-center gap-0.5 group/link"
            href={project.githubLink.url}
          >
            <span>{project.githubLink.label}</span>
            <span className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform">
              ↗
            </span>
          </a>
        </div>
      </div>

      {/* Description */}
      <p className="font-sans text-[15px] text-on-surface-variant leading-relaxed max-w-3xl">
        {project.description}
      </p>

      {/* Technology Tags */}
      <div className="flex flex-wrap items-center gap-1.5">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="px-2 py-0.5 rounded-sm bg-surface-container text-secondary font-mono text-[11px] font-medium"
          >
            {tech}
          </span>
        ))}
      </div>
    </article>
  );
}
