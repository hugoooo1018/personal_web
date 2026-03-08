'use client';

import { motion } from 'framer-motion';
import { Mail, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('hugocandoit@163.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl w-full">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
          {/* 照片区域 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="flex-shrink-0"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-2xl border-4 border-white">
              <Image
                src="/assets/photo.jpg"
                alt="胡修齐"
                fill
                className="object-cover"
                priority
              />
            </div>
          </motion.div>

          {/* 文字区域 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 text-center md:text-left"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Hi 我是胡修齐！
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
              用数据建模驱动业务增长，用 AI Agent 重塑工作流程。
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg transition-colors duration-300"
            >
              {copied ? (
                <>
                  <Check className="w-5 h-5" />
                  已复制！
                </>
              ) : (
                <>
                  <Mail className="w-5 h-5" />
                  联系我
                </>
              )}
            </motion.button>

            <p className="mt-8 text-gray-500 text-sm">
              hugocandoit@163.com
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
