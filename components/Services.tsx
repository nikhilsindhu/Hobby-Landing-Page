
import React from 'react';
import { Target, Users, Cpu, Rocket } from 'lucide-react';

export const Services: React.FC = () => {
  const approaches = [
    {
      title: 'MBB Consulting Excellence',
      description: 'C-level influence and organizational change expertise. We challenge, drive, and transform at the executive level.',
      icon: Target,
      tag: '01'
    },
    {
      title: 'Functional Domain Expertise',
      description: 'Deep process understanding at a granular level. We redesign workflows from first principles, not surface-level optimization.',
      icon: Users,
      tag: '02'
    },
    {
      title: 'Frontier AI Execution',
      description: 'Agentic AI and reinforcement learning that actually works. Production-grade deployments, not pilots.',
      icon: Cpu,
      tag: '03'
    },
    {
      title: 'Production-Grade Speed',
      description: 'From concept to production in weeks. Real outcomes with measurable ROI, not endless pilots.',
      icon: Rocket,
      tag: '04'
    },
  ];

  return (
    <section id="solutions" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-24">
          <p className="text-[#0052CC] font-black tracking-[0.3em] uppercase text-xs mb-6">Our Unique Approach</p>
          <h2 className="text-4xl md:text-6xl font-black text-[#002147] leading-tight max-w-4xl">
            We combine top-tier consulting, deep domain expertise, and cutting-edge AI to deliver <span className="text-[#0052CC]">10x outcomes</span>, not incremental improvements.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {approaches.map((item, idx) => (
            <div key={idx} className="group relative border border-slate-100 p-8 hover:shadow-xl transition-all duration-500 bg-white">
              <span className="absolute top-8 right-8 text-sm font-black text-slate-100 group-hover:text-blue-50 transition-colors">
                {item.tag}
              </span>
              <div className="w-12 h-12 bg-blue-50 flex items-center justify-center mb-8 group-hover:bg-[#002147] transition-colors">
                 <item.icon className="w-6 h-6 text-[#0052CC] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-[#002147] group-hover:text-[#0052CC] transition-colors">
                {item.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
