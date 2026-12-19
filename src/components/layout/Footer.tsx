import { ArrowUp } from "lucide-react";
import { site } from "@/data/site";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <Container className="flex flex-col items-start justify-between gap-6 text-sm text-muted sm:flex-row sm:items-center">
        <p>
          © {site.copyrightYear} {site.name}. {site.location}.
        </p>
        <p className="font-mono text-xs">Built with Next.js, TypeScript, Tailwind CSS &amp; Motion</p>
        <a
          href="#top"
          className="group inline-flex items-center gap-2 transition-colors hover:text-text"
        >
          Back to top
          <ArrowUp aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5" />
        </a>
      </Container>
    </footer>
  );
}
