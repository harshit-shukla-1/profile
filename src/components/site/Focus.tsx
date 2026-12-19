import React from "react";
import { Database, Landmark, Shield } from "lucide-react";
import { focus } from "@/content";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const icons = [Database, Shield, Landmark];

export const Focus = () => (
  <section id="focus" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
    <SectionHeading index="02" label="Focus" title={<>Three threads, <span className="italic text-muted-foreground">one way of thinking.</span></>} />

    <div className="grid gap-4 md:grid-cols-3">
      {focus.map((item, i) => {
        const Icon = icons[i % icons.length];
        return (
          <Reveal key={item.title} delay={i * 100} as="article">
            <SpotlightCard>
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-full border border-border/80 text-brand">
                  <Icon size={18} strokeWidth={1.6} />
                </span>
                <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
              </div>
              <h3 className="mt-10 font-serif text-3xl tracking-tight">{item.title}</h3>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">{item.body}</p>
              <ul className="mt-8 flex flex-wrap gap-2" aria-label={`${item.title} keywords`}>
                {item.tags.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-border/80 px-3 py-1 font-mono text-[11px] tracking-wide text-muted-foreground"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>
        );
      })}
    </div>
  </section>
);

export const SpotlightCard = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <div
      onMouseMove={onMove}
      className={`spotlight flex h-full flex-col rounded-[1.75rem] border border-border/70 bg-card/60 p-7 transition-colors duration-500 hover:border-foreground/20 sm:p-8 ${className}`}
    >
      {children}
    </div>
  );
};
