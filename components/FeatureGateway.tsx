import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight, Play } from 'lucide-react';

const FeatureGateway: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Parallax for main image
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1, 1.15]);
  const y = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  
  // Text Reveal Mask
  const reveal = {
    hidden: { y: "100%" },
    visible: { y: 0, transition: { duration: 0.8, ease: [0.33, 1, 0.68, 1] } }
  };

  return (
    <section ref={containerRef} className="py-40 px-4 md:px-8 bg-brand-cream overflow-hidden">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
                <motion.span 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-xs font-bold tracking-[0.2em] text-brand-taupe uppercase mb-6 block"
                >
                    CLASS BY BEATHA C. PHELAN
                </motion.span>
                <h2 className="text-6xl md:text-8xl font-display font-bold text-brand-brown leading-none">
                    <div className="overflow-hidden mask-text"><motion.div variants={reveal} initial="hidden" whileInView="visible">Gateway to</motion.div></div>
                    <div className="overflow-hidden mask-text"><motion.div variants={reveal} initial="hidden" whileInView="visible" transition={{delay: 0.1}}>artist people.</motion.div></div>
                </h2>
            </div>
            <div className="flex gap-4 mt-8 md:mt-0">
                <button 
                    onClick={() => {/* TODO: Implement navigation logic */}}
                    className="w-16 h-16 rounded-full border border-brand-sand flex items-center justify-center hover:bg-brand-brown hover:text-brand-cream transition-all duration-300 hover:scale-110 group text-brand-brown"
                    aria-label="Previous"
                >
                    <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
                </button>
                <button 
                    onClick={() => {/* TODO: Implement navigation logic */}}
                    className="w-16 h-16 rounded-full border border-brand-sand flex items-center justify-center hover:bg-brand-brown hover:text-brand-cream transition-all duration-300 hover:scale-110 group text-brand-brown"
                    aria-label="Next"
                >
                    <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </button>
            </div>
        </div>

        <div className="relative w-full h-[60vh] md:h-[85vh] rounded-[3rem] overflow-hidden group shadow-2xl">
            {/* Parallax Image Container */}
            <motion.div style={{ scale, y }} className="absolute inset-0 w-full h-[120%] -top-[10%]">
                 <img 
                    src="https://picsum.photos/id/338/1920/1080" 
                    alt="Artist Feature" 
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-brand-brown/20 group-hover:bg-brand-brown/10 transition-colors duration-700" />
            </motion.div>
            
            <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="absolute top-12 right-12"
            >
                <div className="bg-brand-cream/10 backdrop-blur-xl border border-brand-cream/20 text-white px-6 py-2 rounded-full font-medium flex items-center gap-2 shadow-lg">
                    <div className="w-2 h-2 rounded-full bg-brand-terra animate-pulse shadow-[0_0_10px_#B08463]" />
                    @reatha
                </div>
            </motion.div>

            <motion.div 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
                className="absolute bottom-12 left-12 md:bottom-20 md:left-20"
            >
                 <button className="flex items-center gap-5 bg-brand-cream/95 backdrop-blur-md text-brand-brown px-10 py-5 rounded-full font-bold hover:bg-brand-terra hover:text-white transition-all duration-300 shadow-2xl group-hover:scale-105">
                    <div className="w-10 h-10 rounded-full bg-brand-brown text-brand-cream flex items-center justify-center group-hover:bg-white group-hover:text-brand-terra transition-colors">
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                    </div>
                    <span className="text-lg">Watch Masterclass</span>
                 </button>
            </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FeatureGateway;