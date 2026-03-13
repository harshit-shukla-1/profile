import React, { useState } from "react";
import { Hero } from "@/components/Hero";
import { ProfessionalTab } from "@/components/ProfessionalTab";
import { PersonalTab } from "@/components/PersonalTab";
import { MadeWithDyad } from "@/components/made-with-dyad";

const Index = () => {
  const [activeTab, setActiveTab] = useState<"professional" | "personal">("professional");

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans selection:bg-indigo-200 selection:text-indigo-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        
        <Hero />

        {/* Custom Pill Tab Switcher */}
        <div className="flex justify-center mt-12 mb-16 animate-in fade-in duration-700 delay-100 fill-mode-both">
          <div className="bg-white dark:bg-slate-900 p-1.5 rounded-full shadow-sm border border-slate-200 dark:border-slate-800 flex space-x-1">
            <button
              onClick={() => setActiveTab("professional")}
              className={`px-8 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeTab === "professional"
                  ? "bg-slate-900 text-white dark:bg-indigo-600 shadow-md"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              Professional
            </button>
            <button
              onClick={() => setActiveTab("personal")}
              className={`px-8 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeTab === "personal"
                  ? "bg-slate-900 text-white dark:bg-indigo-600 shadow-md"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              Personal
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="min-h-[500px]">
          {activeTab === "professional" ? <ProfessionalTab /> : <PersonalTab />}
        </div>

      </div>
      
      <div className="pb-8">
        <MadeWithDyad />
      </div>
    </div>
  );
};

export default Index;