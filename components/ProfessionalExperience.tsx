'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import { useLang } from './LanguageContext';

interface BulletPoint {
  title: { zh: string; en: string };
  description: { zh: string; en: string };
}

interface Project {
  title: { zh: string; en: string };
  bullets: BulletPoint[];
}

interface Experience {
  company: { zh: string; en: string };
  role: { zh: string; en: string };
  period: string;
  image: string;
  tags: string[];
  projects: Project[];
}

const experiences: Experience[] = [
  {
    company: { zh: '美团', en: 'Meituan' },
    role: { zh: '产品运营实习生', en: 'Product Operations Intern' },
    period: '2025.05 — 2025.08',
    image: '/assets/meituan.jpeg',
    tags: ['AI Workflow', 'MECE', 'Root Cause Analysis', 'Funnel Model'],
    projects: [
      {
        title: {
          zh: '闪购场景定位模型与流量倾斜策略',
          en: 'Flash-buy Scene Positioning Model & Traffic Strategy',
        },
        bullets: [
          {
            title: { zh: '用户心智诊断', en: 'User Mindset Diagnosis' },
            description: {
              zh: '主导 3w 字用户调研分析，引入 AI 工作流完成问题提炼→收敛→逻辑重组，识别 feed 流展示、券机制简化等核心诉求',
              en: 'Led 30k-word user research analysis, leveraged AI workflow for problem extraction → convergence → logical restructuring, identifying core demands in feed display and coupon simplification',
            },
          },
          {
            title: { zh: '优势场景建模', en: 'Advantage Scene Modeling' },
            description: {
              zh: '构建"时间×空间×品类"三维模型，基于 TGI 指数识别 8 个高潜力场景（1.5~5 倍于大盘）；运用"渗透×依赖"四象限发现低渗透高依赖场景（依赖度达 75%），整体渗透不足 10% 但复购空间大',
              en: 'Built "Time × Space × Category" 3D model, identified 8 high-potential scenes via TGI index (1.5–5× above benchmark); discovered low-penetration high-dependency scenes (75% dependency) with <10% penetration but strong repurchase potential',
            },
          },
          {
            title: { zh: '策略输出', en: 'Strategy Output' },
            description: {
              zh: '输出 4 项 Cross-BU 协同策略，包含流量倾斜和渠道共建',
              en: 'Delivered 4 cross-BU collaboration strategies including traffic allocation and channel co-building',
            },
          },
        ],
      },
      {
        title: {
          zh: '数据分析与异动归因体系搭建',
          en: 'Data Analytics & Anomaly Attribution System',
        },
        bullets: [
          {
            title: { zh: '数据监控体系', en: 'Data Monitoring System' },
            description: {
              zh: '主导维护闪购产品数据指标看板，输出 10+ 份数据异动复盘报告，建立快速响应机制（平均归因时效 1 天）',
              en: 'Maintained flash-buy product KPI dashboard, delivered 10+ anomaly review reports, established rapid response mechanism (avg. attribution time: 1 day)',
            },
          },
          {
            title: { zh: '目标共建测算', en: 'Target Co-building' },
            description: {
              zh: '完成推荐产品×闪购共建目标测算，基于用户行为链路漏斗（从曝光到成单 4 个关键节点），搭建 I/O 指标体系（输入指标 10 项、输出指标 2 项）',
              en: 'Completed recommendation × flash-buy target estimation based on user behavior funnel (4 key stages from impression to purchase), built I/O metrics system (10 input, 2 output metrics)',
            },
          },
        ],
      },
    ],
  },
  {
    company: { zh: '字节跳动', en: 'ByteDance' },
    role: { zh: '商业分析实习生', en: 'Business Analytics Intern' },
    period: '2024.12 — 2025.04',
    image: '/assets/Bytedance.jpeg',
    tags: ['Python', 'Machine Learning', 'A/B Test', 'SQL'],
    projects: [
      {
        title: {
          zh: '印尼直播 GMV 增长策略：商家分层运营体系',
          en: 'Indonesia Livestream GMV Growth: Merchant Tiered Operations',
        },
        bullets: [
          {
            title: { zh: '问题拆解与策略定位', en: 'Problem Decomposition & Strategy' },
            description: {
              zh: '构建 GMV=Show PV×GPM 拆解框架，下拆发现腰部商家直播时长贡献约 70% 增长 gap；确定"腰部补贴提时长 + 头部白盒化提质 + 双开治理保生态"的分层策略',
              en: 'Built GMV = Show PV × GPM decomposition framework, found mid-tier merchants contributing ~70% growth gap; defined tiered strategy: mid-tier subsidy → head whitebox optimization → dual-stream governance',
            },
          },
          {
            title: { zh: '腰部商家激励计划', en: 'Mid-tier Merchant Incentive Program' },
            description: {
              zh: '圈选潜力商家，设计两段式补贴机制；实现首轮 ROI=5、二轮 ROI=11，活动商家日均 GMV 增速 40%+',
              en: 'Selected potential merchants, designed two-phase subsidy mechanism; achieved Round 1 ROI=5, Round 2 ROI=11, participating merchants daily GMV growth 40%+',
            },
          },
          {
            title: { zh: '关键因子白盒化', en: 'Key Factor Whitebox Analysis' },
            description: {
              zh: '运用随机森林+SHAP 值 + 双重机器学习，识别私域经营、开播时段、主播表现等 top 影响因子（AUC 0.8+），输出头部主播打分卡',
              en: 'Applied Random Forest + SHAP + Double ML to identify top factors: private traffic, broadcast timing, host performance (AUC 0.8+); delivered top-host scorecard',
            },
          },
          {
            title: { zh: '双开治理体系', en: 'Dual-stream Governance' },
            description: {
              zh: '联合治理/算法团队搭建三级管控体系，实现头部商家双开率从 30% 降至 8%，管控商家 CR 小幅上升',
              en: 'Collaborated with governance/algorithm teams to build 3-tier control system, reducing top-merchant dual-stream rate from 30% to 8% with slight CR increase',
            },
          },
        ],
      },
    ],
  },
];

