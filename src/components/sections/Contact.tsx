"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { site } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";

const links = [
  { label: "Email", value: site.email, href: site.email ? `mailto:${site.email}` : null, icon: <Mail aria-hidden className="size-5" /> },
  { label: "GitHub", value: site.github?.replace(/^https?:\/\/(www\.)?/, ""), href: site.github, icon: <GithubIcon className="size-5" /> },
  { label: "LinkedIn", value: site.linkedin?.replace(/^https?:\/\/(www\.)?/, ""), href: site.linkedin, icon: <LinkedinIcon className="size-5" /> },
];

function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3 text-sm transition-colors hover:border-amber hover:text-amber"
    >
      {copied ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}
      <span aria-live="polite">{copied ? "Copied!" : "Copy email"}</span>
    </button>
  );
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden py-28 md:py-40">
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/2 h-[30rem] w-[70rem] -translate-x-1/2 translate-y-1/2 rounded-full bg-amber/15 blur-[140px]"
      />
      <Container className="relative">
        <Reveal>
          <p className="mb-10 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-muted">
            <span className="text-amber">05</span>
            <span className="h-px w-10 bg-line-strong" aria-hidden />
            Contact
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <h2
            id="contact-title"
            className="text-[clamp(2.75rem,8vw,7.5rem)] font-semibold leading-[0.95] tracking-[-0.04em]"
          >
            Let&apos;s build something
            <br />
            <span className="font-serif font-normal italic text-amber-soft">that matters.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
            {site.lookingFor}
          </p>
        </Reveal>

        {site.email && (
          <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-3">
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex items-center gap-2 rounded-full bg-amber px-6 py-3 text-sm font-medium text-ink transition-all hover:bg-amber-soft hover:shadow-[0_0_40px_-8px_var(--amber)]"
            >
              Send me an email
              <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <CopyEmail email={site.email} />
          </Reveal>
        )}

        <ul className="mt-16 divide-y divide-line border-y border-line">
          {links.map((link, i) => (
            <li key={link.label}>
              <Reveal delay={i * 0.05}>
                {link.href ? (
                  <a
                    href={link.href}
                    {...(link.label === "Email" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                    className="group flex items-center justify-between gap-6 py-6 transition-colors hover:text-amber"
                  >
                    <span className="flex items-center gap-4">
                      {link.icon}
                      <span className="text-2xl font-medium tracking-tight sm:text-3xl">{link.label}</span>
                    </span>
                    <span className="flex items-center gap-3 text-sm text-muted group-hover:text-amber">
                      <span className="hidden sm:inline">{link.value}</span>
                      <ArrowUpRight aria-hidden className="size-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </span>
                  </a>
                ) : (
                  <div className="flex items-center justify-between gap-6 py-6 text-muted">
                    <span className="flex items-center gap-4">
                      {link.icon}
                      <span className="text-2xl font-medium tracking-tight sm:text-3xl">{link.label}</span>
                    </span>
                    <span className="font-mono text-xs uppercase tracking-widest">Coming soon</span>
                  </div>
                )}
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
