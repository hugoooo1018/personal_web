'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, Github } from 'lucide-react';

export default function Contact() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-gray-900 mb-6"
        >
          期待有机会与您聊聊
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-gray-600 mb-12"
        >
          数据与 AI 的可能性
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-6"
        >
          <a
            href="mailto:hugocandoit@163.com"
            className="flex items-center gap-2 bg-white hover:bg-gray-50 px-6 py-3 rounded-full shadow-md hover:shadow-lg transition-all duration-300 text-gray-700"
          >
            <Mail className="w-5 h-5 text-primary-600" />
            <span>hugocandoit@163.com</span>
          </a>

          <a
            href="tel:+861234567890"
            className="flex items-center gap-2 bg-white hover:bg-gray-50 px-6 py-3 rounded-full shadow-md hover:shadow-lg transition-all duration-300 text-gray-700"
          >
            <Phone className="w-5 h-5 text-primary-600" />
            <span>+86 123 4567 890</span>
          </a>

          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white hover:bg-gray-50 px-6 py-3 rounded-full shadow-md hover:shadow-lg transition-all duration-300 text-gray-700"
          >
            <Github className="w-5 h-5 text-primary-600" />
            <span>GitHub</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
