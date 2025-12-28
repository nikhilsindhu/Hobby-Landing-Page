
import React from 'react';

export const Stats: React.FC = () => {
  const outcomes = [
    { value: '87%', label: 'Claims Automated', industry: 'CPG' },
    { value: '45%', label: 'Cost Reduction', industry: 'Financial Services' },
    { value: '60%', label: 'Faster Processing', industry: 'Healthcare' },
    { value: '10x', label: 'Performance Gain', industry: 'Manufacturing' },
  ];

  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-20 text-center md:text-left">
           <p className="text-[#0052CC] font-black tracking-[0.3em] uppercase text-xs mb-6">Real-World Outcomes</p>
           <h2 className="text-4xl md:text-5xl font-black text-[#002147] tracking-tighter">Measurable Results Across Industries</h2>
           <p className="text-slate-500 mt-4 max-w-2xl">Production-grade AI deployments delivering 10x performance gains.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-100 rounded-xl overflow-hidden shadow-soft border border-slate-100">
          {outcomes.map((item, idx) => (
            <div key={idx} className="bg-white p-12 group hover:bg-[#fcfcfd] transition-all">
              <p className="text-5xl font-black text-[#002147] mb-4 group-hover:text-[#0052CC] transition-colors tracking-tighter">
                {item.value}
              </p>
              <p className="text-lg font-bold text-slate-800 mb-2">{item.label}</p>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{item.industry}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
