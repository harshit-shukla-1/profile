import React from "react";
import { ArrowUp } from "lucide-react";
import { site } from "@/content";
import { Monogram } from "./Monogram";

export const Footer = () => (
  <footer className="border-t border-border/70">
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <Monogram className="text-xl text-foreground" />
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
      </div>
      <p className="font-mono text-xs">Designed and built with care in India.</p>
      <a href="#top" className="group inline-flex items-center gap-2 hover:text-foreground">
        Back to top
        <ArrowUp size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
      </a>
    </div>
  </footer>
);
