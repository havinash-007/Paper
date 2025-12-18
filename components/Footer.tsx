
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#111111] text-white pt-32 pb-16 px-8 relative overflow-hidden">
      {/* Background Grid Pattern for Footer */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#FFF 0.5px, transparent 0.5px)', backgroundSize: '48px 48px' }} />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-32">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
                <rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="2"/>
                <path d="M4 10H20" stroke="currentColor" strokeWidth="2"/>
                <path d="M10 4V20" stroke="currentColor" strokeWidth="2"/>
              </svg>
              <span className="font-semibold text-xl tracking-tight">Paper</span>
            </div>
            <p className="text-white/40 max-w-xs text-sm leading-relaxed mb-8">
              The social infrastructure layer for modern growth teams. Engineered in Berlin and London.
            </p>
            <div className="flex gap-4">
               <button className="bg-white text-black px-6 py-2.5 rounded-md text-sm font-bold hover:bg-white/90 transition-all">
                 Start for free
               </button>
            </div>
          </div>
          
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-widest text-white/30 mb-6">Product</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li><a href="#" className="hover:text-white transition-colors">Composer</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Analytics</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Workflows</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-widest text-white/30 mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li><a href="#" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Customers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-widest text-white/30 mb-6">Resources</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Guides</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Changelog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Status</a></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/[0.05] text-xs text-white/30">
          <p>© 2024 Paper Social Infrastructure AG. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
