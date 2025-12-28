
import React from 'react';
import { ArrowRight, BarChart3, Globe, Users2, FlaskConical } from 'lucide-react';

interface SolutionsViewProps {
  onOpenContact: () => void;
}

export const SolutionsView: React.FC<SolutionsViewProps> = ({ onOpenContact }) => {
  const solutions = [
    {
      title: 'Revenue Operations',
      desc: 'Autonomous agents that optimize pricing, forecasting, and trade spend allocation.',
      icon: BarChart3,
      bullets: [
        'Real-time price optimization across channels',
        'Predictive demand forecasting with 95%+ accuracy',
        'Automated trade deduction management'
      ],
      outcome: '18% margin improvement in 8 weeks'
    },
    {
      title: 'Supply Chain Intelligence',
      desc: 'End-to-end visibility with autonomous decision-making at every node.',
      icon: Globe,
      bullets: [
        'Dynamic inventory optimization',
        'Supplier risk monitoring and mitigation',
        'Automated logistics routing'
      ],
      outcome: '40% reduction in stockouts'
    },
    {
      title: 'Customer Success Automation',
      desc: 'AI agents that predict churn and execute retention strategies autonomously.',
      icon: Users2,
      bullets: [
        'Proactive churn prediction and intervention',
        'Automated personalized outreach',
        'Usage pattern analysis and recommendations'
      ],
      outcome: '60% reduction in churn'
    },
    {
      title: 'R&D Acceleration',
      desc: 'Agents that analyze research data and identify breakthrough opportunities.',
      icon: FlaskConical,
      bullets: [
        'Automated literature review and synthesis',
        'Experiment design optimization',
        'Cross-domain insight discovery'
      ],
      outcome: '3x faster time-to-insight'
    }
  ];

  return (
    <>
      <section className="relative pt-48 pb-32 bg-[#fcfcfd]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <p className="text-[#0052CC] font-black tracking-[0.3em] uppercase text-xs mb-6">Agent-First Solutions</p>
          <h1 className="text-6xl md:text-8xl font-black leading-[0.95] tracking-tighter mb-12 text-[#002147]">
            Built for Production. <br />
            <span className="text-[#0052CC]">Not Pilots.</span>
          </h1>
          <p className="text-2xl text-slate-500 max-w-3xl mx-auto leading-relaxed">
            Deploy autonomous agents that eliminate bottlenecks across your entire value chain.
          </p>
        </div>
      </section>

      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 gap-12">
            {solutions.map((s, idx) => (
              <div key={idx} className="border border-slate-100 p-12 hover:shadow-2xl transition-all duration-500 rounded-lg group">
                <div className="w-14 h-14 bg-blue-50 flex items-center justify-center mb-10 group-hover:bg-[#002147] transition-colors">
                  <s.icon className="w-7 h-7 text-[#0052CC] group-hover:text-white" />
                </div>
                <h3 className="text-3xl font-black text-[#002147] mb-6 tracking-tight">{s.title}</h3>
                <p className="text-lg text-slate-500 mb-8 font-medium">{s.desc}</p>
                <div className="space-y-4 mb-10">
                  {s.bullets.map((b, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm font-bold text-slate-800">
                      <ArrowRight className="w-4 h-4 text-[#0052CC]" />
                      {b}
                    </div>
                  ))}
                </div>
                <div className="pt-8 border-t border-slate-50">
                  <span className="px-4 py-2 bg-blue-50 text-[#0052CC] font-black text-xs uppercase tracking-widest rounded">
                    {s.outcome}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 bg-[#002147] text-white text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-5xl text-white md:text-7xl font-black tracking-tighter mb-8">Seamless Integration. <br/> <span className="text-blue-400">Zero Disruption.</span></h2>
          <p className="text-xl text-slate-400 mb-12">Our agents integrate with your existing tech stack in weeks, not months.</p>
          <button onClick={onOpenContact} className="px-12 py-6 bg-[#0052CC] rounded-sm font-bold text-xl hover:bg-white hover:text-[#002147] transition-all">Schedule Integration Call</button>
        </div>
      </section>
    </>
  );
};
