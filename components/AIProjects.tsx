'use client';

import { motion } from 'framer-motion';
import { Bot, FileText, ExternalLink, Rss, TrendingUp } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  workflow: string[];
  icon: 'bot' | 'document' | 'rss' | 'trending';
  link?: string;
}

const projects: Project[] = [
  {
    title: 'AI Pulse Tracker',
    description: '智能 AI 动态追踪系统，实时监测全球 AI 领域最新动态、产品发布和技术突破，通过自动化数据收集和 AI 分析提供行业洞察',
    workflow: ['多源数据采集', 'AI 智能分析', '趋势识别', '个性化呈现'],
    icon: 'trending',
    link: 'https://github.com/hugoooo1018/ai-pulse-tracker',
  },
  {
    title: 'Coze 求职邮件 Agent',
    description: '智能化求职邮件生成系统，帮助求职者快速生成个性化求职邮件',
    workflow: ['JD 解析', '简历匹配', '邮件生成'],
    icon: 'bot',
    link: 'https://www.coze.cn/store/agent/7610673588697497646?bot_id=true&bid=6jbaci8a08g19',
  },
  {
    title: '飞书财报机器人',
    description: '自动化财报数据分析机器人，提升财务数据处理效率',
    workflow: ['OpenClaw 框架', 'FinanceMCP 桥接', '数据可视化'],
    icon: 'document',
  },
];

export default function AIProjects() {
  const getIcon = (iconType: string) => {
    switch (iconType) {
      case 'bot':
        return <Bot className="w-7 h-7" />;
      case 'rss':
        return <Rss className="w-7 h-7" />;
      case 'trending':
        return <TrendingUp className="w-7 h-7" />;
      default:
        return <FileText className="w-7 h-7" />;
    }
  };

  return (
    <section className="py-20 px-4 bg-[#f5f5f5]">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-serif font-bold text-[#051c2c] mb-16 text-center"
        >
          AI & Tech Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white p-8 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="w-14 h-14 bg-[#0047bb] flex items-center justify-center text-white flex-shrink-0">
                  {getIcon(project.icon)}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-xl font-serif font-bold text-[#051c2c] mb-2">
                      {project.title}
                    </h3>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0047bb] hover:text-[#003d99] transition-colors flex-shrink-0"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                  <p className="text-[#666666] text-sm">{project.description}</p>
                </div>
              </div>

              <div className="bg-[#f5f5f5] p-5">
                <h4 className="text-xs font-bold text-[#051c2c] mb-3 uppercase tracking-wide">
                  工作流程
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.workflow.map((step, i) => (
                    <span
                      key={step}
                      className="bg-[#0047bb] text-white px-3 py-1.5 text-xs font-medium"
                    >
                      {step}
                    </span>
                  ))}
                </div>
              </div>

              {project.link && (
                <div className="mt-4">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#0047bb] hover:text-[#003d99] font-medium transition-colors text-sm"
                  >
                    访问项目
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
