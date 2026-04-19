import { SectionShell } from "@/components/layout/section-shell";
import { siteConfig } from "@/config/site";
import { socialLinks } from "@/content/portfolio";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { SurfaceCard } from "@/components/ui/surface-card";
import { AnimateIn } from "@/components/ui/animate-in";

export function ContactSection() {
  return (
    <SectionShell id="contact" className="pb-24">
      <AnimateIn scale>
        <SurfaceCard className="card-hover-glow border border-white/[0.04] p-6 sm:p-8 lg:p-10">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <SectionHeading eyebrow="Contact" title="Connect with me for Android engineering roles" description="Based in Bengaluru, open to Android engineering, banking product conversations, and freelancing." />
            </div>
            <div className="flex flex-col gap-4 text-sm sm:items-start lg:items-end">
              <Button href={`mailto:${siteConfig.email}`}>{siteConfig.email}</Button>
              {socialLinks.map((link) => (
                <Button key={link.label} href={link.href} variant="secondary" target="_blank" rel="noreferrer" aria-label={`${link.label} profile`}>{link.label} profile</Button>
              ))}
            </div>
          </div>
        </SurfaceCard>
      </AnimateIn>
    </SectionShell>
  );
}
