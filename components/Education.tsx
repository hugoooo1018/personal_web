'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useLang } from './LanguageContext';

interface EducationCard {
  school: { zh: string; en: string };
  degree: { zh: string; en: string };
  period: string;
  image: string;
  highlight?: { zh: string; en: string };
  courses?: { zh: string; en: string }[];
  schoolLink?: string;
  programLink?: string;
}

const educations: EducationCard[] = [
  {
    school: { zh: '香港科技大学', en: 'HKUST' },
    degree: { zh: '数据建模（硕士）', en: 'MSc in Data Modeling' },
    period: '2025.09 — 2026.10',
    image: '/assets/HKUST.jpeg',
    courses: [
      { zh: '统计机器学习', en: 'Statistical ML' },
      { zh: '随机过程', en: 'Stochastic Processes' },
      { zh: '量化时间序列', en: 'Quantitative Time Series' },
      { zh: '信息科学', en: 'Information Science' },
    ],
    schoolLink: 'https://hkust.edu.hk/',
    programLink: 'https://msdm.hkust.edu.hk/',
  },
  {
    school: { zh: '同济大学', en: 'Tongji University' },
    degree: { zh: '工业工程（本科）', en: 'BSc in Industrial Engineering' },
    period: '2021.09 — 2025.06',
    image: '/assets/Tongji.jpeg',
    courses: [
      { zh: '数据科学', en: 'Data Science' },
      { zh: '机器学习', en: 'Machine Learning' },
      { zh: '统计学', en: 'Statistics' },
      { zh: '运筹学', en: 'Operations Research' },
      { zh: '物流与供应链管理', en: 'Supply Chain' },
      { zh: 'Python', en: 'Python' },
      { zh: 'C++', en: 'C++' },
    ],
    schoolLink: 'https://www.tongji.edu.cn/',
    programLink: 'https://mefaculty.tongji.edu.cn/info/1054/3581.htm',
  },
  {
    school: { zh: '成都市实验外国语学校', en: 'Chengdu Experimental Foreign Languages School' },
    degree: { zh: '理科（高中）', en: 'High School (Science)' },
    period: '2018.09 — 2021.06',
    image: '/assets/CDEFLS.jpeg',
    highlight: { zh: '高考 666 / 750，全省 top 0.2%', en: 'Gaokao 666/750, Top 0.2% in Province' },
  },
];

const sectionTitle = {
  zh: { tag: 'Education', heading: '教育背景', courseLabel: '专业课程' },
  en: { tag: 'Education', heading: 'Education', courseLabel: 'Courses' },
};

export default function Education() {
  const { lang } = useLang();
  const title = sectionTitle[lang];

  return (
    <section id="education" className="py-24 md:py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-sm text-coral font-medium tracking-widest uppercase mb-3">{title.tag}</p>
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-dark">
            {title.heading}
          </h2>
        </motion.div>

        <div className="space-y-6">
          {educations.map((edu, index) => (
            <motion.div
              key={edu.school.zh}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-cream-100/60 hover:bg-cream-100 rounded-2xl p-6 md:p-8 transition-all duration-300"
            >
              <div className="flex items-start gap-5">
                <div className="flex-shrink-0 w-14 h-14 md:w-16 md:h-16 rounded-xl overflow-hidden bg-cream-200">
                  <Image
                    src={edu.image}
                    alt={edu.school[lang]}
                    width={64}
                    height={64}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 mb-1">
                    {edu.schoolLink ? (
                      <a
                        href={edu.schoolLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xl font-serif font-semibold text-dark hover:text-coral transition-colors"
                      >
                        {edu.school[lang]}
                      </a>
                    ) : (
                      <h3 className="text-xl font-serif font-semibold text-dark">
                        {edu.school[lang]}
                      </h3>
                    )}
                    <span className="text-sm text-dark-muted">{edu.period}</span>
                  </div>

                  {edu.programLink ? (
                    <a
                      href={edu.programLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-dark-muted hover:text-coral transition-colors"
                    >
                      {edu.degree[lang]}
                    </a>
                  ) : (
                    <p className="text-sm text-dark-muted">{edu.degree[lang]}</p>
                  )}

                  {edu.highlight && (
                    <span className="inline-block mt-3 bg-coral/10 text-coral px-3 py-1 rounded-full text-xs font-medium">
                      {edu.highlight[lang]}
                    </span>
                  )}

                  {edu.courses && (
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {edu.courses.map((course) => (
                        <span
                          key={course.zh}
                          className="bg-cream-50 text-dark-muted px-2.5 py-1 text-xs rounded-full border border-cream-300"
                        >
                          {course[lang]}
                        </span>
                      ))}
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
