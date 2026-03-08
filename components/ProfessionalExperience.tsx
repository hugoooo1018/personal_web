'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import Image from 'next/image';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface BulletPoint {
  title: string;
  description: string;
}

interface Project {
  title: string;
  description: string;
  bullets: BulletPoint[];
}

interface Experience {
  company: string;
  role: string;
  period: string;
  image: string;
  tags: string[];
  projects: Project[];
}

const experiences: Experience[] = [
  {
    company: '美团',
    role: '产品运营实习生',
    period: '2025.05 ～ 2025.08',
    image: '/assets/meituan.jpeg',
    tags: ['AI 工作流', 'MECE法则', '异动归因','漏斗模型'],
    projects: [
      {
        title: '识别闪购金刚现有心智，构建场景定位模型找到优势潜力场景，输出流量倾斜和渠道共建策略',
        description: '',
        bullets: [
          {
            title: '用户心智诊断',
            description: '主导 3w 字用户调研分析，引入 AI 工作流完成问题提炼→收敛→逻辑重组，识别 feed 流展示、券机制简化等核心诉求',
          },
          {
            title: '优势场景建模',
            description: '构建"时间×空间×品类"三维模型，基于 TGI 指数识别 8 个高潜力场景（1.5~5 倍于大盘）；运用"渗透×依赖"四象限发现低渗透高依赖场景（依赖度达 75%），整体渗透不足 10% 但复购空间大',
          },
          {
            title: '策略输出',
            description: '输出 4 项 Cross-BU 协同策略，包含流量倾斜和渠道共建',
          },
        ],
      },
      {
        title: '数据分析与异动归因体系搭建，支撑平台×业务双边增长共识',
        description: '',
        bullets: [
          {
            title: '数据监控体系',
            description: '主导维护闪购产品数据指标看板（覆盖 X 项核心指标），输出 10+ 份数据异动复盘报告，建立"数据异常 - 问题定位 - 策略调优"快速响应机制（平均归因时效 1 天）',
          },
          {
            title: '目标共建测算',
            description: '完成推荐产品×闪购共建目标测算，基于用户行为链路漏斗（从曝光到成单 4 个关键节点），搭建 I/O 指标体系（输入指标 10 项、输出指标 2 项）',
          },
        ],
      },
    ],
  },
  {
    company: '字节跳动',
    role: '商业分析实习生',
    period: '2024.12 ～ 2025.04',
    image: '/assets/Bytedance.jpeg',
    tags: ['Python', '机器学习', 'A/B Test', 'SQL'],
    projects: [
      {
        title: '针对印尼市场直播 GMV 增长乏力（H2 CR 下降 5pp），以商家供给分层为抓手，通过腰部激励、头部提质、双开治理三端发力提升整体 GMV',
        description: '',
        bullets: [
          {
            title: '问题拆解与策略定位',
            description: '构建 GMV=Show PV×GPM 拆解框架，下拆发现腰部商家直播时长贡献约 70% 增长 gap；结合用户渗透充分（73%）但直播电商渗透低（14% vs 国内 60%）的市场现状，确定"腰部补贴提时长 + 头部白盒化提质 + 双开治理保生态"的分层策略',
          },
          {
            title: '腰部商家激励计划',
            description: '圈选"GMV 中等×时长短×GPM 高"潜力商家，设计两段式补贴机制（首轮筛选 + 二轮加码 + 流量奖励），搭建日更看板同步进度；实现首轮 ROI=5、二轮 ROI=11，活动商家日均 GMV 增速 40%+',
          },
          {
            title: '关键因子白盒化',
            description: '构建"音画/形象/价格力"等可运营因子库，运用随机森林+SHAP 值 + 双重机器学习，识别私域经营、开播时段、主播表现等 top 影响因子（AUC 0.8+），输出头部主播打分卡协同 BPO 监督提质',
          },
          {
            title: '双开治理体系',
            description: '联合治理/算法团队搭建"摸排 - 轮查 - 算法监控"三级管控体系，实现头部商家双开率从 30% 降至 8%，管控商家 CR 小幅上升，整体 GMV/开播数稳定',
          },
        ],
      },
    ],
  },
];

export default function ProfessionalExperience() {
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  const toggleExpand = (projectTitle: string) => {
    setExpandedProject(expandedProject === projectTitle ? null : projectTitle);
  };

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
          工作经历
        </motion.h2>

        <div className="space-y-12">
          {experiences.map((exp, expIndex) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: expIndex * 0.2 }}
              className="border-t-4 border-[#0047bb] pt-8"
            >
              {/* 公司信息头部 */}
              <div className="flex flex-col md:flex-row items-start gap-6 mb-8">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 md:w-24 md:h-24 relative overflow-hidden">
                    <Image
                      src={exp.image}
                      alt={exp.company}
                      width={96}
                      height={96}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="text-3xl md:text-4xl font-serif font-bold text-[#051c2c] mb-2">
                    {exp.company}
                  </h3>
                  <p className="text-[#666666] text-lg mb-1">{exp.role}</p>
                  <p className="text-[#666666] text-sm">{exp.period}</p>
                </div>

                <div className="flex flex-wrap gap-2 flex-shrink-0">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-[#051c2c] text-white px-4 py-2 text-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* 项目列表 */}
              <div className="space-y-6">
                {exp.projects.map((project, projIndex) => (
                  <div key={projIndex} className="border border-[#e0e0e0]">
                    {/* 项目标题 - 始终可见 */}
                    <div
                      className="bg-[#f5f5f5] p-6 cursor-pointer hover:bg-[#eeeeee] transition-colors"
                      onClick={() => toggleExpand(project.title)}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="bg-[#0047bb] text-white w-8 h-8 flex items-center justify-center text-sm font-bold flex-shrink-0">
                              {projIndex + 1}
                            </span>
                            <h4 className="text-lg md:text-xl font-serif font-bold text-[#051c2c]">
                              {project.title}
                            </h4>
                          </div>
                        </div>
                        <button className="text-[#0047bb] hover:text-[#003d99] transition-colors flex-shrink-0">
                          {expandedProject === project.title ? (
                            <ChevronUp className="w-5 h-5" />
                          ) : (
                            <ChevronDown className="w-5 h-5" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* 展开的 Bullet Points */}
                    {expandedProject === project.title && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="p-6 bg-white">
                          <ul className="space-y-4">
                            {project.bullets.map((bullet, bulletIndex) => (
                              <motion.li
                                key={bulletIndex}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: bulletIndex * 0.1 }}
                                className="flex items-start gap-3"
                              >
                                <span className="text-[#0047bb] font-bold text-lg mt-0.5">
                                  -
                                </span>
                                <div>
                                  <span className="font-bold text-[#051c2c]">
                                    {bullet.title}
                                  </span>
                                  <span className="text-[#666666]">
                                    ：{bullet.description}
                                  </span>
                                </div>
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
