import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2 } from 'lucide-react';

export default function Contact({ darkMode }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setError('Please fill in all required fields.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section id="contact" className={`py-24 px-6 border-t transition-colors duration-300 ${darkMode ? 'bg-[#0f0f11] border-white/10' : 'bg-gray-50 border-gray-200'}`}>
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        <div className="text-center mb-16">
          <span className="text-blue-500 text-xs font-bold tracking-widest uppercase mb-3 block">LET'S TALK</span>
          <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Let's discuss your next software project.
          </h2>
        </div>

        <div className={`p-8 sm:p-12 rounded-3xl border shadow-xl ${darkMode ? 'bg-[#141417] border-white/10' : 'bg-white border-gray-200'}`}>
          {submitted ? (
            <div className="text-center py-12 flex flex-col items-center">
              <CheckCircle2 className="w-16 h-16 text-green-500 mb-4 animate-bounce" />
              <h3 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Message Received!</h3>
              <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Thank you for getting in touch. Our engineering team will review your inquiry shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm font-medium">
                  {error}
                </div>
              )}
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className={`w-full px-4 py-3.5 rounded-xl border text-sm transition-colors focus:outline-none focus:border-blue-500 ${
                      darkMode ? 'bg-[#1a1a1e] border-white/10 text-white' : 'bg-white border-gray-300 text-gray-900'
                    }`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@enterprise.com"
                    className={`w-full px-4 py-3.5 rounded-xl border text-sm transition-colors focus:outline-none focus:border-blue-500 ${
                      darkMode ? 'bg-[#1a1a1e] border-white/10 text-white' : 'bg-white border-gray-300 text-gray-900'
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Project Requirements</label>
                <textarea
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your project, business goals, and technical requirements..."
                  className={`w-full px-4 py-3.5 rounded-xl border text-sm transition-colors focus:outline-none focus:border-blue-500 resize-none ${
                    darkMode ? 'bg-[#1a1a1e] border-white/10 text-white' : 'bg-white border-gray-300 text-gray-900'
                  }`}
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 group cursor-pointer"
              >
                Request Consultation
                <Send size={16} className="transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </section>
  );
}