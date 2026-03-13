import React from 'react';
import { Terminal, Shield, Landmark } from 'lucide-react';

export const Hero = () => {
  return (
    <div className="flex flex-col items-center text-center space-y-6 py-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="relative">
        <div className="w-32 h-32 md:w-40 md:h-40 bg-gradient-to-br from-indigo-500 to-cyan-400 rounded-[2rem] rotate-3 flex items-center justify-center shadow-xl">
          <div className="w-[96%] h-[96%] bg-slate-900 rounded-[1.8rem] flex items-center justify-center -rotate-3 transition-transform hover:rotate-0 duration-300">
            <span className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-300">
              DE
            </span>
          </div>
        </div>
      </div>
      
      <div className="space-y-4 max-w-2xl">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Data Engineer & <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500">
            Systems Innovator
          </span>
        </h1>
        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed">
          Building resilient data pipelines, exploring defense sector innovations, and finding patterns in history.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 pt-4">
        <Badge icon={<Terminal size={16} />} text="Data Engineering" />
        <Badge icon={<Shield size={16} />} text="Defense Innovation" />
        <Badge icon={<Landmark size={16} />} text="History Buff" />
      </div>
    </div>
  );
};

const Badge = ({ icon, text }: { icon: React.ReactNode; text: string }) => (
  <div className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-800 rounded-full shadow-sm border border-slate-100 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-medium text-sm">
    <span className="text-indigo-500">{icon}</span>
    <span>{text}</span>
  </div>
);