const sectionTitle = {
  zh: { tag: 'Experience', heading: '工作经历' },
  en: { tag: 'Experience', heading: 'Professional Experience' },
};

export default function ProfessionalExperience() {
  const [expandedProject, setExpandedProject] = useState<string | null>(null);
  const { lang } = useLang();
  const title = sectionTitle[lang];

  const toggleExpand = (key: string) => {
    setExpandedProject(expandedProject === key ? null : key);
  };

  return (
    <section id="experience" className="py-24 md:py-32 px-6 bg-cream-100/40">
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

        <div className="space-y-12">
          {experiences.map((exp, expIndex) => (
            <motion.div
              key={exp.company.zh}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: expIndex * 0.15 }}
            >
              <div className="flex items-start gap-5 mb-6">
                <div className="flex-shrink-0 w-14 h-14 rounded-xl overflow-hidden bg-cream-200">
                  <Image
                    src={exp.image}
                    alt={exp.company[lang]}
                    width={56}
                    height={56}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1">
                    <h3 className="text-xl font-serif font-semibold text-dark">
                      {exp.company[lang]}
                    </h3>
                    <span className="text-sm text-dark-muted">{exp.period}</span>
                  </div>
                  <p className="text-sm text-dark-muted mt-0.5">{exp.role[lang]}</p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-dark text-cream-50 px-2.5 py-0.5 text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="ml-0 md:ml-[76px] space-y-3">
                {exp.projects.map((project, projIndex) => {
                  const key = `${exp.company.zh}-${projIndex}`;
                  return (
                    <div
                      key={projIndex}
                      className="bg-cream-50 rounded-xl border border-cream-300/60 overflow-hidden"
                    >
                      <button
                        className="w-full text-left p-5 flex items-start justify-between gap-3 hover:bg-cream-100/50 transition-colors"
                        onClick={() => toggleExpand(key)}
                      >
                        <span className="text-sm font-medium text-dark leading-relaxed">
                          {project.title[lang]}
                        </span>
                        <motion.span
                          animate={{ rotate: expandedProject === key ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                          className="flex-shrink-0 mt-0.5"
                        >
                          <ChevronDown className="w-4 h-4 text-dark-muted" />
                        </motion.span>
                      </button>

                      <AnimatePresence>
                        {expandedProject === key && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <div className="px-5 pb-5 border-t border-cream-300/60">
                              <ul className="space-y-4 pt-4">
                                {project.bullets.map((bullet, bulletIndex) => (
                                  <motion.li
                                    key={bulletIndex}
                                    initial={{ opacity: 0, y: 5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: bulletIndex * 0.08 }}
                                    className="flex items-start gap-3"
                                  >
                                    <span className="w-1.5 h-1.5 rounded-full bg-coral mt-2 flex-shrink-0" />
                                    <div className="text-sm">
                                      <span className="font-medium text-dark">
                                        {bullet.title[lang]}
                                      </span>
                                      <span className="text-dark-muted">
                                        {lang === 'zh' ? '：' : ': '}{bullet.description[lang]}
                                      </span>
                                    </div>
                                  </motion.li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
