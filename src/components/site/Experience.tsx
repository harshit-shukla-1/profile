import React from "react";
import { ArrowDownToLine } from "lucide-react";
import { certifications, contact, education, experience, languages } from "@/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export const Experience = () => (
  <section id="experience" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
    <SectionHeading
      index="03"
      label="Experience"
      title={<>Where I've <span className="italic text-muted-foreground">built things.</span></>}
    />

    <ol className="border-t border-border/70">
      {experience.map((job, i) => (
        <Reveal key={job.company} as="li" delay={i * 80}>
          <div className="grid gap-6 border-b border-border/70 py-10 md:grid-cols-12 md:gap-8 md:py-14">
            <div className="md:col-span-4">
              <h3 className="font-serif text-4xl tracking-tight">{job.company}</h3>
              <p className="mt-2 font-mono text-xs text-muted-foreground">{job.period}</p>
            </div>
            <div className="md:col-span-8">
              <ol className="relative space-y-5 border-l border-border/80 pl-6">
                {job.roles.map((r, j) => (
                  <li key={r.title} className="relative">
                    <span
                      className={`absolute -left-[29px] top-2 h-2 w-2 rounded-full ring-4 ring-background ${j === 0 ? "bg-brand" : "bg-muted-foreground/40"}`}
                      aria-hidden
                    />
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                      <p className={`text-lg ${j === 0 ? "font-medium" : "text-foreground/85"}`}>{r.title}</p>
                      <p className="shrink-0 font-mono text-xs text-muted-foreground">
                        {r.period} · {r.location}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
              {job.points && (
                <ul className="mt-8 space-y-3">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-3 text-pretty leading-relaxed text-muted-foreground">
                      <span className="mt-2.5 h-1 w-3 shrink-0 rounded-full bg-brand/70" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </Reveal>
      ))}
    </ol>

    <Reveal className="mt-4">
      <div className="grid gap-px overflow-hidden rounded-[1.75rem] border border-border/70 bg-border/70 md:grid-cols-3">
        <div className="bg-background p-8">
          <p className="eyebrow">Education</p>
          <p className="mt-5 font-serif text-2xl leading-tight">{education.school}</p>
          <p className="mt-2 text-muted-foreground">{education.degree}</p>
          <p className="mt-1 font-mono text-xs text-muted-foreground">{education.period}</p>
        </div>
        <div className="bg-background p-8">
          <p className="eyebrow">Certifications</p>
          <ul className="mt-5 space-y-2.5 text-sm leading-snug">
            {certifications.map((c) => (
              <li key={c} className="flex gap-2.5">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand" aria-hidden />
                {c}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-background p-8">
          <p className="eyebrow">Languages</p>
          <ul className="mt-5 space-y-3">
            {languages.map((l) => (
              <li key={l.name} className="flex items-baseline justify-between gap-4">
                <span className="font-serif text-2xl">{l.name}</span>
                <span className="font-mono text-xs text-muted-foreground">{l.level}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>

    <Reveal className="mt-10 flex flex-wrap items-center gap-5">
      {contact.resume && (
        <a
          href={contact.resume}
          download
          className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-transform duration-300 hover:scale-[1.03]"
        >
          Download résumé
          <ArrowDownToLine size={16} className="transition-transform duration-300 group-hover:translate-y-0.5" />
        </a>
      )}
      {contact.linkedin && (
        <a
          href={contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline text-sm text-muted-foreground hover:text-foreground"
        >
          See the full profile on LinkedIn
        </a>
      )}
    </Reveal>
  </section>
);
