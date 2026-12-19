import React from "react";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Focus } from "@/components/site/Focus";
import { Toolkit } from "@/components/site/Toolkit";
import { Experience } from "@/components/site/Experience";
import { Projects } from "@/components/site/Projects";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

const Index = () => (
  <div className="relative min-h-screen overflow-x-clip">
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
    >
      Skip to content
    </a>
    <div className="grain" aria-hidden />
    <Nav />
    <main id="main">
      <Hero />
      <About />
      <Focus />
      <Toolkit />
      <Experience />
      <Projects />
      <Contact />
    </main>
    <Footer />
  </div>
);

export default Index;
