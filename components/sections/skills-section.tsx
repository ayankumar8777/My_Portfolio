import Image from "next/image";
import { SectionShell } from "@/components/layout/section-shell";
import { siteConfig } from "@/config/site";
import { skillGroups } from "@/content/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";
import { SurfaceCard } from "@/components/ui/surface-card";
import { AnimateIn, StaggerContainer, StaggerItem } from "@/components/ui/animate-in";

const assetPath = (path: string) => `${siteConfig.basePath}${path}`;

const platformLogos = [
  { label: "Android", src: assetPath("/logos/android.svg") },
  { label: "Kotlin", src: assetPath("/logos/kotlin.svg") },
  { label: "AWS", src: assetPath("/logos/aws.svg"), imageClassName: "scale-[1.15]" },
  { label: "GitHub", src: assetPath("/logos/github.svg") },
  { label: "Jira", src: assetPath("/logos/jira.svg") },
  { label: "Azure DevOps", src: assetPath("/logos/azure-devops.svg") }
];

export function SkillsSection() {
  return (
    <SectionShell id="skills">
      <AnimateIn>
        <SectionHeading eyebrow="Skills" title="Core Android skills, testing practice, and domain experience" description="Aligned with Android development strengths, testing, and banking delivery." />
      </AnimateIn>
      <StaggerContainer className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-6" staggerDelay={0.08}>
        {platformLogos.map((item) => (
          <StaggerItem key={item.label}>
            <SurfaceCard className="card-hover-glow border border-white/[0.04] px-4 py-5 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/[0.04] bg-surfaceAlt p-3">
                <Image src={item.src} alt={`${item.label} logo`} width={40} height={40} className={`h-full w-full object-contain ${item.imageClassName ?? ""}`} unoptimized />
              </div>
              <p className="mt-3 text-sm font-medium text-text">{item.label}</p>
            </SurfaceCard>
          </StaggerItem>
        ))}
      </StaggerContainer>
      <StaggerContainer className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4" staggerDelay={0.1}>
        {skillGroups.map((group) => (
          <StaggerItem key={group.title}>
            <SurfaceCard className="card-hover-glow border border-white/[0.04] p-6">
              <h3 className="font-display text-xl font-semibold text-text">{group.title}</h3>
              <ul className="mt-5 space-y-3 text-sm text-text/70">
                {group.items.map((item) => (
                  <li key={item} className="rounded-xl border border-white/[0.04] bg-surfaceAlt px-4 py-3 transition-colors duration-700 ease-in-out hover:border-accent/15 hover:bg-accent/[0.03]">{item}</li>
                ))}
              </ul>
            </SurfaceCard>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionShell>
  );
}
