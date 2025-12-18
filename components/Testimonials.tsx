
import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const TESTIMONIALS = [
  {
    quote: "Paper has completely silenced the chaos of our Monday mornings. It's the infrastructure we didn't know we needed.",
    author: "Elena Rodriguez",
    role: "Head of Growth, Linear",
    avatar: "https://picsum.photos/seed/elena/100/100"
  },
  {
    quote: "The interface is so quiet, it actually helps me think better. It's rare to find a social tool that respects the user this much.",
    author: "Jordan Smith",
    role: "Founder, Basepoint",
    avatar: "https://picsum.photos/seed/jordan/100/100"
  },
  {
    quote: "Precision, reliability, and silence. Paper is the only platform we trust with our enterprise cross-posting strategy.",
    author: "Sarah Chen",
    role: "Creative Director, Vercel",
    avatar: "https://picsum.photos/seed/sarah/100/100"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-32 px-4 bg-black/[0.01]">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-16">
          <div className="max-w-md">
            <span className="text-[11px] font-bold uppercase tracking-wider text-black/40 mb-4 block">Voices</span>
            <h2 className="text-4xl font-medium tracking-tight text-black/90">
              Approved by the<br />industry's finest.
            </h2>
          </div>
          <div className="hidden md:flex gap-2">
            <button className="p-3 border border-black/10 rounded-full hover:bg-black hover:text-white transition-all">
              <ChevronLeft size={20} />
            </button>
            <button className="p-3 border border-black/10 rounded-full hover:bg-black hover:text-white transition-all">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-12 snap-x hide-scrollbar">
          {TESTIMONIALS.map((t, i) => (
            <motion.div 
              key={i}
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: 20 }}
              transition={{ delay: i * 0.1 }}
              className="flex-shrink-0 w-[380px] snap-start bg-[#FFFCF9] border border-black/[0.06] rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <p className="font-serif text-2xl italic leading-relaxed text-black/80 mb-12">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-4 border-t border-black/[0.04] pt-6">
                <img src={t.avatar} className="w-10 h-10 rounded-full grayscale" alt={t.author} />
                <div>
                  <p className="text-sm font-bold text-black/90">{t.author}</p>
                  <p className="text-[11px] font-medium text-black/40 uppercase tracking-wider">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
