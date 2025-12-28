
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { SolutionsView } from './components/SolutionsView';
import { PlatformView } from './components/PlatformView';
import { CompanyView } from './components/CompanyView';
import { CareersView } from './components/CareersView';
import { Footer } from './components/Footer';
import { ContactModal } from './components/ContactModal';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'solutions' | 'platform' | 'company' | 'careers'>('home');
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    window.scrollTo(0, 0); // Scroll to top on view change
    return () => window.removeEventListener('scroll', handleScroll);
  }, [view]);

  return (
    <div className="min-h-screen bg-[#fcfcfd] text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      <Navbar 
        scrolled={scrolled} 
        currentView={view}
        setView={setView}
        onOpenContact={() => setIsContactOpen(true)} 
      />
      
      <main>
        {view === 'home' && (
          <HomeView onOpenContact={() => setIsContactOpen(true)} />
        )}
        {view === 'solutions' && (
          <SolutionsView onOpenContact={() => setIsContactOpen(true)} />
        )}
        {view === 'platform' && (
          <PlatformView onOpenContact={() => setIsContactOpen(true)} />
        )}
        {view === 'company' && (
          <CompanyView onOpenContact={() => setIsContactOpen(true)} />
        )}
        {view === 'careers' && (
          <CareersView onOpenContact={() => setIsContactOpen(true)} />
        )}
      </main>

      <Footer setView={setView} />

      {isContactOpen && (
        <ContactModal onClose={() => setIsContactOpen(false)} />
      )}
    </div>
  );
};

export default App;
