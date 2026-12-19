import React from "react";
import { cn } from "@/lib/utils";

/** A clearly marked gap for a detail that hasn't been filled in yet. */
export const Placeholder = ({ label, className }: { label: string; className?: string }) => (
  <span
    className={cn(
      "inline-flex items-center gap-2 rounded-md border border-dashed border-brand/50 bg-brand-soft px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-brand",
      className,
    )}
    title="Placeholder: add this detail in src/content.ts"
  >
    <span aria-hidden className="h-1 w-1 rounded-full bg-brand" />
    Add {label}
  </span>
);
