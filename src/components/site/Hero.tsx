import React from "react";
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { contact, hero, marquee, site } from "@/content";
import { Monogram } from "./Monogram";
import { Placeholder } from "./Placeholder";

export const Hero = () => {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-32 sm:pt-40">
      {/* Backdrop */}
      <div className="grid-lines absolute inset-0 -z-10" aria-hidden />
      <div
        className="absolute left-1/2 top-[-12rem] -z-10 h-[36rem] w-[56rem] -translate-x-1/2 rounded-full bg-brand/20 blur-[140px] dark:bg-brand/10"
        aria-hidden
      />

      <div className="mx-auto grid max-w-6xl gap-14 px-6 pb-20 md:grid-cols-12 md:gap-10 md:pb-28">
        <div className="md:col-span-8">
          <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-2 animate-fade-up">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
            </span>
            {hero.eyebrow.map((item, i) => (
              <React.Fragment key={item}>
                {i > 0 && <span className="text-border" aria-hidden>/</span>}
                <span>{item}</span>
              </React.Fragment>
            ))}
          </p>

          <h1
            className="mt-8 font-serif text-[clamp(3.5rem,11vw,8.5rem)] leading-[0.92] tracking-[-0.02em] animate-fade-up"
            style={{ animationDelay: "120ms" }}
          >
            Harshit
            <br />
            <span className="italic text-muted-foreground">Shukla</span>
            <span className="text-brand">.</span>
          </h1>

          <p
            className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl animate-fade-up"
            style={{ animationDelay: "240ms" }}
          >
            {hero.intro}
          </p>

          <div
            className="mt-10 flex flex-wrap items-center gap-3 animate-fade-up"
            style={{ animationDelay: "360ms" }}
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-transform duration-300 hover:scale-[1.03]"
            >
              Get in touch
              <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-foreground/40"
            >
              See my work
              <ArrowDownRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <div className="ml-1 flex items-center gap-1">
              <IconLink href={contact.github} label="GitHub">
                <Github size={18} strokeWidth={1.6} />
              </IconLink>
              {contact.linkedin && (
                <IconLink href={contact.linkedin} label="LinkedIn">
                  <Linkedin size={18} strokeWidth={1.6} />
                </IconLink>
              )}
              {contact.email && (
                <IconLink href={`mailto:${contact.email}`} label="Email">
                  <Mail size={18} strokeWidth={1.6} />
                </IconLink>
              )}
            </div>
          </div>
        </div>

        {/* Portrait */}
        <div className="md:col-span-4 md:pt-10">
          <div
            className="relative mx-auto aspect-[4/5] w-full max-w-[300px] animate-fade-up md:ml-auto"
            style={{ animationDelay: "300ms" }}
          >
            <div className="absolute -inset-px rounded-[2rem] bg-gradient-to-b from-foreground/15 to-transparent" aria-hidden />
            <div className="relative h-full overflow-hidden rounded-[2rem] border border-border/60 bg-card">
              {site.photo ? (
                <picture>
                  <source
                    type="image/webp"
                    srcSet="/harshit-480.webp 480w, /harshit-800.webp 800w"
                    sizes="(min-width: 768px) 300px, 80vw"
                  />
                  <img
                    src={site.photo}
                    srcSet="/harshit-480.jpg 480w, /harshit-800.jpg 800w"
                    sizes="(min-width: 768px) 300px, 80vw"
                    width={800}
                    height={1000}
                    alt={`Portrait of ${site.name}`}
                    className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out hover:scale-[1.03]"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                </picture>
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-6 bg-[radial-gradient(circle_at_30%_20%,hsl(var(--brand)/0.18),transparent_60%)]">
                  <Monogram className="text-8xl" />
                  <Placeholder label="your photo" />
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-background/90 to-transparent p-5 pt-16">
                <div>
                  <p className="text-sm font-medium">{site.name}</p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                    {site.role}
                  </p>
                </div>
                <span className="font-mono text-[11px] text-muted-foreground">{site.location}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="marquee-mask relative border-y border-border/60 py-5" aria-hidden>
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {[...marquee, ...marquee].map((word, i) => (
            <span key={i} className="flex items-center gap-10 font-serif text-2xl italic text-muted-foreground/80">
              {word}
              <span className="h-1.5 w-1.5 rounded-full bg-brand/70" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

const IconLink = ({ href, label, children }: { href: string; label: string; children: React.ReactNode }) => (
  <a
    href={href}
    target={href.startsWith("http") ? "_blank" : undefined}
    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
    aria-label={label}
    className="grid h-10 w-10 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/[0.06] hover:text-foreground"
  >
    {children}
  </a>
);
