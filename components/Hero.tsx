
import React from 'react';
import { motion } from 'framer-motion';
import { MousePointer2, Send, Check } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-[160px] pb-32 px-4 overflow-hidden">
      <div className="max-w-5xl mx-auto text-center mb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-block px-3 py-1 bg-black/[0.03] border border-black/[0.08] rounded-full text-[11px] font-medium uppercase tracking-wider text-black/40 mb-8">
            The infrastructure layer
          </span>
          <h1 className="text-5xl md:text-7xl font-medium tracking-[-0.03em] leading-[1.1] mb-8 text-black/90">
            The social infrastructure<br />for modern teams.
          </h1>
          <p className="text-lg md:text-xl text-black/60 max-w-2xl mx-auto leading-relaxed mb-12">
            Schedule, synchronize, and analyze across 12 platforms.<br />Experience the calmness of Paper.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto bg-black text-white px-8 py-3.5 rounded-md text-base font-medium hover:bg-black/90 transition-all">
              Start for free
            </button>
            <button className="w-full sm:w-auto bg-transparent border border-black/10 text-black px-8 py-3.5 rounded-md text-base font-medium hover:bg-black/[0.03] transition-all">
              Talk to sales
            </button>
          </div>
        </motion.div>
      </div>

      {/* Floating Composite UI Simulation */}
      <div className="relative max-w-4xl mx-auto h-[500px] border border-black/5 rounded-2xl bg-white shadow-2xl shadow-black/[0.02] overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-12 border-b border-black/5 flex items-center px-4 gap-2">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-black/5" />
            <div className="w-2.5 h-2.5 rounded-full bg-black/5" />
            <div className="w-2.5 h-2.5 rounded-full bg-black/5" />
          </div>
          <div className="mx-auto w-1/3 h-6 bg-black/[0.02] rounded-md border border-black/[0.03]" />
        </div>
        
        <div className="p-8 pt-20 grid grid-cols-7 gap-4 h-full">
          {/* Calendar Grid Simulation */}
          {Array.from({ length: 28 }).map((_, i) => (
            <div key={i} className="aspect-square border border-black/[0.02] rounded-lg relative overflow-hidden group">
              {i === 11 && (
                 <div className="absolute inset-2 bg-emerald-50 border border-emerald-100 rounded-md p-1.5">
                    <div className="w-full h-1 bg-emerald-500/20 rounded-full mb-1" />
                    <div className="w-2/3 h-1 bg-emerald-500/20 rounded-full" />
                 </div>
              )}
            </div>
          ))}
        </div>

        {/* Floating Modal Animation */}
        <motion.div 
          initial={{ y: 200, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-x-0 bottom-12 mx-auto w-[400px] bg-white border border-black/[0.08] shadow-xl rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-black/30">New Campaign</span>
            <div className="flex gap-2">
              <div className="w-5 h-5 bg-black/5 rounded-full flex items-center justify-center">
                 <div className="w-2 h-2 rounded-full bg-blue-400" />
              </div>
              <div className="w-5 h-5 bg-black/5 rounded-full flex items-center justify-center">
                 <div className="w-2 h-2 rounded-full bg-red-400" />
              </div>
            </div>
          </div>
          <div className="mb-4">
            <p className="text-sm font-medium text-black/80 mb-2">Drafting V2 Launch Post...</p>
            <div className="h-20 bg-black/[0.02] border border-black/[0.05] rounded-lg p-3 relative overflow-hidden">
               <motion.span 
                 initial={{ width: 0 }}
                 animate={{ width: "100%" }}
                 transition={{ delay: 1.5, duration: 1 }}
                 className="text-xs text-black/40 block whitespace-nowrap overflow-hidden"
               >
                 Excited to share that we are launching Paper V2 today! |
               </motion.span>
               <motion.div 
                 animate={{ opacity: [0, 1, 0] }}
                 transition={{ repeat: Infinity, duration: 1 }}
                 className="absolute top-3 left-[234px] w-[1px] h-4 bg-black/40"
               />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-8 h-8 rounded-md border border-black/[0.05] flex items-center justify-center bg-black/[0.02]">
                  <div className="w-4 h-4 rounded-sm bg-black/10" />
                </div>
              ))}
            </div>
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-black text-white px-4 py-2 rounded-md text-xs font-semibold flex items-center gap-2"
            >
              <Send size={14} /> Schedule
            </motion.button>
          </div>
          
          {/* Animated Cursor */}
          <motion.div 
            animate={{ 
              x: [300, 310, 310, 310], 
              y: [-10, -20, 140, 140] 
            }}
            transition={{ delay: 2.5, duration: 1.5 }}
            className="absolute z-50 pointer-events-none"
          >
            <MousePointer2 size={24} className="text-black fill-black" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
