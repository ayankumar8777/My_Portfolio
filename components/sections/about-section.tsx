import { SectionShell } from "@/components/layout/section-shell";
import { aboutParagraphs } from "@/content/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";
import { SurfaceCard } from "@/components/ui/surface-card";
import { AnimateIn } from "@/components/ui/animate-in";

export function AboutSection() {
  return (
    <SectionShell id="about">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <AnimateIn direction="right" distance={50}>
          <SectionHeading eyebrow="About" title="Android engineer profile aligned with the actual resume details" description="This section reflects your real profile, including your current banking role, previous experience, and the kind of Android delivery you have handled." />
        </AnimateIn>
        <AnimateIn delay={0.15} direction="left" distance={50}>
          <SurfaceCard className="card-hover-glow border border-white/[0.04] p-6 sm:p-8">
            <div className="grid gap-6 text-sm leading-7 text-text/75">
              {aboutParagraphs.map((paragraph) => (<p key={paragraph}>{paragraph}</p>))}
            </div>
          </SurfaceCard>
        </AnimateIn>
      </div>
    </SectionShell>
  );
}
