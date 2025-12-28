
import React from 'react';
import { Minus, X, Equal } from 'lucide-react';

export const Workflow: React.FC = () => {
  return (
    <section id="workflow" className="py-32 bg-[#fcfcfd] border-y border-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-24">
          <p className="text-[#0052CC] font-black tracking-[0.3em] uppercase text-xs mb-6">The Methodology</p>
          <h2 className="text-5xl md:text-7xl font-black text-[#002147] tracking-tighter">Outcome Enablement Formula</h2>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-4 px-12 py-16 bg-white border border-slate-100 rounded-xl shadow-soft">
          <div className="flex flex-col items-center text-center">
            <span className="text-xs font-black text-[#0052CC] mb-4">01</span>
            <p className="text-2xl font-black text-[#002147] leading-tight uppercase tracking-tighter">
              Reduce <br /> Information <br /> Retrieval Time
            </p>
          </div>

          <div className="text-slate-200">
             <X className="w-8 h-8 rotate-45" />
          </div>

          <div className="flex flex-col items-center text-center">
            <span className="text-xs font-black text-[#0052CC] mb-4">02</span>
            <p className="text-2xl font-black text-[#002147] leading-tight uppercase tracking-tighter">
              Remove <br /> Decision <br /> Complexity
            </p>
          </div>

          <div className="text-slate-200">
             <X className="w-8 h-8 rotate-45" />
          </div>

          <div className="flex flex-col items-center text-center">
            <span className="text-xs font-black text-[#0052CC] mb-4">03</span>
            <p className="text-2xl font-black text-[#002147] leading-tight uppercase tracking-tighter">
              Accelerate <br /> Deployment <br /> Speed
            </p>
          </div>

          <div className="text-[#002147] hidden lg:block">
             <Equal className="w-10 h-10" />
          </div>

          <div className="bg-[#002147] text-white p-12 rounded-lg flex flex-col items-center justify-center transform hover:scale-105 transition-transform shadow-2xl">
             <p className="text-5xl font-black tracking-tighter mb-2">10X</p>
             <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">Outcomes</p>
          </div>
        </div>

        <div className="mt-24 max-w-4xl mx-auto text-center">
           <p className="text-2xl md:text-3xl font-bold text-slate-800 mb-8">
             70% of AI pilots never reach production.
           </p>
           <p className="text-lg text-slate-400">
             They're optimizing for the wrong era. We deliver production-grade results.
           </p>
        </div>
      </div>
    </section>
  );
};
