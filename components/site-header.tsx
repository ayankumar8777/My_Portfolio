import { ActiveNav } from "@/components/active-nav";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.04] bg-[#09090b]/80 shadow-[0_1px_3px_rgba(0,0,0,0.4)] backdrop-blur-xl">
      <Container className="section-padding py-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center justify-between gap-6">
            <a href="#top" className="font-display text-sm font-bold uppercase tracking-[0.28em] text-text">
              Ayan Kumar Jana
            </a>
            <Button href="#contact" variant="primary" className="px-4 py-2 md:hidden">
              Let&apos;s build
            </Button>
          </div>
          <ActiveNav />
          <Button href="#contact" variant="primary" className="hidden px-4 py-2 md:inline-flex">
            Let&apos;s build
          </Button>
        </div>
      </Container>
    </header>
  );
}
