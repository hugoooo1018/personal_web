'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, ArrowUpRight } from 'lucide-react';
import { useLang } from './LanguageContext';

const contacts = [
  {
    icon: Mail,
    label: { zh: '邮箱', en: 'Email' },
    value: 'hugocandoit@163.com',
    href: 'mailto:hugocandoit@163.com',
  },
  {
    icon: Phone,
    label: { zh: '电话', en: 'Phone' },
    value: '+86 177 8061 1131',
    href: 'tel:+8617780611131',
  },
  {
    icon: Linkedin,
    label: { zh: 'LinkedIn', en: 'LinkedIn' },
    value: 'hugohu2002',
    href: 'https://www.linkedin.com/in/hugohu2002/',
  },
];

const sectionText = {
  zh: {
    tag: 'Contact',
    heading: '期待与您聊聊',
    subtitle: '数据与 AI 的无限可能',
  },
  en: {
    tag: 'Contact',
    heading: "Let's Connect",
    subtitle: 'Exploring the possibilities of Data & AI',
  },
};

export default function Contact() {
  const { lang } = useLang();
  const text = sectionText[lang];

  return (
    <section id="contact" className="py-24 md:py-32 px-6 bg-dark">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm text-coral font-medium tracking-widest uppercase mb-3">{text.tag}</p>
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-cream-50 mb-4">
            {text.heading}
          </h2>
          <p className="text-lg" style={{ color: '#6B6B69' }}>
            {text.subtitle}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col md:flex-row justify-center gap-4"
        >
          {contacts.map((contact) => (
            <a
              key={contact.label.en}
              href={contact.href}
              target={contact.label.en === 'LinkedIn' ? '_blank' : undefined}
              rel={contact.label.en === 'LinkedIn' ? 'noopener noreferrer' : undefined}
              className="group flex items-center gap-4 bg-dark-secondary/50 hover:bg-dark-secondary rounded-xl px-6 py-4 transition-all duration-300"
            >
              <contact.icon className="w-5 h-5 text-coral" />
              <div className="flex-1">
                <p className="text-xs text-cream-300 mb-0.5">{contact.label[lang]}</p>
                <p className="text-sm text-cream-50 font-medium">{contact.value}</p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-cream-300 group-hover:text-coral transition-colors" />
            </a>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-16 text-sm"
          style={{ color: '#4a4a48' }}
        >
          &copy; {new Date().getFullYear()} Hugo Hu. Built with Next.js.
        </motion.p>
      </div>
    </section>
  );
}
