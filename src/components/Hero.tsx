import React from 'react';
import { Terminal, Shield, Landmark } from 'lucide-react';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export const Hero = ({ onNavigate }: HeroProps) => {
  return (
    <div className="flex flex-col items-center text-center space-y-8 py-16 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      {/* Soft, glowing avatar placeholder with H $ S Monogram */}
      <div className="relative w-32 h-32 md:w-40 md:h-40 group cursor-default">
        <div className="absolute inset-0 bg-rose-300 dark:bg-rose-900 rounded-full blur-2xl opacity-50 animate-pulse duration-3000"></div>
        <div className="absolute inset-0 bg-amber-200 dark:bg-amber-900 rounded-full blur-2xl opacity-40 translate-x-4 translate-y-4"></div>
        
        <div className="relative w-full h-full rounded-full border border-white/60 dark:border-white/10 bg-white/40 dark:bg-stone-900/40 backdrop-blur-md flex items-center justify-center shadow-sm overflow-hidden transition-transform duration-700 group-hover:scale-105">
          <div className="relative flex items-center justify-center w-full h-full">
            
            {/* The S (Bottom Layer) */}
            <span className="absolute font-serif italic text-4xl md:text-5xl text-amber-500/80 dark:text-amber-400/80 z-10 translate-x-6 translate-y-4">
              S
            </span>

            {/* The Double-Barred Dollar Sign (Middle Layer) */}
            <div className="absolute z-20 flex items-center justify-center opacity-40 dark:opacity-50">
              <span className="font-serif text-5xl md:text-7xl text-stone-800 dark:text-white font-light leading-none">
                S
              </span>
              {/* Two vertical lines to create the double-barred $ */}
              <div className="absolute flex gap-[6px] md:gap-[8px] h-[110%] top-[-5%]">
                <div className="w-[2px] md:w-[3px] h-full bg-stone-800 dark:bg-white rounded-full"></div>
                <div className="w-[2px] md:w-[3px] h-full bg-stone-800 dark:bg-white rounded-full"></div>
              </div>
            </div>

            {/* The H (Top Layer) */}
            <span className="absolute font-serif text-5xl md:text-6xl text-rose-700 dark:text-rose-300 z-30 -translate-x-4 -translate-y-4 drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)] dark:drop-shadow-[0_4px_8px_rgba(0,0,0,0.4)] font-medium">
              H
            </span>

          </div>
        </div>
      </div>
      
      <div className="space-y-6 max-w-3xl relative z-10">
        <h1 className="text-5xl md:text-7xl font-serif text-stone-800 dark:text-stone-100 tracking-tight leading-tight">
          Crafting <span className="italic text-rose-600 dark:text-rose-400">systems</span> & <br />
          uncovering the past.
        </h1>
        <p className="text-lg md:text-xl text-stone-600 dark:text-stone-300 leading-relaxed font-light max-w-2xl mx-auto">
          A careful balance of robust data engineering, strategic defense innovations, and a deep, enduring appreciation for history.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-4 pt-6">
        <Badge 
          icon={<Terminal size={14} />} 
          text="Data Engineering" 
          onClick={() => onNavigate('data-engineering')}
        />
        <Badge 
          icon={<Shield size={14} />} 
          text="Defense Innovation" 
          onClick={() => onNavigate('defense-innovation')}
        />
        <Badge 
          icon={<Landmark size={14} />} 
          text="History Buff" 
          onClick={() => onNavigate('history-buff')}
        />
      </div>
    </div>
  );
};

const Badge = ({ icon, text, onClick }: { icon: React.ReactNode; text: string; onClick: () => void }) => (
  <button 
    onClick={onClick}
    className="flex items-center space-x-2 px-5 py-2.5 bg-white/60 dark:bg-stone-900/60 backdrop-blur-sm rounded-full border border-rose-100 dark:border-rose-900/50 text-stone-700 dark:text-stone-300 text-sm tracking-wide transition-all hover:bg-white/80 dark:hover:bg-stone-800/80 hover:scale-105 duration-300 focus:outline-none focus:ring-2 focus:ring-rose-500/50"
  >
    <span className="text-rose-500 dark:text-rose-400">{icon}</span>
    <span className="font-medium">{text}</span>
  </button>
);