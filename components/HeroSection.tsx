import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, MoveRight, Star } from 'lucide-react';
import { HERO_CARDS } from '../constants';

const HeroSection: React.FC = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Softer spring for background elements (creates depth)
  const bgX = useSpring(x, { stiffness: 40, damping: 30 });
  const bgY = useSpring(y, { stiffness: 40, damping: 30 });
  
  // Sharper spring for foreground cards
  const cardX = useSpring(x, { stiffness: 60, damping: 20 });
  const cardY = useSpring(y, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const normalizedX = (e.clientX / window.innerWidth) * 2 - 1;
      const normalizedY = (e.clientY / window.innerHeight) * 2 - 1;
      x.set(normalizedX);
      y.set(normalizedY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [x, y]);

  // Background parallax transforms
  const orb1X = useTransform(bgX, [-1, 1], [-20, 20]);
  const orb1Y = useTransform(bgY, [-1, 1], [-20, 20]);
  const orb2X = useTransform(bgX, [-1, 1], [30, -30]);
  const orb2Y = useTransform(bgY, [-1, 1], [30, -30]);

  // Text Reveal Variants
  const wordVariants = {
    hidden: { y: '100%', opacity: 0, rotate: 5 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      rotate: 0,
      transition: { delay: 0.2 + i * 0.1, duration: 0.8, ease: [0.33, 1, 0.68, 1] }
    })
  };

  return (
    <section className="relative w-full flex flex-col items-center justify-center pt-32 pb-32 px-4 overflow-hidden min-h-screen bg-brand-cream">
      {/* Noise Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none z-0 mix-blend-multiply" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
      </div>
      
      {/* Large Background Watermark Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full select-none pointer-events-none z-0 overflow-hidden opacity-[0.08]">
        <div className="text-[20vw] font-display font-bold whitespace-nowrap text-brand-brown leading-none tracking-tighter text-center">
            GULMOHAR
        </div>
      </div>

      {/* Animated Background Orbs (Earthy Tones) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
         <motion.div 
            style={{ x: orb1X, y: orb1Y }}
            className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-brand-sand/40 rounded-full blur-[100px] animate-blob mix-blend-multiply" 
         />
         <motion.div 
            style={{ x: orb2X, y: orb2Y }}
            className="absolute bottom-[10%] right-[20%] w-[600px] h-[600px] bg-brand-clay/30 rounded-full blur-[120px] animate-blob animation-delay-2000 mix-blend-multiply" 
         />
         <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-terra/20 rounded-full blur-[100px] mix-blend-multiply" />
      </div>

      {/* Rotating Badge - Absolute Positioned */}
      <motion.div 
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute top-28 right-5 md:right-20 lg:right-32 hidden md:flex items-center justify-center z-10"
      >
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="relative w-32 h-32 flex items-center justify-center"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full">
                <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent" />
                <text fill="#714329" fontSize="12" fontWeight="bold" letterSpacing="2">
                    <textPath href="#circlePath" startOffset="0%">
                        CURATED ART • GULMOHAR • ORIGINAL •
                    </textPath>
                </text>
            </svg>
            <div className="absolute inset-0 m-auto w-10 h-10 bg-brand-terra rounded-full flex items-center justify-center text-white font-bold text-xs shadow-lg">
                EST
            </div>
          </motion.div>
      </motion.div>

      {/* Small floating detail left */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-40 left-10 hidden lg:flex flex-col gap-4 z-10"
      >
          <div className="flex flex-col gap-1 items-center">
             <Star className="w-4 h-4 text-brand-terra fill-brand-terra animate-pulse" />
             <Star className="w-3 h-3 text-brand-terra/60 fill-brand-terra/60" />
          </div>
          <span className="text-xs font-bold tracking-[0.3em] text-brand-brown/50 uppercase writing-mode-vertical">
              No. 001 — 2024
          </span>
          <div className="h-12 w-[1px] bg-brand-brown/20 mx-auto"></div>
      </motion.div>

      <div className="flex flex-col items-center z-10 relative">
        <div className="mb-4 overflow-hidden">
            <motion.div 
                initial={{ y: 20, opacity: 0 }} 
                animate={{ y: 0, opacity: 1 }} 
                transition={{ delay: 0.2, duration: 0.6 }}
                className="flex items-center gap-2 border border-brand-brown/20 px-4 py-1.5 rounded-full bg-white/30 backdrop-blur-sm"
            >
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs font-bold uppercase tracking-widest text-brand-brown">New Collection Live</span>
            </motion.div>
        </div>
        
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-semibold text-center text-brand-brown tracking-tighter leading-[0.9] max-w-6xl">
            <div className="overflow-hidden mask-text px-2">
                <motion.span custom={0} variants={wordVariants} initial="hidden" animate="visible" className="block origin-bottom-left">
                    A place to display
                </motion.span>
            </div>
            <div className="overflow-hidden mask-text flex flex-wrap items-center justify-center gap-x-4 px-2">
                <motion.span custom={1} variants={wordVariants} initial="hidden" animate="visible" className="block origin-bottom-left">
                    your
                </motion.span>
                <div className="relative inline-block">
                    <motion.span custom={2} variants={wordVariants} initial="hidden" animate="visible" className="block text-brand-terra italic font-serif px-2 relative z-10">
                        masterpiece.
                    </motion.span>
                    <motion.div 
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: 0.8, duration: 0.8, ease: "circOut" }}
                        className="absolute bottom-2 left-0 right-0 h-4 bg-brand-sand/40 -z-0 origin-left -rotate-2"
                    />
                </div>
            </div>
        </h1>
      </div>

      <div className="relative h-[400px] md:h-[500px] w-full max-w-5xl mt-16 flex justify-center items-center perspective-[2000px]">
        {HERO_CARDS.map((card, index) => {
           const centerIndex = Math.floor(HERO_CARDS.length / 2);
           const offset = index - centerIndex;
           const absOffset = Math.abs(offset);
           
           // Enhanced 3D transforms
           const rotateX = useTransform(cardY, [-1, 1], [8, -8]);
           const rotateY = useTransform(cardX, [-1, 1], [-8, 8]);
           const moveX = useTransform(cardX, [-1, 1], [offset * 15, offset * -15]);
           const moveY = useTransform(cardY, [-1, 1], [absOffset * 5, absOffset * -5]);

           return (
            <motion.div
              key={card.id}
              initial={{ rotate: 0, y: 300, opacity: 0, scale: 0.5 }}
              animate={{ 
                rotate: card.rotate, 
                y: absOffset * 25, 
                x: offset * 60,
                opacity: 1,
                scale: 1 - (absOffset * 0.05),
              }}
              style={{
                rotateX: rotateX,
                rotateY: rotateY,
                translateX: moveX,
                translateY: moveY,
                zIndex: HERO_CARDS.length - absOffset,
              }}
              transition={{ 
                type: "spring",
                stiffness: 100,
                damping: 20,
                delay: 0.4 + (Math.abs(offset) * 0.1) 
              }}
              whileHover={{ 
                y: -100, 
                scale: 1.2,
                zIndex: 100,
                rotate: 0,
                transition: { duration: 0.4, ease: "easeOut" }
              }}
              className="absolute w-56 h-80 md:w-72 md:h-96 rounded-2xl shadow-[0_20px_50px_rgba(113,67,41,0.2)] border-[8px] border-brand-cream overflow-hidden cursor-pointer origin-bottom transform-gpu bg-white group"
            >
              <motion.img 
                src={card.img} 
                alt={card.title} 
                className="w-full h-full object-cover sepia-[0.2] group-hover:sepia-0 transition-all duration-500"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.5 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-brown/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-6 left-6 text-brand-cream font-display font-bold text-2xl opacity-0 hover:opacity-100 transition-opacity z-10 translate-y-4 group-hover:translate-y-0 duration-300">
                {card.title}
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="mt-12 text-center max-w-xl flex flex-col items-center z-20"
      >
        <p className="text-lg text-brand-taupe mb-8 leading-relaxed font-medium">
          Artists can display their masterpieces, and buyers can discover and connect in a dynamic ecosystem.
        </p>
        <div className="flex items-center gap-6">
            <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-brand-brown text-brand-cream px-10 py-4 rounded-full font-bold shadow-xl hover:bg-brand-brown/90 transition-all duration-300 relative overflow-hidden group"
            >
                <span className="relative z-10">Join for ₹799/m</span>
                <div className="absolute inset-0 bg-gradient-to-r from-brand-terra to-brand-clay opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.button>
            <motion.button 
                whileHover={{ x: 5 }}
                className="text-brand-brown font-bold hover:underline flex items-center gap-2 group"
            >
                Read more 
                <span className="bg-brand-brown text-brand-cream rounded-full w-8 h-8 flex items-center justify-center group-hover:bg-brand-terra transition-colors duration-300">
                    <MoveRight className="w-4 h-4" />
                </span>
            </motion.button>
        </div>
      </motion.div>
      
      {/* Scroll Indicator */}
      <motion.div 
         initial={{ opacity: 0, y: -20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ delay: 2, duration: 1 }}
         className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
         <span className="text-[10px] uppercase tracking-widest text-brand-brown/40">Scroll</span>
         <motion.div 
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-px h-12 bg-gradient-to-b from-brand-brown/40 to-transparent"
         />
      </motion.div>
    </section>
  );
};

export default HeroSection;