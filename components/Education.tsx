'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface EducationCard {
  school: string;
  degree: string;
  period: string;
  image: string;
  highlight?: string;
}

const educations: EducationCard[] = [
  {
    school: '香港科技大学',
    degree: '数据建模（硕士）',
    period: '2025.09 ～ 2026.10',
    image: '/assets/HKUST.jpeg',
  },
  {
    school: '同济大学',
    degree: '工业工程（本科）',
    period: '2021.09 ～ 2025.06',
    image: '/assets/Tongji.jpeg',
    highlight: '雅思 7.0 (阅读 8.0)',
  },
  {
    school: '成都市实验外国语学校',
    degree: '理科（高中）',
    period: '2018.09 ～ 2021.06',
    image: '/assets/CDEFLS.jpeg',
    highlight: '高考 666（满分 750），全省 top 0.2%',
  },
];

export default function Education() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12"
        >
          教育背景
        </motion.h2>

        <div className="space-y-8">
          {educations.map((edu, index) => (
            <motion.div
              key={edu.school}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-20 h-20 md:w-24 md:h-24 rounded-xl overflow-hidden shadow-md">
                  <Image
                    src={edu.image}
                    alt={edu.school}
                    width={96}
                    height={96}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
                    {edu.school}
                  </h3>
                  <p className="text-gray-600 mb-1">{edu.degree}</p>
                  <p className="text-gray-500 text-sm mb-3">{edu.period}</p>
                  {edu.highlight && (
                    <span className="inline-block bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium">
                      {edu.highlight}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
