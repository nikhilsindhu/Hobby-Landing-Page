
import React, { useEffect, useState } from 'react';
import { Github, Database, MessageSquare, BarChart3, ShieldCheck, Zap, Globe, Target } from 'lucide-react';

export const IntelligenceFlow: React.FC = () => {
  const [activePulse, setActivePulse] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActivePulse((prev) => (prev + 1) % 4);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const sources = [
    { icon: <Github className="w-5 h-5" />, label: "DEV", color: "text-slate-600", delay: "0s" },
    { icon: <Database className="w-5 h-5" />, label: "DATA", color: "text-blue-500", delay: "0.5s" },
    { icon: <MessageSquare className="w-5 h-5" />, label: "CRM", color: "text-indigo-500", delay: "1s" },
    { icon: <Globe className="w-5 h-5" />, label: "WEB", color: "text-emerald-500", delay: "1.5s" },
  ];

  const outcomes = [
    { icon: <BarChart3 className="w-5 h-5" />, label: "REVENUE", color: "text-blue-600" },
    { icon: <ShieldCheck className="w-5 h-5" />, label: "SECURITY", color: "text-emerald-600" },
    { icon: <Zap className="w-5 h-5" />, label: "EFFICIENCY", color: "text-orange-500" },
  ];

  return (
    <div className="relative w-full h-[500px] flex items-center justify-center overflow-visible">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(#002147 1px, transparent 1px), linear-gradient(90deg, #002147 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
      </div>

      {/* Connection Lines (SVG) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#0052CC" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0.2" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        
        {/* Left to Hub lines */}
        {[140, 220, 300, 380].map((y, i) => (
          <path 
            key={`left-${i}`}
            d={`M 100 ${y} Q 200 ${y} 250 250`} 
            stroke="url(#lineGrad)" 
            strokeWidth="1.5" 
            fill="none" 
            className="animate-pulse"
            style={{ animationDelay: `${i * 0.5}s` }}
          />
        ))}

        {/* Hub to Right lines */}
        {[180, 250, 320].map((y, i) => (
          <path 
            key={`right-${i}`}
            d={`M 350 250 Q 400 ${y} 500 ${y}`} 
            stroke="url(#lineGrad)" 
            strokeWidth="1.5" 
            fill="none"
            className="animate-pulse"
            style={{ animationDelay: `${i * 0.7}s` }}
          />
        ))}
      </svg>

      {/* Sources (Left) */}
      <div className="absolute left-4 space-y-12">
        {sources.map((s, i) => (
          <div key={i} className="flex items-center gap-3 animate-fade-in" style={{ animationDelay: s.delay }}>
            <div className={`p-3 bg-white shadow-lg border border-slate-100 rounded-lg ${s.color} hover:scale-110 transition-transform cursor-pointer group`}>
              {s.icon}
              <div className="absolute left-full ml-2 px-2 py-1 bg-[#002147] text-white text-[8px] font-black tracking-widest rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap uppercase">
                {s.label}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Central Hub (Nablon Magic Node) */}
      <div className="relative z-10">
        <div className="w-32 h-32 bg-white rounded-2xl shadow-[0_32px_64px_-16px_rgba(0,33,71,0.2)] border border-slate-100 flex items-center justify-center group">
          <div className="grid grid-cols-3 gap-2">
            {[...Array(9)].map((_, i) => (
              <div 
                key={i} 
                className={`w-2 h-2 rounded-full transition-all duration-500 ${
                  activePulse === (i % 4) ? 'bg-[#0052CC] scale-125 shadow-[0_0_8px_#0052CC]' : 'bg-slate-200'
                }`}
              />
            ))}
          </div>
          {/* Decorative Ring */}
          <div className="absolute inset-0 border-2 border-dashed border-blue-100 rounded-2xl animate-[spin_20s_linear_infinite] opacity-50"></div>
        </div>
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
          <span className="text-[10px] font-black text-[#002147] tracking-[0.3em] uppercase bg-blue-50 px-3 py-1 rounded-full">Intelligence Hub</span>
        </div>
      </div>

      {/* Outcomes (Right) */}
      <div className="absolute right-4 space-y-16">
        {outcomes.map((o, i) => (
          <div key={i} className="flex items-center gap-4 justify-end">
            <div className="text-right hidden sm:block">
              <p className="text-[10px] font-black text-[#002147] tracking-widest mb-1">{o.label}</p>
              <p className="text-[10px] text-emerald-500 font-bold">SUCCESSFUL</p>
            </div>
            <div className={`p-4 bg-white shadow-2xl border border-slate-100 rounded-full ${o.color} animate-bounce-slow`} style={{ animationDelay: `${i * 1.2}s` }}>
              {o.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Floating Success Particle */}
      <div className="absolute w-1.5 h-1.5 bg-emerald-400 rounded-full blur-[1px] animate-[ping_3s_linear_infinite]" style={{ top: '250px', left: '350px' }}></div>
    </div>
  );
};
