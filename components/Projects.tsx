
import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const Projects: React.FC = () => {
  const projects = [
    {
      title: 'Automated Claims Engine',
      client: 'Global Insurance Partner',
      tag: 'Agentic AI',
      description: 'Production-grade deployment automating 87% of core claims processing using multi-agent workflows.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    },
    {
      title: 'Supply Chain Resiliency',
      client: 'F500 Manufacturer',
      tag: 'Reinforcement Learning',
      description: 'Redesigning logistics nodes from first principles, achieving a 10x performance gain in dynamic routing.',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800',
    },
  ];

  return (
    <section id="company" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-20">
          <p className="text-[#0052CC] font-black tracking-[0.3em] uppercase text-xs mb-4">Case Studies</p>
          <h2 className="text-4xl md:text-5xl font-black text-[#002147] tracking-tighter">Strategic Deployments.</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, idx) => (
            <div key={idx} className="group cursor-pointer">
              <div className="aspect-[16/10] rounded-sm overflow-hidden mb-8 shadow-soft relative">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" 
                />
                <div className="absolute top-6 left-6">
                  <span className="px-4 py-1 bg-white/90 backdrop-blur-sm text-[#002147] font-black text-[10px] uppercase tracking-wider rounded shadow-lg">
                    {project.tag}
                  </span>
                </div>
              </div>
              <div className="flex justify-between items-start border-l-4 border-slate-100 pl-6 group-hover:border-[#0052CC] transition-colors">
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">{project.client}</p>
                  <h3 className="text-2xl font-black text-[#002147] mb-4 group-hover:text-[#0052CC] transition-colors tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed max-w-sm">
                    {project.description}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center group-hover:bg-[#002147] group-hover:text-white transition-all">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
