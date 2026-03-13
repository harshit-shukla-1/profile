import React from 'react';
import { Database, ShieldAlert, BookOpen } from 'lucide-react';

export const ProfessionalTab = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150 fill-mode-both relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Data Engineering Card */}
        <div id="data-engineering" className="scroll-mt-24 group bg-white/40 dark:bg-stone-900/40 backdrop-blur-xl p-10 rounded-[2.5rem] border border-white/60 dark:border-white/5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] hover:-translate-y-1 transition-all duration-500 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-rose-100 dark:bg-rose-950/30 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2 group-hover:opacity-80 transition-opacity duration-500"></div>
          
          <div className="relative z-10">
            <div className="w-12 h-12 bg-white/80 dark:bg-stone-800/80 rounded-full flex items-center justify-center mb-8 text-rose-600 dark:text-rose-400 shadow-sm">
              <Database size={20} strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl font-serif text-stone-800 dark:text-stone-100 mb-4">Data Engineering</h3>
            <p className="text-stone-600 dark:text-stone-300 mb-8 leading-relaxed font-light">
              Architecting scalable data infrastructure and robust pipelines. I transform raw, chaotic data into structured, elegant insights using modern technologies.
            </p>
            <div className="flex gap-2 flex-wrap">
              {['Python', 'SQL', 'Spark', 'Airflow'].map((skill) => (
                <span key={skill} className="px-4 py-1.5 bg-white/50 dark:bg-stone-800/50 rounded-full text-xs tracking-wider text-stone-600 dark:text-stone-300 border border-white/40 dark:border-stone-700">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Defense Innovation Card */}
        <div id="defense-innovation" className="scroll-mt-24 group bg-white/40 dark:bg-stone-900/40 backdrop-blur-xl p-10 rounded-[2.5rem] border border-white/60 dark:border-white/5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] hover:-translate-y-1 transition-all duration-500 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-64 h-64 bg-amber-100 dark:bg-amber-950/20 rounded-full blur-3xl opacity-50 -translate-y-1/2 -translate-x-1/2 group-hover:opacity-80 transition-opacity duration-500"></div>
          
          <div className="relative z-10">
            <div className="w-12 h-12 bg-white/80 dark:bg-stone-800/80 rounded-full flex items-center justify-center mb-8 text-amber-600 dark:text-amber-500 shadow-sm">
              <ShieldAlert size={20} strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl font-serif text-stone-800 dark:text-stone-100 mb-4">Defense Innovation</h3>
            <p className="text-stone-600 dark:text-stone-300 mb-8 leading-relaxed font-light">
              Applying advanced data methodologies to defense sector challenges. Designing secure, resilient systems that ensure mission-critical clarity in complex environments.
            </p>
            <div className="flex gap-2 flex-wrap">
              {['Security', 'Resilience', 'Logistics', 'Analytics'].map((skill) => (
                <span key={skill} className="px-4 py-1.5 bg-white/50 dark:bg-stone-800/50 rounded-full text-xs tracking-wider text-stone-600 dark:text-stone-300 border border-white/40 dark:border-stone-700">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* History Buff Card - Full Width */}
        <div id="history-buff" className="scroll-mt-24 md:col-span-2 group bg-gradient-to-br from-rose-900 to-stone-900 p-10 md:p-14 rounded-[2.5rem] shadow-xl text-stone-100 overflow-hidden relative">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1461360370896-922624d12aa1?q=80&w=2074&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
          <div className="absolute right-0 bottom-0 w-[30rem] h-[30rem] bg-rose-500/20 rounded-full blur-[100px] translate-x-1/3 translate-y-1/3"></div>
          
          <div className="relative z-10 md:w-2/3">
            <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center mb-8 text-rose-200 border border-white/10">
              <BookOpen size={20} strokeWidth={1.5} />
            </div>
            <h3 className="text-3xl font-serif mb-4 text-white">The History Enthusiast</h3>
            <p className="text-stone-300 text-lg leading-relaxed font-light">
              Fascinated by the intersection of historical events and technological advancement. I believe that understanding the intricate patterns of the past is essential for engineering the resilient systems of our future.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};