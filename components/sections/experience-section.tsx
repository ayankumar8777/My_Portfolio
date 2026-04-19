import Image from "next/image";
import { SectionShell } from "@/components/layout/section-shell";
import { experiences } from "@/content/portfolio";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { SurfaceCard } from "@/components/ui/surface-card";
import { AnimateIn } from "@/components/ui/animate-in";

const assetPath = (path: string) => `${siteConfig.basePath}${path}`;

const companyLogoMap: Record<string, { src: string; alt: string; objectClassName?: string }> = {
  "Standard Chartered": { src: assetPath("/logos/standard-chartered-icon.svg"), alt: "Standard Chartered logo", objectClassName: "object-contain p-2.5" },
  "Commonwealth Bank": { src: assetPath("/logos/commbank-diamond.gif"), alt: "Commonwealth Bank logo", objectClassName: "object-contain p-2.5" },
  "Mantra Labs": { src: assetPath("/logos/mantra-labs-icon.png"), alt: "Mantra Labs logo", objectClassName: "object-contain p-2.5" }
};

function getRoleTag(index: number) {
  if (index === 0) return "Currently working";
  if (index === 1) return "Previous banking role";
  return "Earlier experience";
}

export function ExperienceSection() {
  return (
    <SectionShell id="experience">
      <AnimateIn>
        <SectionHeading eyebrow="Experience" title="Where I worked and what I delivered year by year" description="Real companies, roles, dates, and contributions from the profile." />
      </AnimateIn>
      <div className="mt-12 space-y-6">
        {experiences.map((item, index) => {
          const logo = companyLogoMap[item.company];
          return (
            <AnimateIn key={`${item.company}-${item.period}-${item.title}`} delay={index * 0.1}>
              <SurfaceCard className="card-hover-glow border border-white/[0.04] p-6 lg:p-8">
                <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
                  <div>
                    {logo ? (
                      <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-white/[0.04] bg-surfaceAlt shadow-sm">
                        <Image src={logo.src} alt={logo.alt} width={64} height={64} className={`h-full w-full ${logo.objectClassName ?? "object-contain"}`} unoptimized={logo.src.endsWith(".svg")} />
                      </div>
                    ) : (
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/[0.04] bg-surfaceAlt text-sm font-semibold uppercase tracking-[0.24em] text-muted">FR</div>
                    )}
                    <div className="mt-4 inline-flex rounded-full border border-white/[0.04] bg-surfaceAlt px-3 py-1 text-xs uppercase tracking-[0.2em] text-muted">{getRoleTag(index)}</div>
                    <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">{item.period}</p>
                    <p className="mt-3 text-lg font-semibold text-text">{item.title}</p>
                    <p className="mt-2 text-sm leading-6 text-muted">{item.company}</p>
                  </div>
                  <div>
                    <p className="text-base leading-7 text-text/75">{item.summary}</p>
                    <ul className="mt-5 grid gap-3 md:grid-cols-2">
                      {item.outcomes.map((outcome) => (
                        <li key={outcome} className="rounded-xl border border-white/[0.04] bg-surfaceAlt p-4 text-sm leading-6 text-text/70 transition-all duration-700 ease-in-out hover:border-accent/40 hover:bg-accent/[0.03] hover:shadow-[0_4px_16px_rgba(168,255,0,0.15)]">{outcome}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </SurfaceCard>
            </AnimateIn>
          );
        })}
      </div>
    </SectionShell>
  );
}
