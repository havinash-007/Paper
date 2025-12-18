
import React from 'react';
import { motion } from 'framer-motion';
import { Share2, Users, Clock, LayoutGrid, CheckCircle2 } from 'lucide-react';

const BentoGrid: React.FC = () => {
  return (
    <section className="py-32 px-4 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Card 1: Omnichannel Composer (Span 2) */}
        <motion.div 
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          viewport={{ once: true }}
          className="md:col-span-2 group relative p-8 bg-white border border-black/[0.08] rounded-2xl overflow-hidden hover:border-black/20 transition-all shadow-sm"
        >
          <div className="max-w-md relative z-10">
            <h3 className="text-xl font-medium mb-2">Omnichannel Composer</h3>
            <p className="text-black/60 leading-relaxed text-sm">
              Adaptive Composition. Paper automatically formats your media and text to fit the native constraints of every platform.
            </p>
          </div>
          <div className="mt-12 relative h-48 bg-black/[0.02] border border-black/[0.04] rounded-xl p-4 overflow-hidden">
             <div className="flex gap-4">
                <div className="w-1/3 space-y-2">
                  <div className="h-4 w-full bg-black/5 rounded" />
                  <div className="h-4 w-2/3 bg-black/5 rounded" />
                </div>
                <div className="flex-1 space-y-3">
                  <div className="h-2 w-full bg-black/10 rounded" />
                  <div className="h-2 w-full bg-black/10 rounded" />
                  <div className="h-2 w-3/4 bg-black/10 rounded" />
                  <div className="h-10 w-24 bg-black text-white rounded-md flex items-center justify-center text-[10px]">Customize</div>
                </div>
             </div>
             {/* Animation Overlay */}
             <motion.div 
               animate={{ x: [0, 40, 0], y: [0, -20, 0] }}
               transition={{ repeat: Infinity, duration: 4 }}
               className="absolute right-10 top-10 w-24 h-24 bg-white border border-black/10 rounded-lg shadow-lg p-2"
             >
                <div className="flex items-center gap-1 mb-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500" />
                  <span className="text-[8px] font-bold">LinkedIn Preview</span>
                </div>
                <div className="space-y-1">
                   <div className="h-1 w-full bg-black/5 rounded-full" />
                   <div className="h-1 w-full bg-black/5 rounded-full" />
                   <div className="h-1 w-2/3 bg-black/5 rounded-full" />
                </div>
             </motion.div>
          </div>
        </motion.div>

        {/* Card 2: Approval Flow */}
        <motion.div 
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          viewport={{ once: true }}
          className="group relative p-8 bg-white border border-black/[0.08] rounded-2xl overflow-hidden hover:border-black/20 transition-all shadow-sm"
        >
          <h3 className="text-xl font-medium mb-2">Approval Flow</h3>
          <p className="text-black/60 text-sm mb-8">Frictionless approval workflows built for teams.</p>
          <div className="space-y-3">
            {[
              { user: 'Sarah', msg: 'The copy looks perfect.', type: 'check' },
              { user: 'Mark', msg: 'Ready to sync.', type: 'sync' }
            ].map((chat, idx) => (
              <div key={idx} className="flex items-start gap-3 p-2 bg-black/[0.02] border border-black/[0.04] rounded-lg">
                <div className="w-6 h-6 rounded-full bg-black/10 flex-shrink-0" />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="text-[10px] font-bold">{chat.user}</span>
                    <span className="text-[8px] text-black/30">Just now</span>
                  </div>
                  <p className="text-[11px] text-black/60 leading-tight">{chat.msg}</p>
                </div>
              </div>
            ))}
            <div className="flex items-center gap-2 mt-4 px-2">
              <div className="h-6 w-16 bg-emerald-50 text-emerald-600 border border-emerald-200 rounded-full flex items-center justify-center text-[9px] font-bold">
                APPROVED
              </div>
              <div className="h-[1px] flex-1 bg-black/5" />
            </div>
          </div>
        </motion.div>

        {/* Card 3: Smart Queues */}
        <motion.div 
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          viewport={{ once: true }}
          className="group relative p-8 bg-white border border-black/[0.08] rounded-2xl overflow-hidden hover:border-black/20 transition-all shadow-sm"
        >
          <h3 className="text-xl font-medium mb-2">Smart Queues</h3>
          <p className="text-black/60 text-sm mb-8">Posting when the world is actually watching.</p>
          <div className="relative h-32 flex items-end justify-between gap-1 px-4">
             {[40, 70, 45, 90, 65, 100, 80, 50, 30].map((h, i) => (
               <motion.div 
                 key={i}
                 initial={{ height: 0 }}
                 whileInView={{ height: `${h}%` }}
                 transition={{ delay: i * 0.05, duration: 1 }}
                 className={`w-full rounded-t-[2px] ${h === 100 ? 'bg-black' : 'bg-black/10'}`}
               />
             ))}
             {/* Indicator */}
             <motion.div 
               animate={{ y: [0, -5, 0] }}
               transition={{ repeat: Infinity, duration: 2 }}
               className="absolute top-0 left-[62%] -translate-x-1/2 flex flex-col items-center"
             >
                <div className="bg-black text-white px-2 py-0.5 rounded text-[8px] font-bold">OPTIMAL</div>
                <div className="w-[1px] h-32 border-l border-dashed border-black/20" />
             </motion.div>
          </div>
        </motion.div>

        {/* Card 4: Visual Grid Preview (Span 2) */}
        <motion.div 
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          viewport={{ once: true }}
          className="md:col-span-2 group relative p-8 bg-white border border-black/[0.08] rounded-2xl overflow-hidden hover:border-black/20 transition-all shadow-sm"
        >
          <div className="max-w-xs relative z-10">
            <h3 className="text-xl font-medium mb-2">Visual Grid Preview</h3>
            <p className="text-black/60 text-sm leading-relaxed">
              Curate the aesthetic. Drag, drop, and visualize your feed before it goes live. Built specifically for Instagram and TikTok.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-4 gap-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="aspect-square bg-black/[0.02] border border-black/[0.05] rounded-lg overflow-hidden relative group/item">
                <img 
                  src={`https://picsum.photos/seed/${i + 50}/400/400`} 
                  className="w-full h-full object-cover opacity-60 group-hover/item:opacity-100 transition-opacity" 
                  alt="grid item"
                />
                {i === 1 && (
                  <motion.div 
                    animate={{ scale: [1, 1.05, 1], rotate: [0, 2, 0] }}
                    transition={{ repeat: Infinity, duration: 3 }}
                    className="absolute inset-0 ring-2 ring-black rounded-lg z-10 pointer-events-none"
                  />
                )}
              </div>
            ))}
          </div>
        </motion.div>
        
      </div>
    </section>
  );
};

export default BentoGrid;
