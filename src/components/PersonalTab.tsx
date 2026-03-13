import React from 'react';
import { Camera, Map, Coffee, Compass, Music, Palette } from 'lucide-react';

export const PersonalTab = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150 fill-mode-both relative z-10">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-serif text-stone-800 dark:text-stone-100 mb-6 italic">Life & Pursuits</h2>
        <p className="text-stone-600 dark:text-stone-400 max-w-xl mx-auto font-light leading-relaxed">
          The quieter moments. A curated collection of my personal interests, creative hobbies, and adventures away from the screen.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        <PlaceholderCard 
          icon={<Camera size={24} strokeWidth={1.5} />} 
          title="Photography" 
          color="bg-white/40 dark:bg-stone-900/40 text-stone-600 dark:text-stone-300" 
          height="h-64"
        />
        <PlaceholderCard 
          icon={<Map size={24} strokeWidth={1.5} />} 
          title="Wanderlust" 
          color="bg-rose-50/50 dark:bg-rose-950/20 text-rose-700 dark:text-rose-300" 
          height="h-48"
        />
        <PlaceholderCard 
          icon={<Coffee size={24} strokeWidth={1.5} />} 
          title="Coffee" 
          color="bg-stone-100/50 dark:bg-stone-800/30 text-stone-700 dark:text-stone-400" 
          height="h-64"
        />
        <PlaceholderCard 
          icon={<Compass size={24} strokeWidth={1.5} />} 
          title="Exploration" 
          color="bg-amber-50/50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400" 
          height="h-56"
        />
        <PlaceholderCard 
          icon={<Music size={24} strokeWidth={1.5} />} 
          title="Melodies" 
          color="bg-white/40 dark:bg-stone-900/40 text-stone-600 dark:text-stone-300" 
          height="h-72"
          className="md:-mt-16"
        />
        <PlaceholderCard 
          icon={<Palette size={24} strokeWidth={1.5} />} 
          title="Artistry" 
          color="bg-rose-50/50 dark:bg-rose-950/20 text-rose-700 dark:text-rose-300" 
          height="h-56"
        />
      </div>
    </div>
  );
};

const PlaceholderCard = ({ icon, title, color, height, className = "" }: { icon: React.ReactNode, title: string, color: string, height: string, className?: string }) => (
  <div className={`rounded-[2rem] flex flex-col items-center justify-center p-6 transition-all duration-700 hover:scale-[1.02] cursor-pointer backdrop-blur-md border border-white/60 dark:border-white/5 shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] ${color} ${height} ${className}`}>
    <div className="mb-4 opacity-70">{icon}</div>
    <h4 className="font-serif text-xl opacity-90 mb-2">{title}</h4>
    <span className="text-[10px] font-medium uppercase tracking-[0.2em] opacity-40">Unfolding soon</span>
  </div>
);