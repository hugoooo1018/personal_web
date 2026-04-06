'use client';

import { motion } from 'framer-motion';
import { Bot, FileText, TrendingUp, ArrowUpRight } from 'lucide-react';
import { useLang } from './LanguageContext';

interface Project {
  title: { zh: string; en: string };
  description: { zh: string; en: string };
  workflow: { zh: string; en: string }[];
  icon: 'bot' | 'document' | 'trending';
  link?: string;
}

const projects: Project[] = [
  {
    title: { zh: 'AI Pulse Tracker', en: 'AI Pulse Tracker' },
    description: {
      zh: '智能 AI 动态追踪系统，实时监测全球 AI 领域最新动态、产品发布和技术突破，通过自动化数据收集和 AI 分析提供行业洞察',
      en: 'Intelligent AI news tracker that monitors global AI developments, product launches, and breakthroughs in real-time through automated data collection and AI-powered analysis',
    },
    workflow: [
      { zh: '多源数据采集', en: 'Multi-source Collection' },
      { zh: 'AI 智能分析', en: 'AI Analysis' },
      { zh: '趋势识别', en: 'Trend Detection' },
      { zh: '个性化呈现', en: 'Personalized Display' },
    ],
    icon: 'trending',
    link: 'https://github.com/hugoooo1018/ai-pulse-tracker',
  },
  {
    title: { zh: 'Coze 求职邮件 Agent', en: 'Coze Job Application Agent' },
    description: {
      zh: '智能化求职邮件生成系统，帮助求职者快速生成个性化求职邮件',
      en: 'AI-powered job application email generator that helps candidates create personalized outreach emails',
    },
    workflow: [
      { zh: 'JD 解析', en: 'JD Parsing' },
      { zh: '简历匹配', en: 'Resume Matching' },
      { zh: '邮件生成', en: 'Email Generation' },
    ],
    icon: 'bot',
    link: 'https://www.coze.cn/store/agent/7610673588697497646?bot_id=true&bid=6jbaci8a08g19',
  },
  {
    title: { zh: '飞书财报机器人', en: 'Lark Financial Report Bot' },
    description: {
      zh: '自动化财报数据分析机器人，提升财务数据处理效率',
      en: 'Automated financial report analysis bot that streamlines financial data processing',
    },
    workflow: [
      { zh: 'OpenClaw 框架', en: 'OpenClaw Framework' },
      { zh: 'FinanceMCP 桥接', en: 'FinanceMCP Bridge' },
      { zh: '数据可视化', en: 'Data Visualization' },
    ],
    icon: 'document',
  },
];

const sectionTitle = {
  zh: { tag: 'Projects', heading: 'AI & Tech 项目' },
  en: { tag: 'Projects', heading: 'AI & Tech Projects' },
};

export default function AIProjects() {
  const { lang } = useLang();
  const title = sectionTitle[lang];

  const getIcon = (iconType: string) => {
    switch (iconType) {
      case 'bot':
        return <Bot className="w-5 h-5" />;
      case 'trending':
        return <TrendingUp className="w-5 h-5" />;
      default:
        return <FileText className="w-5 h-5" />;
    }
  };

  return (
    <section id="projects" className="py-24 md:py-32 px-6">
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

        <div className="grid md:grid-cols-3 gap-4">
          {projects.map((project, index) => (
            <motion.div
              key={project.title.zh}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-cream-100/60 hover:bg-cream-100 rounded-2xl p-6 transition-all duration-300 flex flex-col"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-coral/10 text-coral flex items-center justify-center">
                  {getIcon(project.icon)}
                </div>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-dark-muted hover:text-coral transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>

              <h3 className="text-base font-semibold text-dark mb-2">
                {project.title[lang]}
              </h3>
              <p className="text-sm text-dark-muted leading-relaxed mb-5 flex-1">
                {project.description[lang]}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {project.workflow.map((step) => (
                  <span
                    key={step.zh}
                    className="bg-cream-50 text-dark-muted px-2.5 py-1 text-xs rounded-full border border-cream-300"
                  >
                    {step[lang]}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
