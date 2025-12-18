
import React from 'react';
import { motion } from 'framer-motion';

const PLATFORMS = [
  'X', 'LinkedIn', 'Meta', 'TikTok', 'YouTube', 'Pinterest', 'Instagram', 'Threads'
];

const IntegrationMesh: React.FC = () => {
  return (
    <section className="py-32 overflow-hidden relative border-y border-black/[0.04]">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 items-center gap-24">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-black/40 mb-4 block">Connectivity</span>
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-6 text-black/90">
            The Universal API<br />for Content.
          </h2>
          <p className="text-lg text-black/60 leading-relaxed mb-8">
            Connect your brand to the entire internet. From short-form video on TikTok to professional threads on LinkedIn. Paper handles the API handshakes so you don't have to.
          </p>
          <div className="flex gap-4">
             <div className="flex -space-x-3 overflow-hidden">
                {PLATFORMS.slice(0, 5).map((p, i) => (
                  <div key={i} className="inline-block h-10 w-10 rounded-full ring-2 ring-white bg-black/[0.05] flex items-center justify-center font-bold text-[10px]">
                    {p[0]}
                  </div>
                ))}
             </div>
             <div className="text-sm font-medium text-black/40 self-center">+7 more</div>
          </div>
        </div>

        <div className="relative flex items-center justify-center min-h-[400px]">
          {/* Central Hub */}
          <motion.div 
            animate={{ scale: [1, 1.1, 1], opacity: [1, 0.8, 1] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="w-20 h-20 rounded-2xl bg-black border border-white/20 shadow-2xl z-20 flex items-center justify-center"
          >
            <div className="w-8 h-8 text-white">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <rect x="4" y="4" width="16" height="16" rx="2"/>
              </svg>
            </div>
          </motion.div>

          {/* Bezier Mesh */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
            {PLATFORMS.map((p, i) => {
              const angle = (i * (360 / PLATFORMS.length)) * (Math.PI / 180);
              const radius = 160;
              const tx = radius * Math.cos(angle);
              const ty = radius * Math.sin(angle);
              
              return (
                <g key={i}>
                  <motion.path 
                    d={`M 0 0 Q ${tx/2} ${ty/2 - 40}, ${tx} ${ty}`}
                    className="stroke-black/[0.08]"
                    strokeWidth="1.5"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    style={{ translateX: '50%', translateY: '50%' }}
                  />
                  <motion.circle 
                    r="4"
                    className="fill-black/20"
                    style={{ translateX: '50%', translateY: '50%' }}
                    animate={{ 
                      offsetDistance: ['0%', '100%'],
                      opacity: [0, 1, 0]
                    }}
                    transition={{ 
                      repeat: Infinity, 
                      duration: 3 + Math.random() * 2, 
                      ease: "linear",
                      delay: Math.random() * 2
                    }}
                  >
                    <animateMotion 
                      path={`M 0 0 Q ${tx/2} ${ty/2 - 40}, ${tx} ${ty}`} 
                      dur="3s" 
                      repeatCount="indefinite" 
                    />
                  </motion.circle>
                  <foreignObject 
                    x={tx - 24} 
                    y={ty - 24} 
                    width="48" 
                    height="48"
                    style={{ translateX: '50%', translateY: '50%' }}
                  >
                    <div className="w-12 h-12 bg-white border border-black/10 rounded-xl shadow-sm flex items-center justify-center text-[10px] font-bold">
                      {p}
                    </div>
                  </foreignObject>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
};

export default IntegrationMesh;
