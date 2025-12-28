
import React from 'react';
import { Layers, Zap, ShieldCheck, BrainCircuit, Activity, Lock, Search, Cloud } from 'lucide-react';

interface PlatformViewProps {
  onOpenContact: () => void;
}

export const PlatformView: React.FC<PlatformViewProps> = ({ onOpenContact }) => {
  const architectures = [
    {
      title: 'Agent Orchestration Layer',
      desc: 'Multi-agent coordination with autonomous decision-making and real-time adaptation.',
      icon: Layers,
      features: ['Multi-Agent Coordination', 'Dynamic Task Allocation', 'Self-Healing Systems']
    },
    {
      title: 'Integration Layer',
      desc: 'Connect to any system with pre-built connectors and custom integrations.',
      icon: Zap,
      features: ['200+ Pre-built Connectors', 'Real-time Sync', 'API-First Design']
    },
    {
      title: 'Intelligence Layer',
      desc: 'Frontier AI models with custom fine-tuning for your domain.',
      icon: BrainCircuit,
      features: ['GPT-4, Claude 3.5', 'Custom Fine-Tuning', 'Continuous Learning']
    },
    {
      title: 'Security & Governance Layer',
      desc: 'Enterprise-grade security with full audit trails and compliance.',
      icon: ShieldCheck,
      features: ['SOC 2 Type II', 'GDPR Compliant', 'Role-Based Access Control']
    }
  ];

  const securityFeatures = [
    {
      title: 'End-to-End Encryption',
      desc: 'All data encrypted in transit and at rest with AES-256.',
      icon: Lock
    },
    {
      title: 'Complete Audit Trails',
      desc: 'Every action logged with full traceability and compliance reporting.',
      icon: Search
    },
    {
      title: 'Private Cloud Deployment',
      desc: 'Deploy on your infrastructure with full data sovereignty.',
      icon: Cloud
    },
    {
      title: 'Real-time Monitoring',
      desc: '24/7 threat detection with automated response protocols.',
      icon: Activity
    }
  ];

  return (
    <>
      <section className="relative pt-48 pb-32 bg-[#fcfcfd]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <p className="text-[#0052CC] font-black tracking-[0.3em] uppercase text-xs mb-6">Enterprise-Grade Platform</p>
          <h1 className="text-6xl md:text-8xl font-black leading-[0.95] tracking-tighter mb-12 text-[#002147]">
            The Operating System for <br />
            <span className="text-[#0052CC]">Agentic Intelligence</span>
          </h1>
          <p className="text-2xl text-slate-500 max-w-3xl mx-auto leading-relaxed">
            Built on frontier AI with enterprise security, scalability, and control.
          </p>
        </div>
      </section>

      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="mb-20">
            <h2 className="text-4xl font-black text-[#002147] tracking-tight border-l-4 border-[#0052CC] pl-6 uppercase">Platform Architecture</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {architectures.map((item, idx) => (
              <div key={idx} className="bg-slate-50/50 border border-slate-100 p-8 hover:bg-white hover:shadow-2xl transition-all duration-500 rounded-lg group">
                <div className="w-12 h-12 bg-[#002147] flex items-center justify-center mb-8 group-hover:bg-[#0052CC] transition-colors rounded-sm">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-black text-[#002147] mb-4 tracking-tight">{item.title}</h3>
                <p className="text-sm text-slate-500 mb-8 leading-relaxed">{item.desc}</p>
                <div className="space-y-3">
                  {item.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-3 text-xs font-bold text-slate-800 uppercase tracking-tight">
                      <div className="w-1 h-1 bg-[#0052CC] rounded-full"></div>
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <p className="text-[#0052CC] font-black tracking-[0.3em] uppercase text-xs mb-6">Enterprise Security</p>
              <h2 className="text-5xl md:text-6xl font-black text-[#002147] tracking-tighter leading-tight mb-8">
                Zero Compromise.
              </h2>
              <p className="text-lg text-slate-500 mb-12 max-w-lg">
                SOC 2 Type II, GDPR compliant, with end-to-end encryption. We ensure your most critical enterprise data remains sovereign and secure.
              </p>
              <div className="grid sm:grid-cols-2 gap-8">
                {securityFeatures.map((f, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="p-2 bg-blue-50 rounded">
                      <f.icon className="w-5 h-5 text-[#0052CC]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#002147] mb-1">{f.title}</h4>
                      <p className="text-xs text-slate-400 leading-relaxed">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-[#002147] rounded-3xl p-12 overflow-hidden shadow-2xl group">
                 <div className="absolute top-0 left-0 w-full h-full opacity-20 group-hover:opacity-30 transition-opacity">
                    <svg className="w-full h-full" viewBox="0 0 100 100">
                      <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                        <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
                      </pattern>
                      <rect width="100" height="100" fill="url(#grid)" />
                    </svg>
                 </div>
                 <div className="relative z-10 flex flex-col justify-center h-full text-center">
                    <Lock className="w-24 h-24 text-[#0052CC] mx-auto mb-8" />
                    <p className="text-3xl font-black text-white mb-4 tracking-tighter uppercase">Vault-Level Security</p>
                    <div className="flex justify-center gap-4">
                       <span className="px-3 py-1 bg-white/10 text-[10px] font-black uppercase tracking-widest text-blue-300 border border-white/10 rounded">SOC 2 TYPE II</span>
                       <span className="px-3 py-1 bg-white/10 text-[10px] font-black uppercase tracking-widest text-blue-300 border border-white/10 rounded">GDPR</span>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white border-y border-slate-100 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <button onClick={onOpenContact} className="px-12 py-6 bg-[#002147] text-white rounded-sm font-bold text-xl hover:bg-[#0052CC] transition-all shadow-xl">
            Request Platform Briefing
          </button>
        </div>
      </section>
    </>
  );
};
