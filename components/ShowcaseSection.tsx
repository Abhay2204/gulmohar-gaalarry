import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import { SHOWCASE_ITEMS } from '../constants';

const ShowcaseSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  
  return (
    <section ref={containerRef} className="py-32 bg-white overflow-hidden relative">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-sand/30 rounded-full blur-[120px] opacity-40 pointer-events-none translate-x-1/2 -translate-y-1/2" />

      <div className="container mx-auto px-6 mb-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block px-3 py-1 rounded-full bg-brand-terra/10 text-brand-terra text-xs font-bold tracking-widest uppercase mb-4">
                E-Commerce Integration
            </span>
            <h2 className="text-5xl md:text-7xl font-display font-bold text-brand-brown leading-[1.1] mb-8">
              Showcase, Sell, <br />
              <span className="text-brand-taupe relative">
                & acquire arts
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-brand-terra" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="2" fill="none" />
                </svg>
              </span> <br />
              our marketplace.
            </h2>
            <p className="text-brand-taupe text-lg mb-10 max-w-md leading-relaxed">
              Dynamic community where artists and buyers seamlessly merge. Gulmohar brings together creators and enthusiasts.
            </p>
            <div className="flex items-center gap-4">
                <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-brand-brown text-brand-cream px-8 py-4 rounded-full font-medium hover:bg-brand-brown/90 transition-colors shadow-lg"
                >
                    Join for ₹1,499/m
                </motion.button>
                <motion.button 
                    whileHover={{ x: 5 }}
                    className="flex items-center text-brand-brown font-medium group px-4 py-2"
                >
                    Read more <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                </motion.button>
            </div>
          </motion.div>
          
          <div className="relative w-full h-[500px] flex items-center">
            {/* Draggable/Scrollable area simulation */}
            <motion.div 
                className="flex space-x-6 absolute left-0 cursor-grab active:cursor-grabbing pl-4 py-8"
                drag="x"
                dragConstraints={{ left: -600, right: 0 }}
                dragElastic={0.2}
                initial={{ x: 100, opacity: 0 }}
                animate={isInView ? { x: 0, opacity: 1 } : {}}
                transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                whileTap={{ cursor: "grabbing" }}
            >
                {SHOWCASE_ITEMS.map((item, i) => (
                    <motion.div 
                        key={item.id}
                        className="relative w-72 h-96 flex-shrink-0 rounded-3xl overflow-hidden shadow-2xl group bg-brand-cream"
                        whileHover={{ 
                            y: -20, 
                            rotate: i % 2 === 0 ? -2 : 2,
                            scale: 1.02,
                            transition: { type: 'spring', stiffness: 300 } 
                        }}
                    >
                        <img src={item.img} alt={item.author} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div className="absolute top-4 right-4 bg-brand-cream/80 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-brand-brown shadow-sm">
                            {item.author}
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-brand-brown/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                            <div className="flex justify-between items-center text-brand-cream">
                                <span className="font-medium font-display text-lg">Art Piece #{item.id}</span>
                                <div className="flex items-center gap-1 bg-brand-cream/20 backdrop-blur px-2 py-1 rounded-md">
                                    <span className="text-sm font-bold">4.9</span>
                                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
            
            {/* Fade visual hint on the right */}
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-brand-cream to-transparent pointer-events-none z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShowcaseSection;