
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const Pricing: React.FC = () => {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <section id="pricing" className="py-32 px-4 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <span className="text-[11px] font-bold uppercase tracking-wider text-black/40 mb-4 block">Fair Pricing</span>
        <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-8">Transparent scaling for every stage.</h2>
        
        {/* Toggle Controls */}
        <div className="inline-flex p-1 bg-black/[0.04] border border-black/[0.06] rounded-lg">
           <button 
             onClick={() => setBilling('monthly')}
             className={`px-6 py-2 text-xs font-bold rounded-md transition-all ${billing === 'monthly' ? 'bg-white shadow-sm text-black' : 'text-black/40'}`}
           >
             Monthly
           </button>
           <button 
             onClick={() => setBilling('yearly')}
             className={`px-6 py-2 text-xs font-bold rounded-md transition-all ${billing === 'yearly' ? 'bg-white shadow-sm text-black' : 'text-black/40'}`}
           >
             Yearly
           </button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-16">
        {/* Free Plan */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-white border border-black/[0.08] rounded-2xl p-8 flex flex-col"
        >
          <div className="mb-8">
            <h3 className="text-lg font-medium mb-1">Starter</h3>
            <p className="text-sm text-black/40">For individuals.</p>
          </div>
          <div className="mb-8">
            <span className="text-4xl font-medium">$0</span>
            <span className="text-sm text-black/40">/mo</span>
          </div>
          <button className="w-full py-3 border border-black/10 rounded-md text-sm font-bold hover:bg-black/[0.03] transition-all mb-8">
            Get started
          </button>
          <ul className="space-y-4">
            {['Up to 3 accounts', 'Single platform composer', 'Basic analytics', 'Community support'].map((feat, i) => (
              <li key={i} className="flex items-center gap-3 text-xs text-black/60">
                <Check size={14} className="text-black/20" />
                {feat}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Growth Plan - Featured */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-white border-2 border-black/80 rounded-2xl p-8 flex flex-col relative shadow-xl"
        >
          <div className="absolute top-0 right-8 -translate-y-1/2 bg-black text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
            Most Popular
          </button>
          <div className="mb-8">
            <h3 className="text-lg font-medium mb-1">Growth</h3>
            <p className="text-sm text-black/40">For scaling brands.</p>
          </div>
          <div className="mb-8">
            <span className="text-4xl font-medium">{billing === 'monthly' ? '$49' : '$39'}</span>
            <span className="text-sm text-black/40">/mo</span>
          </div>
          <button className="w-full py-3 bg-black text-white rounded-md text-sm font-bold hover:bg-black/90 transition-all mb-8">
            Start free trial
          </button>
          <ul className="space-y-4">
            {['Unlimited accounts', 'Omnichannel composer', 'Smart Queues', 'Approval Flow', 'Premium support'].map((feat, i) => (
              <li key={i} className="flex items-center gap-3 text-xs text-black/80 font-medium">
                <Check size={14} className="text-black" />
                {feat}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Agency Plan */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="bg-white border border-black/[0.08] rounded-2xl p-8 flex flex-col"
        >
          <div className="mb-8">
            <h3 className="text-lg font-medium mb-1">Agency</h3>
            <p className="text-sm text-black/40">For organizations.</p>
          </div>
          <div className="mb-8">
            <span className="text-4xl font-medium">{billing === 'monthly' ? '$199' : '$159'}</span>
            <span className="text-sm text-black/40">/mo</span>
          </div>
          <button className="w-full py-3 border border-black/10 rounded-md text-sm font-bold hover:bg-black/[0.03] transition-all mb-8">
            Talk to sales
          </button>
          <ul className="space-y-4">
            {['Multi-brand workspaces', 'Custom reporting', 'Whitelabeling', 'Dedicated account manager', 'SLA guaranteed'].map((feat, i) => (
              <li key={i} className="flex items-center gap-3 text-xs text-black/60">
                <Check size={14} className="text-black/20" />
                {feat}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <div className="text-center">
        <button className="text-sm font-medium text-black/40 hover:text-black transition-colors underline underline-offset-4">
          Compare full feature set
        </button>
      </div>
    </section>
  );
};

export default Pricing;
