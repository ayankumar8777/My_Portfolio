import { Container } from "@/components/layout/container";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="section-padding pt-10">
      <Container className="flex flex-col items-center justify-center gap-3 border-t border-white/[0.04] pt-8 text-center text-sm text-muted">
        <p>{new Date().getFullYear()} {siteConfig.shortName}. Built with Next.js.</p>
        <p className="rounded-full border border-white/[0.08] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Release {siteConfig.release.versionName}
        </p>
        <p className="flex flex-wrap items-center justify-center gap-2">
          <span>Built with love from INDIA</span>
          <span className="indian-flag" role="img" aria-label="Indian flag">
            <span className="indian-flag__stripe indian-flag__stripe--saffron" />
            <span className="indian-flag__stripe indian-flag__stripe--white">
              <span className="indian-flag__chakra" />
            </span>
            <span className="indian-flag__stripe indian-flag__stripe--green" />
          </span>
        </p>
        <p className="max-w-3xl text-xs leading-6 text-muted/80">
          Personal portfolio with high-level, non-confidential summaries. Views and content are my own and do not represent any current or former employer, client, or partner.
        </p>
      </Container>
    </footer>
  );
}
