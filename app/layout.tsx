import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "胡修齐 | 数据建模与商业分析个人网站",
  description: "用数据建模驱动业务增长，用 AI Agent 重塑工作流程。香港科技大学数据建模硕士，寻求数据科学/商业分析相关机会。",
  keywords: ["数据建模", "商业分析", "AI Agent", "Python", "机器学习", "香港科技大学"],
  authors: [{ name: "胡修齐" }],
  openGraph: {
    title: "胡修齐 | 数据建模与商业分析个人网站",
    description: "用数据建模驱动业务增长，用 AI Agent 重塑工作流程。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
