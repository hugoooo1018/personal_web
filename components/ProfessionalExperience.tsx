'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface Experience {
  company: string;
  role: string;
  period: string;
  image: string;
  highlights: string[];
  tags: string[];
}

const experiences: Experience[] = [
  {
    company: '字节跳动',
    role: '商业分析',
    period: '实习',
    image: '/assets/Bytedance.jpeg',
    highlights: [
      'ROI 高达 11',
      'GMV 增速 40%+',
      'AUC 0.8+',
    ],
    tags: ['Python', '机器学习', 'A/B Test', 'SQL'],
  },
  {
    company: '美团',
    role: '产品运营',
    period: '实习',
    image: '/assets/meituan.jpeg',
    highlights: [
      '归因时效 1 天',
      'TGI 1.5~5 倍',
    ],
    tags: ['AI 工作流', '商业分析', '异动归因'],
  },
];

export default function ProfessionalExperience() {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12"
        >
          工作经历
        </motion.h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0">
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-xl overflow-hidden shadow-md">
                    <Image
                      src={exp.image}
                      alt={exp.company}
                      width={128}
                      height={128}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="flex-1">
                  <div className="mb-4">
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                      {exp.company}
                    </h3>
                    <p className="text-gray-600 text-lg">{exp.role}</p>
                    <p className="text-gray-500 text-sm">{exp.period}</p>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-700 mb-3">
                      关键成果
                    </h4>
                    <ul className="space-y-2">
                      {exp.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-primary-600 font-bold">✓</span>
                          <span className="text-gray-700">
                            {highlight.split(' ')[0]}{' '}
                            <span className="text-primary-600 font-bold text-lg">
                              {highlight.split(' ').slice(1).join(' ')}
                            </span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
