import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <section className="py-40 px-6 bg-brand-cream relative overflow-hidden">
      {/* Background Gradient Mesh */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-b from-brand-sand/30 to-transparent rounded-full blur-3xl opacity-50 pointer-events-none translate-x-1/2 -translate-y-1/2" />

      <div className="container mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row gap-20 items-start justify-center">
             
             <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="w-full lg:w-1/3 sticky top-32"
             >
                <div className="w-16 h-16 bg-brand-brown text-brand-cream rounded-2xl flex items-center justify-center mb-10 shadow-lg rotate-3">
                    <span className="font-display font-bold text-2xl">Gm</span>
                </div>
                <h2 className="text-6xl font-display font-bold mb-8 text-brand-brown leading-tight">Membership Plans</h2>
                <p className="text-brand-taupe text-lg leading-relaxed mb-10 max-w-sm">
                    Unlock exclusive features and join a community of top-tier artists. Choose a plan that fits your creative journey.
                </p>
                <ul className="space-y-6 text-brand-brown/80 mb-8">
                    {['Unlimited Uploads', '0% Commission', 'Priority Support', 'Analytics Dashboard'].map((feature, i) => (
                        <motion.li 
                            key={i} 
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 + (i * 0.1) }}
                            className="flex items-center gap-4 text-lg font-medium"
                        >
                            <div className="w-6 h-6 rounded-full bg-brand-terra/20 text-brand-terra flex items-center justify-center">
                                <Check className="w-3.5 h-3.5" />
                            </div>
                            {feature}
                        </motion.li>
                    ))}
                </ul>
             </motion.div>

             <div className="w-full lg:w-2/3 grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    { type: 'Monthly', price: '799', popular: false, desc: 'Billed monthly' },
                    { type: 'Quarterly', price: '1,199', popular: true, desc: 'Billed every 3 months' },
                    { type: 'Annually', price: '1,999', popular: false, desc: 'Billed yearly' }
                ].map((plan, idx) => (
                    <motion.div 
                        key={idx}
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        animate={{ 
                            y: [0, -10, 0], // Subtle floating animation
                        }} 
                        transition={{ 
                            delay: idx * 0.15, 
                            duration: 0.8,
                            type: "spring",
                            bounce: 0.3,
                            y: {
                                duration: 4,
                                repeat: Infinity,
                                repeatType: "reverse" as const,
                                ease: "easeInOut",
                                delay: idx * 1.5 // Offset float phases
                            }
                        }}
                        whileHover={{ y: -30, scale: 1.02, transition: { duration: 0.3 } }}
                        className={`p-10 rounded-[2.5rem] border transition-all duration-300 relative group flex flex-col justify-between min-h-[500px]
                            ${plan.popular 
                                ? 'border-brand-terra bg-brand-terra/10 shadow-2xl shadow-brand-terra/20' 
                                : 'border-brand-sand/50 bg-white hover:border-brand-sand hover:shadow-2xl'
                            }`}
                    >
                        <div>
                            {plan.popular && (
                                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-brand-terra text-white text-xs font-bold px-6 py-2 rounded-full shadow-lg tracking-widest uppercase">
                                    Most Popular
                                </div>
                            )}
                            <h3 className="text-brand-taupe font-bold uppercase tracking-widest text-xs mb-6">{plan.type}</h3>
                            <div className="flex items-start mb-2">
                                <span className="text-3xl font-bold mt-2 mr-1 text-brand-taupe">₹</span>
                                <span className="text-6xl font-display font-bold text-brand-brown tracking-tighter">{plan.price}</span>
                            </div>
                            <p className="text-sm text-brand-taupe mb-8 font-medium">{plan.desc}</p>
                        </div>
                        
                        <button className={`w-full py-5 rounded-2xl font-bold text-lg transition-all duration-300 transform group-hover:scale-105
                            ${plan.popular 
                                ? 'bg-brand-terra text-white shadow-xl shadow-brand-terra/30 hover:bg-brand-clay' 
                                : 'bg-brand-sand/20 text-brand-brown hover:bg-brand-brown hover:text-brand-cream'
                            }`}>
                            Choose Plan
                        </button>
                    </motion.div>
                ))}
             </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;