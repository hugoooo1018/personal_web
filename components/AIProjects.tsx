'use client';

import { motion } from 'framer-motion';
import { Bot, FileText } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  workflow: string[];
  icon: 'bot' | 'document';
}

const projects: Project[] = [
  {
    title: 'Coze 求职邮件 Agent',
    description: '智能化求职邮件生成系统，帮助求职者快速生成个性化求职邮件',
    workflow: ['JD 解析', '简历匹配', '邮件生成'],
    icon: 'bot',
  },
  {
    title: '飞书财报机器人',
    description: '自动化财报数据分析机器人，提升财务数据处理效率',
    workflow: ['OpenClaw 框架', 'FinanceMCP 桥接', '数据可视化'],
    icon: 'document',
  },
];

export default function AIProjects() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12"
        >
          AI & Tech Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-gradient-to-br from-primary-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-primary-100"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary-600 flex items-center justify-center text-white flex-shrink-0">
                  {project.icon === 'bot' ? (
                    <Bot className="w-6 h-6" />
                  ) : (
                    <FileText className="w-6 h-6" />
                  )}
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-600">{project.description}</p>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4">
                <h4 className="text-sm font-semibold text-gray-700 mb-3">
                  工作流程
                </h4>
                <div className="flex flex-wrap items-center gap-2">
                  {project.workflow.map((step, i) => (
                    <div key={step} className="flex items-center gap-2">
                      <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium">
                        {step}
                      </span>
                      {i < project.workflow.length - 1 && (
                        <span className="text-gray-400">→</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
