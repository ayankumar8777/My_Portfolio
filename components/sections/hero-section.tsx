import { SectionShell } from "@/components/layout/section-shell";
import { Button } from "@/components/ui/button";
import { Pill } from "@/components/ui/pill";
import { SurfaceCard } from "@/components/ui/surface-card";
import { AnimateIn, StaggerContainer, StaggerItem } from "@/components/ui/animate-in";
import { AnimatedGradientOrb } from "@/components/ui/animated-gradient-orb";
import { heroActions, heroFocusAreas, metrics } from "@/content/portfolio";

export function HeroSection() {
  return (
    <SectionShell id="top" className="relative pt-16 sm:pt-24">
      <AnimatedGradientOrb className="-left-40 -top-20" size={500} color="rgba(22, 163, 74, 0.05)" duration={10} />
      <AnimatedGradientOrb className="-right-32 top-40" size={350} color="rgba(34, 197, 94, 0.04)" duration={12} delay={2} />
      <div className="relative grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <AnimateIn delay={0.1}><Pill>Android Banking Portfolio</Pill></AnimateIn>
          <AnimateIn delay={0.2}>
            <h1 className="font-hero hero-title mt-6 max-w-5xl text-balance text-[2.8rem] font-extrabold leading-[0.92] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
              Android engineer building reliable banking and insurance app experiences.
            </h1>
          </AnimateIn>
          <AnimateIn delay={0.35}>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
              I am currently working at Standard Chartered in Bengaluru. Before that, I worked at Commonwealth
              Bank and Mantra Labs, delivering Android features across identity verification, credit card journeys,
              insurance modules, payments, service reporting, and customer-facing mobile experiences.
            </p>
          </AnimateIn>
          <AnimateIn delay={0.45}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button href={heroActions[0].href}>{heroActions[0].label}</Button>
              <Button href={heroActions[1].href} variant="secondary">{heroActions[1].label}</Button>
            </div>
          </AnimateIn>
          <StaggerContainer className="mt-10 flex flex-col sm:flex-row sm:flex-wrap gap-4" staggerDelay={0.12}>
            {[
              { label: "Current Company", value: "Standard Chartered" },
              { label: "Code Review Role", value: "Top contributor" },
              { label: "Certification", value: "AWS Developer Associate" }
            ].map((item) => (
              <StaggerItem key={item.label} className="flex-1 min-w-[240px]">
                <div className="h-full rounded-2xl border border-white/[0.04] bg-surface p-4 shadow-card">
                  <p className="text-xs uppercase tracking-[0.24em] text-muted">{item.label}</p>
                  <p className="mt-2 text-lg font-semibold whitespace-nowrap text-text">{item.value}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
        <AnimateIn delay={0.3} direction="left" distance={60}>
          <div className="relative">
            <SurfaceCard className="relative overflow-hidden border border-white/[0.04] p-6 shadow-card sm:p-8">
              <div className="absolute left-10 top-10 h-24 w-24 rounded-full bg-accent/5 blur-2xl" />
              <div className="absolute bottom-12 right-10 h-20 w-20 rounded-full bg-highlight/5 blur-2xl" />
              <div className="relative">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-muted">Career Snapshot</p>
                    <h2 className="font-display mt-3 text-2xl font-semibold text-text">Core Engineering Profile</h2>
                  </div>
                  <span className="h-3 w-3 animate-glowShift rounded-full bg-accent shadow-[0_0_12px_rgba(22,163,74,0.3)]" />
                </div>
                <div className="mt-8 space-y-4">
                  <div className="rounded-2xl border border-accent/15 bg-accent/[0.03] p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs uppercase tracking-[0.24em] text-muted">Current Role</p>
                        <p className="mt-2 text-xl font-semibold text-text">Associate Engineer WRB Tech</p>
                      </div>
                      <span className="rounded-full bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-black">Live</span>
                    </div>
                    <div className="mt-5 grid grid-cols-2 gap-3">
                      <div className="rounded-xl border border-white/[0.04] bg-surfaceAlt p-4">
                        <p className="text-[11px] uppercase tracking-[0.2em] text-muted">Domain</p>
                        <p className="mt-2 text-sm font-semibold text-text">Multi-country Banking</p>
                      </div>
                      <div className="rounded-xl border border-white/[0.04] bg-surfaceAlt p-4">
                        <p className="text-[11px] uppercase tracking-[0.2em] text-muted">Platform</p>
                        <p className="mt-2 text-sm font-semibold text-text">Android Apps</p>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/[0.04] bg-surface p-5">
                    <div className="flex items-center justify-between">
                      <p className="text-xs uppercase tracking-[0.24em] text-muted">Focus Areas</p>
                      <span className="text-xs font-semibold text-accent">Premium delivery</span>
                    </div>
                    <div className="mt-4 space-y-4">
                      {heroFocusAreas.map((item, index) => (
                        <div key={item}>
                          <div className="mb-2 flex items-center justify-between text-sm text-text/70">
                            <span>{item}</span><span>{88 - index * 8}%</span>
                          </div>
                          <div className="h-2 rounded-full bg-white/[0.04]">
                            <div className="h-2 rounded-full bg-[linear-gradient(90deg,#86efac,#22c55e,#16a34a)] animate-pulseLine" style={{ width: `${88 - index * 8}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/[0.04] bg-surface p-5">
                      <p className="text-xs uppercase tracking-[0.24em] text-muted">Worked With</p>
                      <ul className="mt-4 space-y-3 text-sm text-text">
                        <li className="flex items-center justify-between rounded-xl bg-surfaceAlt px-4 py-3"><span>Standard Chartered</span><span className="font-semibold text-accent">Now</span></li>
                        <li className="flex items-center justify-between rounded-xl bg-surfaceAlt px-4 py-3"><span>Commonwealth Bank</span><span className="text-highlight">Before</span></li>
                        <li className="flex items-center justify-between rounded-xl bg-surfaceAlt px-4 py-3"><span>Mantra Labs</span><span className="text-muted">Earlier</span></li>
                      </ul>
                    </div>
                    <div className="rounded-2xl border border-accent/15 bg-accent/[0.03] p-5">
                      <p className="text-xs uppercase tracking-[0.24em] text-muted">Delivery Style</p>
                      <p className="mt-3 text-base leading-7 text-text/80">
                        Android delivery focused on identity verification, banking architecture, code review quality, and dependable customer-facing journeys.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </SurfaceCard>
            <div className="pointer-events-none absolute -right-3 top-10 hidden h-24 w-24 rounded-[2rem] border border-accent/15 bg-accent/5 md:block md:animate-drift" />
            <div className="pointer-events-none absolute -bottom-4 left-6 hidden h-16 w-16 rounded-full border border-highlight/20 bg-highlight/5 md:block md:animate-float" />
          </div>
        </AnimateIn>
      </div>
      <StaggerContainer className="mt-12 grid gap-4 md:grid-cols-3" staggerDelay={0.15}>
        {metrics.map((metric) => (
          <StaggerItem key={metric.label}>
            <li className="list-none">
              <SurfaceCard className="card-hover-glow h-full border border-white/[0.04] p-6">
                <p className="font-display text-3xl font-semibold text-text">{metric.value}</p>
                <p className="mt-2 text-sm text-muted">{metric.label}</p>
              </SurfaceCard>
            </li>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionShell>
  );
}
