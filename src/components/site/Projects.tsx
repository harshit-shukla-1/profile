import React from "react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SpotlightCard } from "./Focus";

export const Projects = () => (
  <section id="work" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
    <SectionHeading
      index="04"
      label="Work"
      title={<>Things I've made <span className="italic text-muted-foreground">on the side.</span></>}
    />

    <div className="grid gap-4 md:grid-cols-3">
      {projects.map((p, i) => {
        const inner = (
          <SpotlightCard className="group">
            <div className="flex items-start justify-between gap-4">
              <p className="eyebrow">{p.kind}</p>
              {p.href && (
                <ArrowUpRight
                  size={20}
                  strokeWidth={1.5}
                  className="shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                />
              )}
            </div>
            <h3 className="mt-12 font-serif text-3xl tracking-tight">{p.name}</h3>
            <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">{p.description}</p>
            {p.linkLabel && (
              <p className="mt-auto pt-8 font-mono text-xs text-muted-foreground">{p.linkLabel}</p>
            )}
          </SpotlightCard>
        );
        return (
          <Reveal key={p.name} delay={i * 100} as="article">
            {p.href ? (
              <a href={p.href} target="_blank" rel="noopener noreferrer" className="block h-full rounded-[1.75rem]">
                {inner}
              </a>
            ) : (
              inner
            )}
          </Reveal>
        );
      })}
    </div>
  </section>
);
