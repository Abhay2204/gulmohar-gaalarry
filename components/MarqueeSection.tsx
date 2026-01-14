import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, useMotionValue, useVelocity, useAnimationFrame } from 'framer-motion';
import { wrap } from '@motionone/utils';

interface MarqueeProps {
  items: string[];
  direction?: 'left' | 'right';
  type?: 'logo' | 'avatar';
  baseVelocity?: number;
  className?: string;
}

const MarqueeSection: React.FC<MarqueeProps> = ({ items, type = 'logo', baseVelocity = 3, className = "" }) => {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false
  });
  
  // Create a skew effect based on velocity
  const skewX = useTransform(smoothVelocity, [-1000, 1000], [-5, 5]);

  // Wrap logic: -20% to -45% covers exactly 25% of the width (1 of 4 sets)
  // This ensures a seamless loop without gaps
  const x = useTransform(baseX, (v) => `${wrap(-20, -45, v)}%`);

  const directionFactor = useRef<number>(1);
  useAnimationFrame((t, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

    // Apply scroll velocity to movement speed
    if (velocityFactor.get() < 0) {
      directionFactor.current = -1;
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * velocityFactor.get();

    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className={`w-full relative overflow-hidden py-4 flex ${className}`}>
      {/* Soft gradient masks */}
      <div className="absolute top-0 left-0 w-40 h-full bg-gradient-to-r from-brand-brown/10 to-transparent z-10 pointer-events-none mix-blend-overlay" />
      <div className="absolute top-0 right-0 w-40 h-full bg-gradient-to-l from-brand-brown/10 to-transparent z-10 pointer-events-none mix-blend-overlay" />

      <motion.div
        className="flex space-x-8 md:space-x-16 whitespace-nowrap"
        style={{ x, skewX }} 
      >
        {/* Quadruple items for safety on large screens */}
        {[...items, ...items, ...items, ...items].map((item, idx) => (
          <div key={idx} className="flex items-center justify-center">
            {type === 'logo' ? (
              <span className="text-4xl md:text-5xl font-display font-bold text-brand-sand uppercase tracking-widest hover:text-brand-brown transition-colors duration-500 cursor-default select-none">
                {item}
              </span>
            ) : (
              <motion.div 
                whileHover={{ scale: 1.2, zIndex: 10 }}
                className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-brand-cream/20 shadow-xl"
              >
                <img src={item} alt="avatar" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
              </motion.div>
            )}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default MarqueeSection;