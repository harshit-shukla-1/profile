import React from "react";
import { Reveal } from "./Reveal";

export const SectionHeading = ({
  index,
  label,
  title,
  children,
}: {
  index: string;
  label: string;
  title: React.ReactNode;
  children?: React.ReactNode;
}) => (
  <div className="mb-14 grid gap-6 md:mb-20 md:grid-cols-12 md:gap-8">
    <Reveal className="md:col-span-4">
      <p className="eyebrow flex items-center gap-3">
        <span className="text-brand">{index}</span>
        <span className="h-px w-8 bg-border" aria-hidden />
        {label}
      </p>
    </Reveal>
    <Reveal className="md:col-span-8" delay={80}>
      <h2 className="text-balance font-serif text-4xl leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {children && (
        <div className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          {children}
        </div>
      )}
    </Reveal>
  </div>
);
