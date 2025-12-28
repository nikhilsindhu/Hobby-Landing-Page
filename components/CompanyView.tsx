
import React from 'react';
import { Target, Shield, Cpu, Zap, Users, Brain, Briefcase, TrendingUp } from 'lucide-react';

interface CompanyViewProps {
  onOpenContact: () => void;
}

export const CompanyView: React.FC<CompanyViewProps> = ({ onOpenContact }) => {
  const values = [
    {
      title: 'Outcome Obsessed',
      desc: 'We measure success in business outcomes, not pilot programs.',
      icon: Target
    },
    {
      title: 'Production First',
      desc: 'Every solution is built for production from day one.',
      icon: Shield
    },
    {
      title: 'Frontier AI',
      desc: 'We work with the latest AI models and push their boundaries.',
      icon: Cpu
    }
  ];

  const teamDNA = [
    {
      title: 'Strategic Consulting Excellence',
      desc: 'Deep functional expertise across supply chain, finance, operations, and strategy from tier-1 consulting firms.',
      icon: Briefcase
    },
    {
      title: 'AI Engineering Leadership',
      desc: 'PhDs and ML engineers from top AI labs building production systems.',
      icon: Brain
    },
    {
      title: 'Enterprise Operators',
      desc: "Former F500 executives who've lived the problems we solve.",
      icon: Users
    },
    {
      title: 'Speed Demons',
      desc: 'Deploy in weeks what others take months to pilot.',
      icon: Zap
    }
  ];

  return (
    <>
      <section className="relative pt-48 pb-32 bg-[#fcfcfd]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <p className="text-[#0052CC] font-black tracking-[0.3em] uppercase text-xs mb-6">Elite Team DNA</p>
              <h1 className="text-6xl md:text-7xl font-black leading-[0.95] tracking-tighter mb-12 text-[#002147]">
                Built by <br />
                <span className="text-[#0052CC]">Elite Consultants</span> <br />
                & AI Engineers
              </h1>
              <p className="text-xl text-slate-500 leading-relaxed mb-8">
                We're not AI vendors. We're former top-tier strategy consultants who built our own AI engineering team because existing solutions couldn't deliver.
              </p>
            </div>
            <div className="bg-[#002147] p-12 rounded-lg text-white relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-[#0052CC]/20 blur-[100px] rounded-full"></div>
               <p className="text-[#0052CC] font-black tracking-[0.3em] uppercase text-xs mb-6">Our Mission</p>
               <h2 className="text-4xl text-white font-black tracking-tighter mb-8">End the copilot era.</h2>
               <p className="text-xl text-slate-400 leading-relaxed italic">
                 "Deliver 10x performance through agent-first workflows that eliminate bottlenecks, not optimize them."
               </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-3 gap-12">
          {values.map((v, i) => (
            <div key={i} className="flex flex-col items-start border-l-2 border-slate-100 pl-8 group hover:border-[#0052CC] transition-colors">
              <v.icon className="w-10 h-10 text-[#0052CC] mb-6" />
              <h3 className="text-2xl font-black text-[#002147] mb-4 tracking-tight">{v.title}</h3>
              <p className="text-slate-500 font-medium leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-32 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="mb-20">
            <p className="text-[#0052CC] font-black tracking-[0.3em] uppercase text-xs mb-6 text-center">Our DNA</p>
            <h2 className="text-5xl md:text-6xl font-black text-[#002147] tracking-tighter text-center">The Collective Force</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {teamDNA.map((item, idx) => (
              <div key={idx} className="bg-white border border-slate-100 p-12 hover:shadow-2xl transition-all duration-500 rounded-lg flex items-start gap-8 group">
                <div className="w-16 h-16 bg-blue-50 flex-shrink-0 flex items-center justify-center rounded group-hover:bg-[#002147] transition-colors">
                  <item.icon className="w-8 h-8 text-[#0052CC] group-hover:text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-[#002147] mb-4 tracking-tight">{item.title}</h3>
                  <p className="text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <p className="text-slate-400 font-black tracking-[0.3em] uppercase text-[10px] mb-12">Backed by Industry Leaders</p>
          <div className="flex flex-wrap justify-center items-center gap-16 opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all">
             <span className="text-3xl font-black tracking-tighter text-[#002147]">Postman</span>
             <span className="text-3xl font-black tracking-tighter text-[#002147]">H2O.ai</span>
             <span className="text-3xl font-black tracking-tighter text-[#002147]">Apollo.io</span>
             <span className="text-3xl font-black tracking-tighter text-[#002147]">Hasura</span>
          </div>
          <div className="mt-20">
             <p className="text-lg text-slate-500 font-medium max-w-2xl mx-auto mb-12">
               Supported by top VCs and operators who believe in the agentic future.
             </p>
             <button onClick={onOpenContact} className="px-12 py-6 bg-[#002147] text-white rounded-sm font-bold text-xl hover:bg-[#0052CC] transition-all">
               Join the Mission
             </button>
          </div>
        </div>
      </section>
    </>
  );
};
