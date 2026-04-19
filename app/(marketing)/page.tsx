import { JsonLd } from "@/components/seo/json-ld";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { siteConfig } from "@/config/site";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function HomePage() {
  const sameAs = [siteConfig.social.linkedin].filter(Boolean);
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Ayan Kumar Jana",
    jobTitle: "Android Engineer",
    url: siteConfig.url,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.location
    },
    sameAs,
    knowsAbout: siteConfig.keywords
  };

  return (
    <>
      <JsonLd data={personSchema} />
      <SiteHeader />
      <main id="main-content" className="relative overflow-hidden">
        <div className="absolute left-1/2 top-[-18rem] -z-10 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full border border-white/[0.05] bg-[radial-gradient(circle,rgba(214,194,154,0.12),transparent_60%)] opacity-70" />
        <div className="absolute left-[-10rem] top-36 -z-10 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(246,239,226,0.08),transparent_66%)] blur-3xl" />
        <div className="absolute right-[-12rem] top-72 -z-10 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(143,118,80,0.13),transparent_62%)] blur-3xl" />
        <div className="absolute inset-x-0 top-[30rem] -z-10 h-px bg-[linear-gradient(90deg,transparent,rgba(214,194,154,0.28),transparent)]" />
        <div className="absolute inset-x-0 bottom-20 -z-10 h-[22rem] bg-[radial-gradient(circle_at_bottom,rgba(143,118,80,0.08),transparent_58%)]" />
        <HeroSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
