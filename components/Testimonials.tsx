
import React from 'react';
import { ArrowRight } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const investors = ['Postman', 'H2O.ai', 'Apollo.io', 'Hasura'];

  return (
    <section className="py-32 bg-[#002147] text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#0052CC]/10 blur-[120px] rounded-full"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <p className="text-[#0052CC] font-black tracking-[0.3em] uppercase text-xs mb-8">Join the Agentic Era</p>
            <h2 className="text-5xl md:text-7xl font-black leading-[0.95] tracking-tighter mb-10">
              Stop Making the <span className="text-blue-400">$500M</span> Mistake
            </h2>
            <p className="text-xl text-slate-400 leading-relaxed mb-12">
              Your competitors are already redesigning workflows with Agentic AI. Don't get left behind in the copilot era.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <button className="px-10 py-5 bg-[#0052CC] text-white rounded-sm font-bold text-lg hover:bg-white hover:text-[#002147] transition-all flex items-center justify-center gap-3">
                Schedule Your Demo
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-10 py-5 bg-white/5 border border-white/10 text-white rounded-sm font-bold text-lg hover:bg-white/10 transition-all">
                Download Case Studies
              </button>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-md p-12 rounded-xl border border-white/10">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-12">Backed by tier-1 VCs who invested in:</p>
            <div className="grid grid-cols-2 gap-12">
              {investors.map((name) => (
                <div key={name} className="flex flex-col">
                  <span className="text-2xl font-black tracking-tighter mb-1">{name}</span>
                  <span className="text-[10px] font-bold text-blue-400/60 uppercase tracking-widest">{name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
