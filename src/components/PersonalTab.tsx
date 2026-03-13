import React from 'react';
import { Camera, Map, Coffee, Compass, Music, Palette } from 'lucide-react';

export const PersonalTab = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150 fill-mode-both">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Life Outside the Terminal</h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
          A glimpse into my personal interests, hobbies, and adventures when I'm not building data pipelines or reading history books.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        <PlaceholderCard 
          icon={<Camera size={32} />} 
          title="Photography" 
          color="bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400" 
          height="h-64"
        />
        <PlaceholderCard 
          icon={<Map size={32} />} 
          title="Travel" 
          color="bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400" 
          height="h-48"
        />
        <PlaceholderCard 
          icon={<Coffee size={32} />} 
          title="Coffee Brewing" 
          color="bg-stone-200 text-stone-700 dark:bg-stone-800 dark:text-stone-300" 
          height="h-64"
        />
        <PlaceholderCard 
          icon={<Compass size={32} />} 
          title="Hiking" 
          color="bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" 
          height="h-56"
        />
        <PlaceholderCard 
          icon={<Music size={32} />} 
          title="Music" 
          color="bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400" 
          height="h-72"
          className="md:-mt-16"
        />
        <PlaceholderCard 
          icon={<Palette size={32} />} 
          title="Design" 
          color="bg-fuchsia-100 text-fuchsia-600 dark:bg-fuchsia-900/30 dark:text-fuchsia-400" 
          height="h-56"
        />
      </div>
    </div>
  );
};

const PlaceholderCard = ({ icon, title, color, height, className = "" }: { icon: React.ReactNode, title: string, color: string, height: string, className?: string }) => (
  <div className={`rounded-3xl flex flex-col items-center justify-center p-6 transition-all duration-300 hover:scale-[1.02] cursor-pointer shadow-sm hover:shadow-md ${color} ${height} ${className}`}>
    <div className="mb-4 opacity-80">{icon}</div>
    <h4 className="font-bold text-lg opacity-90">{title}</h4>
    <span className="text-xs font-medium uppercase tracking-wider mt-2 opacity-60">Coming Soon</span>
  </div>
);