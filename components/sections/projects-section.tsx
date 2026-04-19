import { SectionShell } from "@/components/layout/section-shell";
import { projects } from "@/content/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";
import { SurfaceCard } from "@/components/ui/surface-card";
import { AnimateIn, StaggerContainer, StaggerItem } from "@/components/ui/animate-in";

export function ProjectsSection() {
  return (
    <SectionShell id="projects">
      <AnimateIn>
        <SectionHeading eyebrow="Projects" title="Selected non-confidential work themes" description="High-level summaries of Android delivery areas without employer-specific implementation or client-sensitive details." />
      </AnimateIn>
      <StaggerContainer className="mt-12 grid gap-6 xl:grid-cols-3" staggerDelay={0.15}>
        {projects.map((project, index) => (
          <StaggerItem key={project.title}>
            <SurfaceCard className="card-hover-glow flex h-full flex-col border border-white/[0.04] p-6">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">{project.category}</p>
                <span className="font-display text-4xl text-white/[0.05]">0{index + 1}</span>
              </div>
              <h3 className="font-display mt-4 text-2xl font-semibold text-text">{project.title}</h3>
              <p className="mt-4 text-sm leading-7 text-text/70">{project.description}</p>
              <p className="mt-5 rounded-xl border border-accent/15 bg-accent/[0.04] p-4 text-sm leading-6 text-text/80">{project.impact}</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${project.title} technology stack`}>
                {project.stack.map((item) => (
                  <li key={item} className="rounded-full border border-white/[0.04] bg-surfaceAlt px-3 py-1 text-xs font-medium text-muted transition-colors duration-700 ease-in-out hover:border-accent/40 hover:bg-accent/[0.03] hover:text-accent">{item}</li>
                ))}
              </ul>
            </SurfaceCard>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionShell>
  );
}
