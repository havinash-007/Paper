
import React from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  return (
    <motion.header 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 backdrop-blur-sm border-b border-black/[0.04]"
    >
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="2"/>
            <path d="M4 10H20" stroke="currentColor" strokeWidth="2"/>
            <path d="M10 4V20" stroke="currentColor" strokeWidth="2"/>
          </svg>
          <span className="font-semibold text-lg tracking-tight">Paper</span>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          {['Features', 'Integrations', 'Pricing', 'Changelog'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm text-black/60 hover:text-black transition-colors">
              {item}
            </a>
          ))}
        </nav>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="text-sm text-black/60 hover:text-black transition-colors font-medium">Log in</button>
        <button className="bg-black text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-black/90 transition-all">
          Start for free
        </button>
      </div>
    </motion.header>
  );
};

export default Header;
