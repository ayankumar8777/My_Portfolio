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
          <SectionHeading eyebrow="About" title="Non-confidential Android engineering profile" description="This section summarizes real experience at a safe level without exposing employer, client, product, architecture, or release details." />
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
