import React from "react";
import { toolkit } from "@/content";
import { Reveal } from "./Reveal";

export const Toolkit = () => (
  <section aria-labelledby="toolkit-title" className="mx-auto max-w-6xl px-6 pb-8">
    <Reveal>
      <div className="grid gap-px overflow-hidden rounded-[1.75rem] border border-border/70 bg-border/70 md:grid-cols-2">
        <div className="bg-background p-8 sm:p-10">
          <p id="toolkit-title" className="eyebrow">Works with</p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            {toolkit.works.map((t) => (
              <li key={t} className="font-serif text-2xl tracking-tight sm:text-3xl">
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-background p-8 sm:p-10">
          <p className="eyebrow">Currently learning</p>
          <ul className="mt-6 space-y-3">
            {toolkit.learning.map((t) => (
              <li key={t} className="flex items-center gap-3 text-lg">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  </section>
);
