
import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

interface HeroProps {
  onOpenContact: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenContact }) => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-[#fcfcfd]">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#0052CC 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        <div className="lg:col-span-8">
          
          <h1 className="text-5xl md:text-7xl font-black leading-[0.95] tracking-tighter mb-8 text-[#002147]">
            Building the <br />
            <span className="text-[#0052CC]">Agentic</span> <br />
            Enterprise.
          </h1>

          <div className="flex items-start gap-4 mb-10 group">
            <div className="w-1.5 h-1.5 bg-[#0052CC] rounded-full mt-2 group-hover:scale-150 transition-transform"></div>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
              Stop Optimizing. <span className="text-slate-400">Start Transforming.</span>
            </h2>
          </div>
          
          <p className="text-xl text-slate-500 max-w-2xl mb-12 leading-relaxed">
            Production-grade AI deployments that eliminate bottlenecks and transform enterprise workflows. Not pilots. Real outcomes.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <button 
              onClick={onOpenContact}
              className="w-full sm:w-auto px-10 py-5 bg-[#002147] text-white rounded-sm font-bold text-lg hover:bg-[#0052CC] transition-all flex items-center justify-center gap-3 shadow-[0_20px_40px_-15px_rgba(0,33,71,0.3)] hover:-translate-y-1"
            >
              Schedule Demo
              <ArrowRight className="w-5 h-5" />
            </button>
            <button 
              className="w-full sm:w-auto px-10 py-5 bg-white border border-slate-200 text-[#002147] rounded-sm font-bold text-lg hover:bg-slate-50 transition-all flex items-center justify-center"
            >
              See Case Studies
            </button>
          </div>
        </div>

        <div className="lg:col-span-4 relative hidden lg:block">
           <div className="relative p-8 border border-slate-100 bg-white rounded-lg shadow-2xl">
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-[#0052CC] rounded-full opacity-5 blur-3xl animate-pulse"></div>
              <div className="space-y-6">
                 {[1, 2, 3].map((i) => (
                    <div key={i} className="h-4 bg-slate-50 rounded-full overflow-hidden">
                       <div 
                         className="h-full bg-gradient-to-r from-[#0052CC] to-blue-300" 
                         style={{ width: `${30 + (i * 20)}%`, transition: 'width 2s ease-in-out' }}
                       ></div>
                    </div>
                 ))}
                 <div className="pt-8 flex flex-col items-center">
                    <p className="text-4xl font-black text-[#002147] mb-2 tracking-tighter">10X</p>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Outcome Efficiency</p>
                 </div>
              </div>
           </div>
           {/* Visual anchor for research-feel */}
           <div className="mt-12 pl-4 border-l-2 border-slate-200">
              <p className="text-xs italic text-slate-400 leading-relaxed">
                "We redesign workflows from first principles, leveraging reinforcement learning to bridge the gap between concept and production."
              </p>
           </div>
        </div>
      </div>
    </section>
  );
};
