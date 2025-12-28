
import React, { useState } from 'react';
import { ArrowRight, Stars, Users, TrendingUp, Target, Zap, BarChart3, ShieldHalf, Upload, CheckCircle2 } from 'lucide-react';

interface CareersViewProps {
  onOpenContact: () => void;
}

export const CareersView: React.FC<CareersViewProps> = ({ onOpenContact }) => {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const benefits = [
    { title: 'Shape the Future', desc: "Work on cutting-edge AI that's actually in production, not research papers.", icon: Stars },
    { title: 'Elite Team', desc: "Learn from top-tier consultants and AI engineers who've built at scale.", icon: Users },
    { title: 'Rapid Growth', desc: "Join early and grow with us. Equity that matters.", icon: TrendingUp },
    { title: 'Real Impact', desc: "See your work transform F500 companies, not disappear into pilots.", icon: Target },
  ];

  const positions = [
    { title: 'Senior AI Engineer', location: 'Remote / SF', type: 'Full-time', level: 'Senior' },
    { title: 'Solutions Architect (Consulting Background)', location: 'Remote / NYC', type: 'Full-time', level: 'Senior' },
    { title: 'ML Ops Engineer', location: 'Remote', type: 'Full-time', level: 'Mid-Senior' },
    { title: 'Product Manager - Platform', location: 'SF / NYC', type: 'Full-time', level: 'Senior' },
    { title: 'Enterprise Sales Lead', location: 'NYC / SF', type: 'Full-time', level: 'Senior' },
  ];

  const culture = [
    { title: 'Ship Fast', desc: 'We deploy to production in weeks, not quarters. Velocity is our competitive advantage.', icon: Zap },
    { title: 'Outcomes First', desc: 'We measure impact in business results, not features shipped. Every line of code drives ROI.', icon: BarChart3 },
    { title: 'Radical Collaboration', desc: 'High trust, high autonomy. We solve complex problems together with consultants, engineers, and clients.', icon: ShieldHalf },
  ];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <>
      <section className="relative pt-48 pb-32 bg-[#fcfcfd]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <p className="text-[#0052CC] font-black tracking-[0.3em] uppercase text-xs mb-6">Join the Agentic Era</p>
          <h1 className="text-6xl md:text-8xl font-black leading-[0.95] tracking-tighter mb-12 text-[#002147]">
            Build the Future of <br />
            <span className="text-[#0052CC]">Enterprise AI</span>
          </h1>
          <p className="text-2xl text-slate-500 max-w-3xl mx-auto leading-relaxed">
            Join a team of elite consultants and AI engineers reshaping how F500 companies work.
          </p>
        </div>
      </section>

      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="mb-20 text-center md:text-left">
            <h2 className="text-4xl font-black text-[#002147] tracking-tight border-l-4 border-[#0052CC] pl-6 uppercase">Why Nablon?</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((b, i) => (
              <div key={i} className="p-8 bg-[#fcfcfd] border border-slate-100 rounded-lg group hover:bg-white hover:shadow-2xl transition-all duration-500">
                <div className="w-12 h-12 bg-blue-50 flex items-center justify-center mb-8 rounded group-hover:bg-[#002147] transition-colors">
                  <b.icon className="w-6 h-6 text-[#0052CC] group-hover:text-white" />
                </div>
                <h3 className="text-xl font-black text-[#002147] mb-4 tracking-tight">{b.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="mb-20">
            <h2 className="text-4xl font-black text-[#002147] tracking-tighter uppercase border-l-4 border-[#0052CC] pl-6">Open Positions</h2>
          </div>
          <div className="space-y-4">
            {positions.map((p, i) => (
              <div key={i} className="bg-white p-8 border border-slate-100 rounded-lg flex flex-col md:flex-row md:items-center justify-between gap-6 group cursor-pointer hover:shadow-xl hover:scale-[1.01] transition-all duration-300">
                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-[#002147] tracking-tight group-hover:text-[#0052CC] transition-colors">{p.title}</h3>
                  <div className="flex flex-wrap gap-4 text-xs font-black uppercase tracking-widest text-slate-400">
                    <span>{p.location}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-300 self-center"></span>
                    <span>{p.type}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-300 self-center"></span>
                    <span>{p.level}</span>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center group-hover:bg-[#002147] group-hover:text-white transition-all">
                  <ArrowRight className="w-6 h-6" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-20">
          <div>
            <p className="text-[#0052CC] font-black tracking-[0.3em] uppercase text-xs mb-6">Apply Now</p>
            <h2 className="text-5xl font-black text-[#002147] tracking-tighter mb-8 leading-tight">
              Join us in building the agentic enterprise.
            </h2>
            <p className="text-xl text-slate-500 mb-12 max-w-lg">
              Submit your application and help us redefine the limits of production AI for the world's most critical organizations.
            </p>
            
            <div className="space-y-12">
              <div className="p-8 bg-blue-50/50 rounded-xl border border-blue-100">
                <h3 className="text-sm font-black text-[#002147] uppercase tracking-widest mb-6">Our Culture</h3>
                <div className="space-y-8">
                  {culture.map((c, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-10 h-10 bg-white rounded flex items-center justify-center flex-shrink-0 shadow-sm">
                        <c.icon className="w-5 h-5 text-[#0052CC]" />
                      </div>
                      <div>
                        <h4 className="font-bold text-[#002147] mb-1">{c.title}</h4>
                        <p className="text-xs text-slate-500 leading-relaxed">{c.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#fcfcfd] border border-slate-100 p-8 md:p-12 rounded-xl shadow-soft">
            {formSubmitted ? (
              <div className="text-center py-20 animate-in zoom-in duration-500">
                <div className="w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center mx-auto mb-8">
                  <CheckCircle2 className="w-12 h-12 text-[#0052CC]" />
                </div>
                <h2 className="text-3xl font-black text-[#002147] mb-4">Application Received.</h2>
                <p className="text-slate-500">We will review your profile and get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Full Name *</label>
                  <input required type="text" placeholder="John Doe" className="w-full bg-white border border-slate-200 rounded py-3 px-4 focus:outline-none focus:border-[#0052CC] text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Email *</label>
                  <input required type="email" placeholder="john@example.com" className="w-full bg-white border border-slate-200 rounded py-3 px-4 focus:outline-none focus:border-[#0052CC] text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Position *</label>
                  <select required className="w-full bg-white border border-slate-200 rounded py-3 px-4 focus:outline-none focus:border-[#0052CC] text-sm font-bold text-[#002147]">
                    <option value="">Select a position</option>
                    {positions.map(p => <option key={p.title} value={p.title}>{p.title}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">LinkedIn Profile</label>
                  <input type="url" placeholder="https://linkedin.com/in/yourprofile" className="w-full bg-white border border-slate-200 rounded py-3 px-4 focus:outline-none focus:border-[#0052CC] text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Resume/CV *</label>
                  <div className="border-2 border-dashed border-slate-200 rounded-lg p-8 text-center cursor-pointer hover:border-[#0052CC] transition-colors bg-white group">
                    <Upload className="w-8 h-8 text-slate-300 mx-auto mb-2 group-hover:text-[#0052CC]" />
                    <p className="text-xs font-bold text-slate-500">Click to upload or drag and drop</p>
                    <p className="text-[9px] text-slate-400 mt-1 uppercase tracking-widest font-black">PDF, DOC, or DOCX (Max 5MB)</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Why Nablon? *</label>
                  <textarea required rows={4} placeholder="Tell us why you want to join Nablon and what makes you a great fit..." className="w-full bg-white border border-slate-200 rounded py-3 px-4 focus:outline-none focus:border-[#0052CC] text-sm resize-none" />
                </div>
                <button type="submit" className="w-full py-5 bg-[#002147] text-white rounded font-bold text-sm hover:bg-[#0052CC] transition-all shadow-lg flex items-center justify-center gap-3">
                  Submit Application
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
};
