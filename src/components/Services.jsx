import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Cloud, Cpu, ShieldCheck, BarChart3, Settings } from 'lucide-react';

export default function Services({ darkMode }) {
  const servicesList = [
    {
      icon: <Globe className="w-6 h-6 text-blue-500" />,
      title: "Custom Web & Mobile Applications",
      description: "Responsive, high-performance applications designed to deliver exceptional user experiences."
    },
    {
      icon: <Cloud className="w-6 h-6 text-blue-500" />,
      title: "Cloud Infrastructure & DevOps",
      description: "Reliable cloud architecture, CI/CD pipelines, infrastructure automation, and scalable deployments."
    },
    {
      icon: <Cpu className="w-6 h-6 text-blue-500" />,
      title: "AI Solutions & Intelligent Automation",
      description: "Integrate AI-powered workflows, predictive analytics, and business automation into your operations."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-blue-500" />,
      title: "Cybersecurity Services",
      description: "Protect applications and infrastructure through security assessments, monitoring, and best practices."
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-blue-500" />,
      title: "DData Engineering & Business Intelligence",
      description: "Transform business data into actionable insights with modern data pipelines and analytics platforms."
    },
    {
      icon: <Settings className="w-6 h-6 text-blue-500" />,
      title: "Technology Consulting",
      description: "Strategic technical consulting from product planning to architecture, implementation, and scaling."
    }
  ];

  return (
    <section id="capabilities" className={`py-24 px-6 transition-colors duration-300 ${darkMode ? 'bg-[#0f0f11]' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-blue-500 text-xs font-bold tracking-widest uppercase mb-3 block">WHAT WE DELIVER</span>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Comprehensive software solutions for modern businesses.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`p-8 rounded-2xl border transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
                darkMode 
                  ? 'bg-[#141417] border-white/10 hover:border-blue-500/50' 
                  : 'bg-gray-50 border-gray-200 hover:border-blue-500/50 hover:shadow-blue-500/5'
              }`}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${darkMode ? 'bg-blue-500/10' : 'bg-blue-50'}`}>
                {service.icon}
              </div>
              <h3 className={`text-xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {service.title}
              </h3>
              <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}