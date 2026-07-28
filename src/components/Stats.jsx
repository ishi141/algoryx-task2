import React from 'react';
import { motion } from 'framer-motion';

export default function Stats({ darkMode }) {
  const stats = [
    { value: "99.99%", label: "Infrastructure Availability" },
    { value: "50+", label: "Successful Software Deliveries" },
    { value: "< 50ms", label: "Optimized Response Time" },
    { value: "100%", label: "Quality Assurance Focus" }
  ];

  return (
    <section className={`py-16 px-6 border-y transition-colors duration-300 ${darkMode ? 'bg-[#121215] border-white/10' : 'bg-gray-50 border-gray-200'}`}>
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((stat, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="p-4"
          >
            <div className="text-3xl sm:text-4xl font-extrabold text-blue-600 mb-2">{stat.value}</div>
            <div className={`text-xs sm:text-sm font-medium uppercase tracking-wider ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}