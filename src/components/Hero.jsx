import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Hero({ darkMode }) {
  return (
    <section id="about" className={`pt-32 pb-16 px-6 max-w-7xl mx-auto transition-colors duration-300 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-2 mb-6 text-xs tracking-wider uppercase font-semibold text-gray-400"
      >
        <span className="w-2 h-2 rounded-full bg-blue-600"></span>
        ENTERPRISE SOFTWARE ENGINEERING
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-5xl sm:text-7xl font-extrabold tracking-tight leading-[1.08] max-w-5xl mb-6"
      >
        Building secure, scalable software, engineered for long-term{' '}
        <span className="text-transparent [-webkit-text-stroke:2px_#3b82f6] tracking-wide">
          success.
        </span>
      </motion.h1>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="flex items-center gap-3 text-sm font-semibold tracking-widest text-blue-600 mb-8"
      >
        <span>DESIGN</span>
        <span>→</span>
        <span>DEVELOPMENT</span>
        <span>→</span>
        <span>DEPLOYMENT</span>
      </motion.div>

      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className={`text-lg sm:text-xl max-w-2xl leading-relaxed mb-10 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}
      >
        Algoryx Technologies delivers enterprise-grade software solutions designed for performance, scalability, and reliability. We help organizations architect, develop, deploy, and maintain modern digital products that power business growth.
      </motion.p>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="flex flex-wrap items-center gap-4"
      >
        <a
          href="#capabilities"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm transition-all shadow-lg shadow-blue-600/20 group"
        >
          Explore Services
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </a>
        
        <a
          href="#contact"
          className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border font-medium text-sm transition-all ${
            darkMode ? 'border-white/20 hover:bg-white/5 text-white' : 'border-gray-300 hover:bg-gray-50 text-gray-900'
          }`}
        >
          Schedule a Consultation
        </a>
      </motion.div>
    </section>
  );
}