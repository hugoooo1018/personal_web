'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface EducationCard {
  school: string;
  degree: string;
  period: string;
  image: string;
  highlight?: string;
  courses?: string[];
  schoolLink?: string;
  programLink?: string;
}

const educations: EducationCard[] = [
  {
    school: '香港科技大学',
    degree: '数据建模（硕士）',
    period: '2025.09 ～ 2026.10',
    image: '/assets/HKUST.jpeg',
    courses: ['统计机器学习', '随机过程', '量化时间序列', '信息科学'],
    schoolLink: 'https://hkust.edu.hk/',
    programLink: 'https://msdm.hkust.edu.hk/',
  },
  {
    school: '同济大学',
    degree: '工业工程（本科）',
    period: '2021.09 ～ 2025.06',
    image: '/assets/Tongji.jpeg',
    courses: ['数据科学', '机器学习', '统计学', '运筹学', '物流与供应链管理', 'Python', 'C++'],
    schoolLink: 'https://www.tongji.edu.cn/',
    programLink: 'https://mefaculty.tongji.edu.cn/info/1054/3581.htm',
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
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-serif font-bold text-[#051c2c] mb-16 text-center"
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
              className="bg-[#f5f5f5] rounded-none p-8 hover:bg-[#eeeeee] transition-colors duration-300"
            >
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-20 h-20 md:w-24 md:h-24 relative overflow-hidden">
                  <Image
                    src={edu.image}
                    alt={edu.school}
                    width={96}
                    height={96}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div className="mb-2">
                    {edu.schoolLink ? (
                      <a
                        href={edu.schoolLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-2xl md:text-3xl font-serif font-bold text-[#051c2c] hover:text-[#0047bb] transition-colors"
                      >
                        {edu.school}
                      </a>
                    ) : (
                      <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#051c2c]">
                        {edu.school}
                      </h3>
                    )}
                  </div>
                  
                  <div className="mb-1">
                    {edu.programLink ? (
                      <a
                        href={edu.programLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-lg text-[#666666] hover:text-[#0047bb] transition-colors inline-block"
                      >
                        {edu.degree}
                      </a>
                    ) : (
                      <p className="text-[#666666] text-lg">{edu.degree}</p>
                    )}
                  </div>
                  
                  <p className="text-[#666666] text-sm mb-3">{edu.period}</p>
                  
                  {edu.highlight && (
                    <span className="inline-block bg-[#0047bb] text-white px-4 py-2 text-sm font-medium mb-4">
                      {edu.highlight}
                    </span>
                  )}

                  {edu.courses && (
                    <div className="mt-4">
                      <h4 className="text-sm font-bold text-[#051c2c] mb-2 uppercase tracking-wide">
                        专业课程
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {edu.courses.map((course) => (
                          <span
                            key={course}
                            className="bg-white text-[#666666] px-3 py-1 text-sm border border-[#e0e0e0]"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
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
