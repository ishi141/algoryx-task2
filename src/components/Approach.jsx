import React from 'react';
import { motion } from 'framer-motion';

export default function Approach({ darkMode }) {
  const steps = [
    {
      num: "01",
      title: "Discovery & Solution Design",
      desc: "We analyze business objectives, technical requirements, and system architecture before development begins."
    },
    {
      num: "02",
      title: "Agile Engineering",
      desc: "Our engineers build secure, maintainable, and scalable applications using modern development practices."
    },
    {
      num: "03",
      title: "Deployment & Continuous Improvement",
      desc: "We deploy, monitor, and continuously optimize applications to ensure long-term reliability and performance."
    }
  ];

  return (
    <section id="approach" className={`py-24 px-6 border-t transition-colors duration-300 ${darkMode ? 'bg-[#0f0f11] border-white/10' : 'bg-white border-gray-100'}`}>
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16"
        >
          <span className="text-blue-600 text-xs font-bold tracking-widest uppercase mb-3 block">APPROACH & METHODOLOGY</span>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            A proven development process built for enterprise success.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className={`p-8 rounded-2xl border transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
                darkMode 
                  ? 'bg-[#141417] border-white/10 hover:border-blue-500/50' 
                  : 'bg-gray-50 border-gray-200 hover:border-blue-500/50 hover:shadow-blue-500/5'
              }`}
            >
              <div className="text-blue-600 font-mono text-2xl font-bold mb-4">{item.num}</div>
              <h3 className={`text-xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{item.title}</h3>
              <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}