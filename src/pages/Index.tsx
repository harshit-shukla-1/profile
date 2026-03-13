import React, { useState } from "react";
import { Hero } from "@/components/Hero";
import { ProfessionalTab } from "@/components/ProfessionalTab";
import { PersonalTab } from "@/components/PersonalTab";
import { MadeWithDyad } from "@/components/made-with-dyad";

const Index = () => {
  const [activeTab, setActiveTab] = useState<"professional" | "personal">("professional");

  // Function to handle switching tabs if needed, and scrolling to the section
  const handleNavigate = (sectionId: string) => {
    if (activeTab !== "professional") {
      setActiveTab("professional");
      // Use a timeout to wait for the DOM to render the professional tab content
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <div className="min-h-screen font-sans selection:bg-rose-200 selection:text-rose-900 relative overflow-hidden transition-colors duration-1000">
      
      {/* 1. Website-wide Background Image */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')",
        }}
      ></div>

      {/* 2. Soft Overlays to ensure text remains readable and romantic */}
      <div className="fixed inset-0 z-0 bg-stone-50/80 dark:bg-stone-900/90 backdrop-blur-[20px] mix-blend-normal"></div>

      {/* Soft Romantic Ambient Orbs on top of the image */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-60">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-rose-200/40 dark:bg-rose-900/20 rounded-full blur-[120px] mix-blend-multiply dark:mix-blend-screen animate-pulse duration-[8000ms]"></div>
        <div className="absolute top-[20%] right-[-10%] w-[50%] h-[50%] bg-amber-100/50 dark:bg-amber-900/10 rounded-full blur-[150px] mix-blend-multiply dark:mix-blend-screen"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[60%] h-[60%] bg-stone-200/50 dark:bg-stone-800/30 rounded-full blur-[150px] mix-blend-multiply dark:mix-blend-screen"></div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 relative z-10">
        
        {/* Pass down the navigation function */}
        <Hero onNavigate={handleNavigate} />

        {/* Elegant Minimalist Tab Switcher */}
        <div className="flex justify-center mt-16 mb-20 animate-in fade-in duration-1000 delay-300">
          <div className="flex space-x-12 border-b border-stone-200 dark:border-stone-800 pb-4">
            <button
              onClick={() => setActiveTab("professional")}
              className={`text-lg transition-all duration-500 relative ${
                activeTab === "professional"
                  ? "text-rose-800 dark:text-rose-300 font-serif italic"
                  : "text-stone-400 dark:text-stone-500 hover:text-stone-600 dark:hover:text-stone-300 font-light"
              }`}
            >
              Professional
              {activeTab === "professional" && (
                <span className="absolute -bottom-[17px] left-1/2 -translate-x-1/2 w-12 h-[1px] bg-rose-500 dark:bg-rose-400"></span>
              )}
            </button>
            <button
              onClick={() => setActiveTab("personal")}
              className={`text-lg transition-all duration-500 relative ${
                activeTab === "personal"
                  ? "text-rose-800 dark:text-rose-300 font-serif italic"
                  : "text-stone-400 dark:text-stone-500 hover:text-stone-600 dark:hover:text-stone-300 font-light"
              }`}
            >
              Personal
              {activeTab === "personal" && (
                <span className="absolute -bottom-[17px] left-1/2 -translate-x-1/2 w-12 h-[1px] bg-rose-500 dark:bg-rose-400"></span>
              )}
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="min-h-[500px]">
          {activeTab === "professional" ? <ProfessionalTab /> : <PersonalTab />}
        </div>

      </div>
      
      <div className="pb-8 relative z-10">
        <MadeWithDyad />
      </div>
    </div>
  );
};

export default Index;