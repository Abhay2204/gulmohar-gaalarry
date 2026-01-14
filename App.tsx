import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, User, Globe } from 'lucide-react';
import SkeletonLoader from './components/SkeletonLoader';
import HeroSection from './components/HeroSection';
import ShowcaseSection from './components/ShowcaseSection';
import FeatureGateway from './components/FeatureGateway';
import BentoGrid from './components/BentoGrid';
import Pricing from './components/Pricing';
import MarqueeSection from './components/MarqueeSection';
import { NAV_LINKS, LOGOS, AVATARS } from './constants';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setLoading(false);
      
      // CRITICAL: Trigger a window resize event shortly after loading completes
      // so Lenis recalculates the page height (since we switched from Skeleton to Content)
      setTimeout(() => {
        window.dispatchEvent(new Event('resize'));
        // Check if Lenis is available and call resize
        if (typeof window !== 'undefined' && (window as any).lenis) {
          (window as any).lenis.resize(); 
        }
      }, 100);
      
      // Second backup trigger for slower rendering devices
      setTimeout(() => {
        window.dispatchEvent(new Event('resize'));
      }, 500);

    }, 2200);

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="font-sans text-brand-brown bg-brand-cream min-h-screen selection:bg-brand-terra selection:text-white overflow-x-hidden">
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="skeleton"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <SkeletonLoader />
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Header */}
            <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-brand-cream/80 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'}`}>
              <div className="container mx-auto px-6 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-tr from-brand-brown to-brand-terra rounded-lg flex items-center justify-center text-white font-bold font-display">
                    G
                  </div>
                  <span className="text-xl font-bold font-display tracking-tight text-brand-brown">Gulmohar</span>
                </div>

                <nav className="hidden lg:flex items-center gap-8">
                  {NAV_LINKS.map((link) => (
                    <a key={link.label} href={link.href} className="text-sm font-medium text-brand-brown/70 hover:text-brand-brown transition-colors">
                      {link.label}
                    </a>
                  ))}
                </nav>

                <div className="flex items-center gap-4">
                  <button className="p-2 hover:bg-brand-sand/20 rounded-full transition-colors text-brand-brown"><User className="w-5 h-5" /></button>
                  <button className="p-2 hover:bg-brand-sand/20 rounded-full transition-colors text-brand-brown"><Globe className="w-5 h-5" /></button>
                  <button className="lg:hidden p-2 text-brand-brown" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    {isMenuOpen ? <X /> : <Menu />}
                  </button>
                </div>
              </div>

              {/* Mobile Menu */}
              {isMenuOpen && (
                <div className="absolute top-full left-0 w-full bg-brand-cream border-b border-brand-sand shadow-xl p-6 lg:hidden flex flex-col gap-4">
                  {NAV_LINKS.map((link) => (
                    <a 
                      key={link.label} 
                      href={link.href} 
                      className="text-lg font-medium text-brand-brown"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </header>

            <main className="min-h-screen">
              <HeroSection />
              
              <div className="py-8 bg-brand-cream">
                 <div className="container mx-auto px-6 mb-8">
                    <h3 className="text-2xl font-display font-bold text-brand-brown">Trusted by the best.</h3>
                    <p className="text-brand-taupe text-sm mt-2 max-w-lg">Our growth hackers are experts in the identifying and capitalizing on the most.</p>
                 </div>
                 <MarqueeSection items={LOGOS} type="logo" />
              </div>

              <ShowcaseSection />
              <FeatureGateway />
              
              <section className="py-24 bg-brand-brown text-brand-cream overflow-hidden relative">
                {/* Background Texture */}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D0B9A7_1px,transparent_1px)] [background-size:20px_20px]"></div>
                
                <div className="container mx-auto px-6 text-center mb-16 relative z-10">
                    <h2 className="text-5xl md:text-7xl font-display font-bold mb-6">You will find yourself <br/> among us</h2>
                    <p className="text-brand-sand max-w-xl mx-auto">Dive into a dynamic community where artists and buyers seamlessly merge.</p>
                </div>

                {/* Single Layer Infinite Loop - Clean */}
                <div className="relative w-full py-12">
                    {/* Fade gradients */}
                    <div className="absolute inset-y-0 left-0 w-32 md:w-64 bg-gradient-to-r from-brand-brown to-transparent z-20 pointer-events-none"></div>
                    <div className="absolute inset-y-0 right-0 w-32 md:w-64 bg-gradient-to-l from-brand-brown to-transparent z-20 pointer-events-none"></div>
                    
                    {/* Single Marquee Instance */}
                    <MarqueeSection items={AVATARS} type="avatar" baseVelocity={1.0} className="z-10" />
                </div>
              </section>

              <BentoGrid />
              <Pricing />
            </main>

            <footer className="bg-brand-cream py-12 border-t border-brand-sand/30">
                <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
                    <div className="mb-4 md:mb-0">
                        <span className="font-display font-bold text-xl text-brand-brown">Gulmohar</span>
                        <p className="text-brand-taupe text-sm mt-2">© 2024 All rights reserved.</p>
                    </div>
                    <div className="flex gap-6">
                        <a href="#" className="text-brand-taupe hover:text-brand-brown">Privacy</a>
                        <a href="#" className="text-brand-taupe hover:text-brand-brown">Terms</a>
                        <a href="#" className="text-brand-taupe hover:text-brand-brown">Sitemap</a>
                    </div>
                </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;