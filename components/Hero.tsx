'use client';

import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import Image from 'next/image';
import { useLang } from './LanguageContext';

const t = {
  zh: {
    tag: 'Data Modeling & AI',
    greeting: 'Hi，我是',
    name: '胡修齐',
    desc: '用数据建模驱动业务增长，用 AI 重塑工作流程。',
    slogan: 'Driven by data, empowered by AI.',
    cta: '联系我',
    resume: '查看简历',
  },
  en: {
    tag: 'Data Modeling & AI',
    greeting: "Hi, I'm",
    name: 'Hugo Hu',
    desc: 'Driving business growth through data modeling, reshaping workflows with AI.',
    slogan: 'Driven by data, empowered by AI.',
    cta: 'Contact Me',
    resume: 'View Resume',
  },
};

export default function Hero() {
  const { lang } = useLang();
  const text = t[lang];

  return (
    <section id="about" className="min-h-screen flex items-center justify-center px-6 pt-16">
      <div className="max-w-6xl w-full">
        <div className="grid md:grid-cols-5 gap-12 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="md:col-span-3 order-2 md:order-1"
          >
            <p className="text-sm text-coral font-medium tracking-widest uppercase mb-6">
              {text.tag}
            </p>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-semibold text-dark leading-[1.1] mb-8">
              {text.greeting}
              <br />
              <span className="text-coral">{text.name}</span>
            </h1>

            <p className="text-lg md:text-xl text-dark-muted leading-relaxed max-w-lg mb-10">
              {text.desc}
              <br />
              <span className="text-dark-secondary italic font-serif">
                {text.slogan}
              </span>
            </p>

            <div className="flex items-center gap-6">
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="mailto:hugocandoit@163.com"
                className="inline-flex items-center gap-2 bg-dark text-cream-50 px-7 py-3.5 text-sm font-medium rounded-full hover:bg-dark-secondary transition-colors duration-300"
              >
                {text.cta}
              </motion.a>
              <a
                href="/assets/resume.pdf"
                target="_blank"
                className="text-sm text-dark-muted hover:text-coral transition-colors duration-200 underline underline-offset-4"
              >
                {text.resume}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="md:col-span-2 order-1 md:order-2 flex justify-center"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden bg-cream-200">
              <Image
                src="/assets/photo.jpg"
                alt="Hugo Hu"
                fill
                className="object-cover"
                priority
              />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="hidden md:flex justify-center mt-20"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ArrowDown className="w-5 h-5 text-dark-muted/50" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
