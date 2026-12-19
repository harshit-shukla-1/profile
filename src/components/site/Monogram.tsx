import React from "react";
import { cn } from "@/lib/utils";

export const Monogram = ({ className }: { className?: string }) => (
  <span className={cn("inline-flex items-baseline font-serif italic leading-none", className)}>
    hs<span className="ml-[1px] inline-block h-[0.2em] w-[0.2em] rounded-full bg-brand" aria-hidden />
  </span>
);
