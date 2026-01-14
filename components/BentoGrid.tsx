import React, { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { PlayCircle, ArrowUpRight, ArrowRight } from 'lucide-react';
import { BENTO_ITEMS } from '../constants';

const SpotlightCard: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
  
    function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
      const { left, top } = currentTarget.getBoundingClientRect();
      mouseX.set(clientX - left);
      mouseY.set(clientY - top);
    }
  
    return (
      <div
        className={`relative overflow-hidden group ${className}`}
        onMouseMove={handleMouseMove}
      >
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
          style={{
            background: useMotionTemplate`
              radial-gradient(
                650px circle at ${mouseX}px ${mouseY}px,
                rgba(208, 185, 167, 0.3),
                transparent 80%
              )
            `,
          }}
        />
        {children}
      </div>
    );
};

const BentoGrid: React.FC = () => {
  return (
    <section className="py-32 px-4 bg-brand-cream">
      <div className="container mx-auto">
        <div className="text-center mb-20">
            <motion.span 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-xs font-bold tracking-[0.2em] text-brand-terra uppercase mb-4 block"
            >
                YOUR STORY TELLING
            </motion.span>
            <h2 className="text-5xl md:text-7xl font-display font-bold text-brand-brown overflow-hidden">
                <motion.div
                    initial={{ y: "100%" }}
                    whileInView={{ y: 0 }}
                    transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
                >
                    Every piece of art
                </motion.div>
                <motion.div
                    initial={{ y: "100%" }}
                    whileInView={{ y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1, ease: [0.33, 1, 0.68, 1] }}
                >
                    tells a story
                </motion.div>
            </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[340px]">
            {/* Large Card */}
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ margin: "-50px" }}
                transition={{ duration: 0.6 }}
                className="md:col-span-7"
            >
                <SpotlightCard className="h-full bg-white rounded-[2.5rem] p-10 relative flex flex-col justify-end shadow-sm hover:shadow-2xl transition-all duration-500 border border-brand-sand/30">
                    <motion.div 
                        whileHover={{ scale: 1.1 }}
                        className="absolute top-10 left-10 flex items-center gap-3 bg-white/90 backdrop-blur-md px-5 py-3 rounded-full cursor-pointer hover:bg-brand-brown hover:text-white transition-colors z-20 shadow-lg"
                    >
                        <PlayCircle className="w-5 h-5" />
                        <span className="font-semibold text-sm">Play Video</span>
                    </motion.div>

                    <div className="relative z-10 max-w-md">
                        <div className="w-14 h-14 rounded-full bg-brand-clay mb-6 flex items-center justify-center text-white font-bold text-xl shadow-lg border-4 border-white">@</div>
                        <h3 className="text-4xl font-display font-bold mb-4 leading-tight text-brand-brown">Connect, Create, Commerce</h3>
                        <p className="text-brand-taupe mb-8 font-medium text-lg">Offering buyers a chance to own a piece of that narrative...</p>
                        <button className="px-8 py-3 border border-brand-sand rounded-full text-sm font-bold text-brand-brown hover:bg-brand-brown hover:border-brand-brown hover:text-white transition-colors bg-white/50 backdrop-blur-sm">
                            How it works?
                        </button>
                    </div>
                    <div className="absolute top-0 right-0 w-[65%] h-full">
                        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-white/20 to-white z-10" />
                        <motion.img 
                            src={BENTO_ITEMS[0].img} 
                            alt="" 
                            className="w-full h-full object-cover opacity-80"
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.7 }}
                        />
                    </div>
                </SpotlightCard>
            </motion.div>

            {/* Tall Card */}
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ margin: "-50px" }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="md:col-span-5"
            >
                <SpotlightCard className="h-full bg-brand-terra rounded-[2.5rem] p-10 relative text-white flex flex-col justify-between shadow-xl overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-brand-terra/80 to-brand-brown/90 z-10 pointer-events-none" />
                    <motion.img 
                        src={BENTO_ITEMS[1].img} 
                        alt="" 
                        className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60" 
                        whileHover={{ scale: 1.15, rotate: 2 }}
                        transition={{ duration: 0.8 }}
                    />
                    
                    <div className="relative z-20 flex justify-end">
                        <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-brand-terra transition-all duration-300 group-hover:scale-110">
                            <ArrowUpRight className="w-6 h-6" />
                        </div>
                    </div>
                    <div className="relative z-20">
                        <h3 className="text-3xl font-display font-bold mb-4">Where Art Breathes Commerce</h3>
                        <p className="text-brand-sand mb-6 font-light text-lg">Artistic spirit with commercial viability providing a platform.</p>
                        <button className="text-white flex items-center gap-2 group-hover:gap-4 transition-all font-medium border-b border-white/30 pb-1 hover:border-white">
                            Read more <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </SpotlightCard>
            </motion.div>

            {/* Wide Card */}
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ margin: "-50px" }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="md:col-span-8"
            >
                <SpotlightCard className="h-full bg-brand-brown rounded-[2.5rem] p-12 relative text-white flex items-center shadow-2xl">
                    <div className="w-full md:w-1/2 z-20">
                        <h3 className="text-4xl font-display font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-brand-sand to-brand-terra">Spin Your Art Into Gold</h3>
                        <p className="text-brand-taupe mb-8 leading-relaxed text-lg">Unleash your artistic potential, where innovation and creativity converge.</p>
                        <button className="px-8 py-4 bg-brand-cream text-brand-brown rounded-full font-bold hover:bg-brand-terra hover:text-white transition-all shadow-[0_0_30px_rgba(208,185,167,0.1)] hover:shadow-[0_0_30px_rgba(176,132,99,0.4)]">
                            Join us now
                        </button>
                    </div>
                    <div className="absolute right-0 top-0 bottom-0 w-3/5">
                        <div className="absolute inset-0 bg-gradient-to-r from-brand-brown via-brand-brown/50 to-transparent z-10" />
                        <motion.img 
                            src={BENTO_ITEMS[2].img} 
                            alt="" 
                            className="w-full h-full object-cover"
                            whileHover={{ scale: 1.1 }}
                            transition={{ duration: 0.8 }}
                        />
                    </div>
                </SpotlightCard>
            </motion.div>

            {/* Square Card */}
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ margin: "-50px" }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="md:col-span-4"
            >
                <SpotlightCard className="h-full bg-white rounded-[2.5rem] p-8 relative flex flex-col items-center justify-center text-center border border-brand-sand/30 shadow-lg">
                    <div className="w-full h-full absolute inset-0 opacity-[0.03] bg-[radial-gradient(#714329_1px,transparent_1px)] [background-size:16px_16px]"></div>
                    
                    <h3 className="text-3xl font-display font-bold mb-2 z-10 text-brand-brown">Identity</h3>
                    <p className="text-brand-taupe z-10 text-sm mb-8">Create visual plots</p>
                    
                    <div className="relative w-48 h-64 perspective-[1000px] group-hover:perspective-[2000px] transition-all duration-500">
                        <motion.div 
                            className="w-full h-full bg-brand-brown rounded-xl shadow-2xl border-4 border-white overflow-hidden"
                            whileHover={{ 
                                rotateY: 15, 
                                rotateX: 5,
                                z: 50,
                                boxShadow: "-20px 20px 40px rgba(113,67,41,0.3)"
                            }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        >
                            <img src={BENTO_ITEMS[3].img} className="w-full h-full object-cover opacity-90" alt="Identity" />
                        </motion.div>
                        <motion.div 
                            className="absolute -top-6 -right-6 w-16 h-16 bg-brand-terra rounded-full blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-500"
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                        />
                    </div>
                </SpotlightCard>
            </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BentoGrid;