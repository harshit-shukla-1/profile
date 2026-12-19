import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, FileText, Github, Linkedin, PenLine } from "lucide-react";
import { contact } from "@/content";
import { Placeholder } from "./Placeholder";
import { Reveal } from "./Reveal";

export const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    if (!contact.email) return;
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  return (
    <section id="contact" className="relative isolate overflow-hidden">
      <div
        className="absolute bottom-[-20rem] left-1/2 -z-10 h-[34rem] w-[60rem] -translate-x-1/2 rounded-full bg-brand/15 blur-[150px] dark:bg-brand/10"
        aria-hidden
      />
      <div className="mx-auto max-w-6xl px-6 py-28 md:py-40">
        <Reveal>
          <p className="eyebrow flex items-center gap-3">
            <span className="text-brand">05</span>
            <span className="h-px w-8 bg-border" aria-hidden />
            Contact
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-8 text-balance font-serif text-[clamp(3rem,9vw,7.5rem)] leading-[0.95] tracking-[-0.02em]">
            Let's build something <span className="italic text-muted-foreground">that lasts.</span>
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Whether it's data infrastructure, defense technology or a good history book, I'd love to hear from you.
          </p>
        </Reveal>

        <Reveal delay={240} className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
          {contact.email ? (
            <div className="flex items-center gap-2">
              <a
                href={`mailto:${contact.email}`}
                className="group inline-flex items-center gap-3 rounded-full bg-foreground px-6 py-4 text-base font-medium text-background transition-transform duration-300 hover:scale-[1.02]"
              >
                <span className="break-all">{contact.email}</span>
                <ArrowUpRight size={18} className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-border transition-colors hover:border-foreground/40"
                aria-label={copied ? "Email copied" : "Copy email address"}
              >
                {copied ? <Check size={18} className="text-brand" /> : <Copy size={18} strokeWidth={1.6} />}
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? "Email address copied" : ""}
              </span>
            </div>
          ) : (
            <Placeholder label="your email" />
          )}
        </Reveal>

        <Reveal delay={320} className="mt-16 grid gap-px overflow-hidden rounded-[1.5rem] border border-border/70 bg-border/70 sm:grid-cols-2">
          <SocialRow href={contact.linkedin} label="LinkedIn" handle="harshitshukla6174" icon={<Linkedin size={18} strokeWidth={1.6} />} />
          <SocialRow href={contact.github} label="GitHub" handle="harshit-shukla-1" icon={<Github size={18} strokeWidth={1.6} />} />
          <SocialRow href={contact.blog} label="Blog" handle="myblogs.co/u/stark" icon={<PenLine size={18} strokeWidth={1.6} />} />
          <SocialRow href={contact.resume} label="Résumé" handle="PDF, one page" icon={<FileText size={18} strokeWidth={1.6} />} />
        </Reveal>
      </div>
    </section>
  );
};

const SocialRow = ({
  href,
  label,
  handle,
  icon,
}: {
  href: string;
  label: string;
  handle: string;
  icon: React.ReactNode;
}) =>
  href ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center justify-between bg-background p-6 transition-colors hover:bg-card sm:p-8"
    >
      <span className="flex items-center gap-4">
        <span className="text-muted-foreground">{icon}</span>
        <span>
          <span className="block font-serif text-2xl">{label}</span>
          <span className="font-mono text-xs text-muted-foreground">{handle}</span>
        </span>
      </span>
      <ArrowUpRight size={20} strokeWidth={1.5} className="text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
    </a>
  ) : (
    <div className="flex items-center gap-4 bg-background p-6 sm:p-8">
      <span className="text-muted-foreground">{icon}</span>
      <Placeholder label={label} />
    </div>
  );
