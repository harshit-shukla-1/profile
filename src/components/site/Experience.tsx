import React from "react";
import { contact, experience } from "@/content";
import { Placeholder } from "./Placeholder";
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
      {experience.map((item, i) => (
        <Reveal key={i} as="li" delay={i * 80}>
          <div className="group grid gap-4 border-b border-border/70 py-8 transition-colors md:grid-cols-12 md:gap-8 md:py-10">
            <div className="font-mono text-sm text-muted-foreground md:col-span-3">
              {item.period || <Placeholder label="dates" />}
            </div>
            <div className="md:col-span-9">
              <h3 className="font-serif text-2xl tracking-tight sm:text-3xl">
                {item.role || <Placeholder label="role" />}
                <span className="text-muted-foreground"> · </span>
                <span className="italic text-muted-foreground">
                  {item.company || <Placeholder label="company" />}
                </span>
              </h3>
              <p className="mt-3 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
                {item.summary || <Placeholder label="a line on what you did" />}
              </p>
            </div>
          </div>
        </Reveal>
      ))}
    </ol>

    <Reveal className="mt-10 flex flex-wrap items-center gap-4">
      {contact.resume ? (
        <a
          href={contact.resume}
          className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-foreground/40"
          download
        >
          Download résumé
        </a>
      ) : (
        <Placeholder label="résumé PDF" />
      )}
      {contact.linkedin && (
        <a
          href={contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline text-sm text-muted-foreground hover:text-foreground"
        >
          Full history on LinkedIn
        </a>
      )}
    </Reveal>
  </section>
);
