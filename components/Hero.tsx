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
    <section className="min-h-screen flex items-center justify-center bg-[#051c2c] px-4 py-20">
      <div className="max-w-6xl w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* 文字区域 - 左侧 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="order-2 md:order-1"
          >
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
              Hi 我是胡修齐！
            </h1>
            
            <div className="mb-8">
              <p className="text-2xl md:text-3xl text-gray-200 mb-3 font-serif leading-relaxed">
                用数据建模驱动业务增长，用 AI 重塑工作流程
              </p>
              <p className="text-xl md:text-2xl text-[#00a3e0] italic font-sans-en">
                Driven By Data, Empowered by AI
              </p>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-3 bg-[#0047bb] hover:bg-[#003d99] text-white px-10 py-5 text-lg font-medium transition-colors duration-300"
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

            <p className="mt-8 text-gray-400 text-base">
              hugocandoit@163.com
            </p>
          </motion.div>

          {/* 照片区域 - 右侧 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 md:order-2 flex justify-center md:justify-end"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              <Image
                src="/assets/photo.jpg"
                alt="胡修齐"
                fill
                className="object-cover"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
