import React from 'react';
import { Database, ShieldAlert, BookOpen, GitBranch, Server, Cpu } from 'lucide-react';

export const ProfessionalTab = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150 fill-mode-both">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Data Engineering Card */}
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-md transition-shadow duration-300">
          <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mb-6 text-blue-600 dark:text-blue-400">
            <Database size={28} />
          </div>
          <h3 className="text-2xl font-bold mb-3 text-slate-900 dark:text-white">Data Engineering</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
            Architecting scalable data infrastructure and robust ETL pipelines. Transforming raw data into structured, actionable insights with modern tech stacks.
          </p>
          <div className="flex gap-2 flex-wrap">
            {['Python', 'SQL', 'Spark', 'Airflow', 'Kafka'].map((skill) => (
              <span key={skill} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Defense Innovation Card */}
        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-md transition-shadow duration-300">
          <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center mb-6 text-emerald-600 dark:text-emerald-400">
            <ShieldAlert size={28} />
          </div>
          <h3 className="text-2xl font-bold mb-3 text-slate-900 dark:text-white">Defense Innovation</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
            Applying advanced data methodologies to defense sector challenges. Focusing on secure, resilient systems and mission-critical data availability.
          </p>
          <div className="flex gap-2 flex-wrap">
            {['Security', 'Resilience', 'Logistics', 'Analytics'].map((skill) => (
              <span key={skill} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* History Buff Card - Full Width */}
        <div className="md:col-span-2 bg-gradient-to-br from-indigo-900 to-slate-900 p-8 rounded-3xl shadow-lg text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 -mr-8 -mt-8 opacity-10">
            <BookOpen size={200} />
          </div>
          <div className="relative z-10 md:w-2/3">
            <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 text-indigo-300">
              <BookOpen size={28} />
            </div>
            <h3 className="text-2xl font-bold mb-3">History Enthusiast</h3>
            <p className="text-indigo-100/80 text-lg leading-relaxed">
              Fascinated by the intersection of historical events and technological advancement. Understanding the past is crucial for engineering the systems of the future, especially in strategic defense and geopolitical contexts.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};