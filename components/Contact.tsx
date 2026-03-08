'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin } from 'lucide-react';

export default function Contact() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-[#051c2c] px-4 py-20">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-serif font-bold text-white mb-6"
        >
          期待有机会与您聊聊
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-2xl text-gray-300 mb-12"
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
            className="flex items-center gap-3 bg-white hover:bg-gray-100 px-8 py-4 transition-colors duration-300 text-[#051c2c]"
          >
            <Mail className="w-5 h-5 text-[#0047bb]" />
            <span className="font-medium">hugocandoit@163.com</span>
          </a>

          <a
            href="tel:+8617780611131"
            className="flex items-center gap-3 bg-white hover:bg-gray-100 px-8 py-4 transition-colors duration-300 text-[#051c2c]"
          >
            <Phone className="w-5 h-5 text-[#0047bb]" />
            <span className="font-medium">+86 177 8061 1131</span>
          </a>

          <a
            href="https://www.linkedin.com/in/hugohu2002/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-white hover:bg-gray-100 px-8 py-4 transition-colors duration-300 text-[#051c2c]"
          >
            <Linkedin className="w-5 h-5 text-[#0047bb]" />
            <span className="font-medium">linkedin.com/in/hugohu2002</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
