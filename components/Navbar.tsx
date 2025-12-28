
import React from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';

interface NavbarProps {
  scrolled: boolean;
  currentView: 'home' | 'solutions' | 'platform' | 'company' | 'careers';
  setView: (view: 'home' | 'solutions' | 'platform' | 'company' | 'careers') => void;
  onOpenContact: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ scrolled, currentView, setView, onOpenContact }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const navLinks = [
    { name: 'SOLUTIONS', id: 'solutions' },
    { name: 'PLATFORM', id: 'platform' },
    { name: 'COMPANY', id: 'company' },
    { name: 'CAREERS', id: 'careers' },
  ];

  const handleNavClick = (id: string) => {
    setView(id as any);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-md border-b border-slate-100 py-3 shadow-sm' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <Logo 
          onClick={() => setView('home')} 
          size={scrolled ? 28 : 34}
        />

        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <button 
              key={link.name} 
              onClick={() => handleNavClick(link.id)}
              className={`text-[11px] font-black tracking-[0.2em] transition-colors ${
                (link.id === currentView)
                ? 'text-[#0052CC]' : 'text-slate-500 hover:text-[#0052CC]'
              }`}
            >
              {link.name}
            </button>
          ))}
        </div>

        <button 
          onClick={onOpenContact}
          className="hidden md:flex items-center gap-2 px-6 py-2.5 bg-[#002147] text-white rounded-full font-bold text-xs tracking-widest hover:bg-[#0052CC] transition-all active:scale-95 uppercase"
        >
          GET STARTED
        </button>

        <button 
          className="lg:hidden text-slate-900"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-[60px] bg-white z-40 lg:hidden p-8 flex flex-col gap-8 animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <button 
              key={link.name} 
              onClick={() => handleNavClick(link.id)}
              className="text-left text-xl font-bold border-b border-slate-100 pb-4 text-[#002147]"
            >
              {link.name}
            </button>
          ))}
          <button 
            onClick={() => {
              onOpenContact();
              setIsMobileMenuOpen(false);
            }}
            className="flex items-center justify-center gap-2 px-6 py-4 bg-[#002147] text-white rounded font-bold text-lg"
          >
            GET STARTED
          </button>
        </div>
      )}
    </nav>
  );
};
