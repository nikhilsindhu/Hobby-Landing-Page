
import React from 'react';
import { Linkedin, Twitter, ArrowUpRight } from 'lucide-react';
import { Logo } from './Logo';

interface FooterProps {
  setView: (view: 'home' | 'solutions' | 'platform' | 'company' | 'careers') => void;
}

export const Footer: React.FC<FooterProps> = ({ setView }) => {
  return (
    <footer className="bg-white pt-24 pb-12 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-12 gap-16 mb-24">
          <div className="md:col-span-4">
            <Logo 
              onClick={() => setView('home')} 
              className="mb-8"
              size={36}
            />
            <p className="text-slate-500 text-lg leading-relaxed mb-6 font-medium">
              Delivering 10x outcomes through Agentic AI
            </p>
            <div className="inline-block px-3 py-1 bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] rounded">
              MBB + FDE + Frontier AI
            </div>
            <div className="flex gap-4 mt-8">
              <a href="#" className="w-10 h-10 rounded bg-[#002147] text-white flex items-center justify-center hover:bg-[#0052CC] transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded border border-slate-100 text-[#002147] flex items-center justify-center hover:bg-[#002147] hover:text-white transition-all">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-400 mb-8">Solutions</h4>
            <ul className="space-y-4 text-sm font-bold text-[#002147]">
              {['Agentic AI', 'Workflow Transformation', 'Production Deployment', 'FDE Consulting'].map((item) => (
                <li key={item}><a href="#" onClick={(e) => {e.preventDefault(); setView('solutions');}} className="hover:text-[#0052CC] transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-400 mb-8">Platform</h4>
            <ul className="space-y-4 text-sm font-bold text-[#002147]">
              {['Architecture', 'Security', 'Integrations', 'Orchestration'].map((item) => (
                <li key={item}><a href="#" onClick={(e) => {e.preventDefault(); setView('platform');}} className="hover:text-[#0052CC] transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-400 mb-8">Company</h4>
            <ul className="space-y-4 text-sm font-bold text-[#002147] mb-12">
              {['About Us', 'Case Studies', 'Careers', 'Contact'].map((item) => (
                <li key={item}>
                  <a 
                    href="#" 
                    onClick={(e) => {
                      e.preventDefault(); 
                      if (item === 'About Us') setView('company');
                      if (item === 'Careers') setView('careers');
                    }} 
                    className="hover:text-[#0052CC] transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
            <div className="p-4 bg-slate-50 rounded-lg flex items-center justify-between group cursor-pointer hover:bg-blue-50 transition-colors">
               <span className="text-xs font-black uppercase tracking-widest text-slate-400 group-hover:text-[#0052CC]">F500 Trusted Partner</span>
               <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-[#0052CC]" />
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-10 border-t border-slate-100 text-[10px] font-black uppercase tracking-[0.1em] text-slate-400">
          <p>© 2025 NAB LON. BUILDING THE FUTURE OF ENTERPRISE AI.</p>
          <div className="flex gap-8">
            <span>Backed by tier-1 VCs • F500 Trusted</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
