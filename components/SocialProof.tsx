
import React from 'react';
import { motion } from 'framer-motion';

const logos = [
  'Vercel', 'Linear', 'Retool', 'Attio', 'Stripe', 'Figma', 'Notion', 'Slack'
];

const SocialProof: React.FC = () => {
  return (
    <section className="py-24 border-y border-black/[0.04] overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <p className="text-center text-[11px] font-medium uppercase tracking-[0.2em] text-black/30 mb-12">
          Trusted by infrastructure-first teams
        </p>
        <div className="relative flex overflow-x-hidden">
          <motion.div 
            animate={{ x: [0, -1000] }}
            transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
            className="flex items-center gap-24 whitespace-nowrap px-12"
          >
            {[...logos, ...logos, ...logos].map((logo, i) => (
              <span 
                key={i} 
                className="text-2xl font-bold text-black/20 hover:text-black/100 transition-all cursor-default select-none grayscale"
              >
                {logo}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
