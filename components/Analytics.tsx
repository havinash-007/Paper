
import React from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';

const data = [
  { name: 'Mon', value: 400 },
  { name: 'Tue', value: 600 },
  { name: 'Wed', value: 550 },
  { name: 'Thu', value: 900 },
  { name: 'Fri', value: 800 },
  { name: 'Sat', value: 1200 },
  { name: 'Sun', value: 1100 },
];

const Analytics: React.FC = () => {
  return (
    <section className="py-32 px-4 max-w-6xl mx-auto overflow-hidden">
      <div className="grid md:grid-cols-2 gap-24 items-center">
        <div className="order-2 md:order-1 relative">
           {/* Floating Dashboard Simulation */}
           <motion.div 
             style={{ perspective: 1000 }}
             className="relative z-10"
           >
             <motion.div 
               whileInView={{ rotateX: 2, rotateY: -10, y: 0, opacity: 1 }}
               initial={{ rotateX: 0, rotateY: 0, y: 50, opacity: 0 }}
               transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
               className="bg-white border border-black/[0.08] rounded-2xl shadow-2xl p-8 relative"
             >
                {/* Noise texture specifically for dashboard */}
                <div className="absolute inset-0 opacity-[0.02] pointer-events-none rounded-2xl" 
                     style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }} />
                
                <div className="flex items-center justify-between mb-8">
                   <div>
                     <p className="text-[10px] font-bold uppercase tracking-widest text-black/30 mb-1">Weekly Reach</p>
                     <p className="text-3xl font-medium">142,382</p>
                   </div>
                   <div className="bg-emerald-50 text-emerald-600 px-2 py-1 rounded text-[10px] font-bold">+12.4%</div>
                </div>

                <div className="h-[200px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                      <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#1A1A1A" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#1A1A1A" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <Area 
                        type="monotone" 
                        dataKey="value" 
                        stroke="#1A1A1A" 
                        strokeWidth={1.5}
                        fillOpacity={1} 
                        fill="url(#colorValue)" 
                        animationDuration={2000}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-black/[0.04]">
                   {[
                     { label: 'Engage', val: '4.8%' },
                     { label: 'Conversion', val: '1.2%' },
                     { label: 'Sync Rate', val: '99.9%' }
                   ].map((m, i) => (
                     <div key={i}>
                       <p className="text-[9px] font-bold uppercase tracking-tighter text-black/30 mb-1">{m.label}</p>
                       <p className="text-lg font-medium">{m.val}</p>
                     </div>
                   ))}
                </div>
             </motion.div>
           </motion.div>
           
           {/* Background decorative elements */}
           <div className="absolute -top-12 -right-12 w-64 h-64 bg-black/[0.02] rounded-full blur-3xl -z-10" />
           <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-black/[0.01] rounded-full blur-2xl -z-10" />
        </div>

        <div className="order-1 md:order-2">
           <span className="text-[11px] font-bold uppercase tracking-wider text-black/40 mb-4 block">Insight Engine</span>
           <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-6 text-black/90">
             Precision Analytics for Precise Growth.
           </h2>
           <p className="text-lg text-black/60 leading-relaxed">
             Stop guessing what works. Paper provides high-density analytics that help you identify high-performing content across every platform simultaneously. Real-time metrics meet architectural design.
           </p>
           <ul className="mt-8 space-y-4">
              {['Cross-platform attribution', 'Algorithmic health monitoring', 'Revenue-per-post tracking'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm font-medium text-black/70">
                  <div className="w-1.5 h-1.5 rounded-full bg-black/20" />
                  {item}
                </li>
              ))}
           </ul>
        </div>
      </div>
    </section>
  );
};

export default Analytics;
