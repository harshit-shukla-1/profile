import React from "react";
import { about } from "@/content";
import { Reveal } from "./Reveal";

export const About = () => (
  <section id="about" className="mx-auto max-w-6xl px-6 py-24 md:py-36">
    <div className="grid gap-10 md:grid-cols-12 md:gap-8">
      <Reveal className="md:col-span-4">
        <p className="eyebrow flex items-center gap-3">
          <span className="text-brand">01</span>
          <span className="h-px w-8 bg-border" aria-hidden />
          About
        </p>
      </Reveal>
      <div className="md:col-span-8">
        <Reveal>
          <h2 className="text-balance font-serif text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
            {about.statement.split(",")[0]},
            <span className="italic text-muted-foreground">{about.statement.split(",").slice(1).join(",")}</span>
          </h2>
        </Reveal>
        <div className="mt-10 space-y-6">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={80 * (i + 1)}>
              <p className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground first:text-foreground">
                {p}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);
