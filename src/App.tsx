import { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Projects from './components/Projects';
import Services from './components/Services';
import TechStack from './components/TechStack';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { ChevronUp } from 'lucide-react';

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="relative min-h-screen bg-[#0A0A0F] text-gray-100 overflow-x-hidden selection:bg-brand-blue/30 selection:text-white">
      {/* Immersive radial background glows */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-30%] left-[-20%] w-[60%]" style={{ aspectRatio: '1/1', background: 'radial-gradient(circle, rgba(79, 142, 247, 0.04) 0%, transparent 70%)' }} />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%]" style={{ aspectRatio: '1/1', background: 'radial-gradient(circle, rgba(139, 92, 246, 0.05) 0%, transparent 70%)' }} />
      </div>

      {/* Main Sections */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        
        <main className="flex-grow">
          <Hero />
          <Stats />
          <Projects />
          <Services />
          <TechStack />
          <Process />
          <Testimonials />
          <Contact />
        </main>

        <Footer />
      </div>

      {/* Smooth scroll-to-top luxury button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-brand-blue/15 hover:bg-brand-blue text-white border border-brand-blue/30 hover:border-brand-blue shadow-[0_10px_25px_rgba(79,142,247,0.3)] hover:-translate-y-1 transition-all duration-300 cursor-pointer"
          aria-label="Scroll to top"
          id="scroll-to-top-btn"
        >
          <ChevronUp size={18} />
        </button>
      )}
    </div>
  );
}
