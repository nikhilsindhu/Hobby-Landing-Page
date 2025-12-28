
import React from 'react';
import { ArrowRight, Target, Users, Cpu, Rocket, X, Equal, ChevronRight } from 'lucide-react';
import { Stats } from './Stats';
import { IntelligenceFlow } from './IntelligenceFlow';

interface HomeViewProps {
  onOpenContact: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onOpenContact }) => {
  return (
    <>
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] lg:min-h-screen flex items-center pt-32 pb-20 overflow-hidden bg-[#fcfcfd]">
        {/* Animated Background Elements */}
        <div className="absolute top-20 right-20 w-96 h-96 bg-blue-100/30 blur-[120px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-indigo-100/20 blur-[100px] rounded-full"></div>
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-7 z-10">
            
            <h1 className="text-5xl md:text-7xl font-black leading-[0.92] tracking-tighter mb-10 text-[#002147] mix-blend-multiply">
              Building the <br />
              <span className="text-[#0052CC] relative inline-block">
                Agentic
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                  <path d="M1 9C50.5 4 100 1 299 4" stroke="#0052CC" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span> <br />
              Enterprise.
            </h1>
            
            <div className="flex items-center gap-4 mb-10">
               <div className="h-px w-12 bg-[#0052CC]/30"></div>
               <h2 className="text-2xl md:text-3xl font-bold text-slate-400">
                <span className="text-[#002147]">Stop Optimizing.</span> Start Transforming.
              </h2>
            </div>
            
            <p className="text-xl text-slate-500 max-w-xl mb-14 leading-relaxed font-medium">
              We deploy production-grade AI agents that bridge the gap between strategy and execution. Redefining organizational speed from first principles.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <button 
                onClick={onOpenContact}
                className="w-full sm:w-auto px-10 py-5 bg-[#002147] text-white rounded-lg font-bold text-lg hover:bg-[#0052CC] transition-all flex items-center justify-center gap-3 shadow-2xl hover:-translate-y-1 active:scale-95 group"
              >
                Schedule Demo
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="w-full sm:w-auto px-10 py-5 bg-white border border-slate-200 text-[#002147] rounded-lg font-bold text-lg hover:bg-slate-50 transition-all flex items-center justify-center gap-2 group">
                See Case Studies
                <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-[#0052CC] transition-colors" />
              </button>
            </div>
          </div>
          
          <div className="lg:col-span-5 relative">
             <IntelligenceFlow />
          </div>
        </div>
      </section>

      {/* APPROACH SECTION */}
      <section className="py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-12">
            <div className="max-w-4xl">
              <p className="text-[#0052CC] font-black tracking-[0.4em] uppercase text-xs mb-8">Our DNA</p>
              <h2 className="text-5xl md:text-7xl font-black text-[#002147] leading-[0.95] tracking-tighter">
                Outcome Obsessed.<br/>
                <span className="text-[#0052CC]">Production Focused.</span>
              </h2>
            </div>
            <div className="pb-4 border-l-2 border-[#0052CC] pl-8 max-w-sm">
               <p className="text-slate-500 font-medium">
                 We're not AI vendors. We're strategists who build. We deliver results that scale across F500 infrastructure.
               </p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-100 border border-slate-100 rounded-2xl overflow-hidden shadow-2xl">
            {[
              { title: 'MBB Excellence', desc: 'Strategic foresight and executive-level change management from the worlds leading firms.', icon: Target },
              { title: 'Deep Domain', desc: 'Granular process understanding. We redesign workflows, we dont just put skin on them.', icon: Users },
              { title: 'Frontier AI', desc: 'The most advanced Agentic architectures and RL systems deployed at scale.', icon: Cpu },
              { title: 'Rapid Speed', desc: 'Concept to production in weeks. Real measurable ROI delivered in record time.', icon: Rocket },
            ].map((item, idx) => (
              <div key={idx} className="group p-12 bg-white hover:bg-slate-50 transition-all duration-500">
                <div className="w-14 h-14 bg-blue-50 flex items-center justify-center mb-10 group-hover:bg-[#002147] transition-all rounded-xl shadow-sm">
                   <item.icon className="w-7 h-7 text-[#0052CC] group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-2xl font-black mb-6 text-[#002147] tracking-tight">{item.title}</h3>
                <p className="text-slate-500 leading-relaxed font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FORMULA SECTION */}
      <section className="py-40 bg-[#fcfcfd] border-y border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#002147]/[0.02] -skew-x-12"></div>
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center mb-28">
            <p className="text-[#0052CC] font-black tracking-[0.3em] uppercase text-xs mb-8">The Methodology</p>
            <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-24">
              <div className="flex flex-col items-center">
                <p className="text-3xl font-black text-[#002147] uppercase tracking-tighter leading-none mb-2">Reduce</p>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Retrieval Time</p>
              </div>
              <X className="w-8 h-8 text-slate-300 rotate-45" />
              <div className="flex flex-col items-center">
                <p className="text-3xl font-black text-[#002147] uppercase tracking-tighter leading-none mb-2">Remove</p>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Decision Complexity</p>
              </div>
              <X className="w-8 h-8 text-slate-300 rotate-45" />
              <div className="flex flex-col items-center">
                <p className="text-3xl font-black text-[#002147] uppercase tracking-tighter leading-none mb-2">Accelerate</p>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Deployment Speed</p>
              </div>
              <div className="bg-[#002147] text-white p-12 rounded-2xl shadow-[0_40px_80px_-20px_rgba(0,33,71,0.4)] scale-110">
                 <p className="text-6xl font-black tracking-tighter mb-1">10X</p>
                 <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-60">Outcomes</p>
              </div>
            </div>
          </div>
          <div className="mt-24 text-center max-w-3xl mx-auto">
             <p className="text-3xl font-black text-[#002147] mb-8 leading-tight tracking-tight">The "Pilot Purgatory" ends here.</p>
             <p className="text-xl text-slate-500 font-medium leading-relaxed">Most AI initiatives optimize for the wrong era. We deliver production-grade results that fundamentally shift the unit economics of your business.</p>
          </div>
        </div>
      </section>

      <Stats />

      {/* AGENTIC ERA CTA */}
      <section className="py-40 bg-[#002147] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full opacity-10" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        <div className="absolute -bottom-48 -right-48 w-96 h-96 bg-[#0052CC] blur-[150px] rounded-full opacity-30"></div>
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-24 items-center relative z-10">
          <div>
            <p className="text-[#0052CC] font-black tracking-[0.4em] uppercase text-xs mb-10">The Opportunity</p>
            <h2 className="text-5xl md:text-7xl font-black leading-[0.95] mb-12 tracking-tighter text-white">
              Stop Making the<br/>
              <span className="text-blue-400">$500M Mistake</span>
            </h2>
            <p className="text-2xl text-slate-400 mb-14 leading-relaxed font-medium">
              Your competitors are already redesigning workflows with Agentic AI. Join the elite organizations building the future, not just talking about it.
            </p>
            <div className="flex flex-col sm:flex-row gap-8">
              <button onClick={onOpenContact} className="px-12 py-6 bg-[#0052CC] hover:bg-white hover:text-[#002147] text-white rounded-lg font-black text-xl flex items-center justify-center gap-3 transition-all shadow-2xl active:scale-95">
                Schedule Demo 
                <ArrowRight className="w-6 h-6" />
              </button>
              <button className="px-12 py-6 bg-white/5 border border-white/10 hover:bg-white/10 rounded-lg font-black text-xl transition-all">
                Download Case Studies
              </button>
            </div>
          </div>
          
          <div className="bg-white/5 p-16 rounded-3xl border border-white/10 backdrop-blur-xl">
            <p className="text-xs font-black uppercase tracking-[0.4em] text-slate-400 mb-16">Backed by Tier-1 VCs who invested in:</p>
            <div className="grid grid-cols-2 gap-x-16 gap-y-12">
              {['Postman', 'H2O.ai', 'Apollo.io', 'Hasura'].map(v => (
                <div key={v} className="flex flex-col gap-2">
                   <div className="text-4xl font-black tracking-tighter text-white">{v}</div>
                   <div className="h-0.5 w-8 bg-[#0052CC]"></div>
                </div>
              ))}
            </div>
            <div className="mt-20 pt-10 border-t border-white/10">
               <p className="text-xs font-bold text-slate-400 italic">"Nablon represents the next stage of enterprise evolution: the shift from assistive to agentic."</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
