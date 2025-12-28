
import React, { useState } from 'react';
import { X, Send, CheckCircle2, Phone, Mail } from 'lucide-react';

interface ContactModalProps {
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ onClose }) => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(onClose, 2000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity animate-in fade-in" 
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-4xl bg-white rounded-xl shadow-2xl overflow-hidden animate-in zoom-in slide-in-from-bottom-4 duration-400 grid md:grid-cols-12">
        <div className="md:col-span-4 bg-[#002147] p-8 md:p-12 text-white flex flex-col justify-between">
           <div>
              <h2 className="text-3xl font-bold mb-4">Inquiry.</h2>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">
                Connect with our partnership team to explore how Nablon AI can optimize your organization's technical trajectory.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded bg-white/5 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-[#0052CC]" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Email</p>
                    <p className="text-sm font-bold">solutions@nablon.ai</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded bg-white/5 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-[#0052CC]" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Global Head Office</p>
                    <p className="text-sm font-bold">+1 (212) 555-0198</p>
                  </div>
                </div>
              </div>
           </div>
           
           <div className="pt-12 border-t border-white/10">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Security Note</p>
              <p className="text-[9px] text-slate-400">All communications are end-to-end encrypted and handled in compliance with GDPR and CCPA standards.</p>
           </div>
        </div>

        <div className="md:col-span-8 p-8 md:p-12">
          <button 
            onClick={onClose}
            className="absolute top-8 right-8 text-slate-400 hover:text-slate-900 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          {submitted ? (
            <div className="flex flex-col items-center justify-center h-full text-center animate-in zoom-in duration-500">
              <div className="w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center mb-6">
                <CheckCircle2 className="w-12 h-12 text-[#0052CC]" />
              </div>
              <h2 className="text-3xl font-bold text-[#002147] mb-4">Request Received.</h2>
              <p className="text-slate-500 max-w-sm">
                A senior strategist will contact you shortly to schedule an initial consultation.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Full Name</label>
                  <input 
                    required 
                    type="text" 
                    placeholder="e.g. John Doe" 
                    className="w-full bg-slate-50 border border-slate-200 rounded py-3 px-4 focus:outline-none focus:border-[#0052CC] transition-colors text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Corporate Email</label>
                  <input 
                    required 
                    type="email" 
                    placeholder="john@company.com" 
                    className="w-full bg-slate-50 border border-slate-200 rounded py-3 px-4 focus:outline-none focus:border-[#0052CC] transition-colors text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Area of Interest</label>
                <select className="w-full bg-slate-50 border border-slate-200 rounded py-3 px-4 focus:outline-none focus:border-[#0052CC] transition-colors appearance-none text-sm font-bold text-[#002147]">
                  <option>Strategic Advisory</option>
                  <option>Engineering & Deployment</option>
                  <option>Research Collaboration</option>
                  <option>Audit & Optimization</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Message</label>
                <textarea 
                  required 
                  rows={4} 
                  placeholder="Describe your current technical challenge..." 
                  className="w-full bg-slate-50 border border-slate-200 rounded py-3 px-4 focus:outline-none focus:border-[#0052CC] transition-colors resize-none text-sm"
                />
              </div>

              <button 
                type="submit" 
                className="w-full py-4 bg-[#002147] text-white rounded font-bold text-sm hover:bg-[#0052CC] transition-all flex items-center justify-center gap-3 shadow-lg"
              >
                Submit Inquiry
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
