# 胡修齐个人作品集网站

这是一个使用 Next.js 14 和 Tailwind CSS 构建的高性能个人作品集网站，专为招聘人员优化。

## 🎯 核心特点

- **数据驱动极简设计**：专业、清晰、高对比度的视觉风格
- **SEO 优化**：完整的 metadata 配置，提升搜索引擎可见性
- **响应式设计**：完美适配移动端和桌面端
- **流畅动画**：使用 Framer Motion 提供优雅的交互体验
- **静态生成**：全 SSG 架构，确保极致加载速度

## 🛠️ 技术栈

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel

## 📦 项目结构

```
portfolio/
├── app/
│   ├── layout.tsx       # 根布局（含 SEO 配置）
│   ├── page.tsx         # 主页面
│   └── globals.css      # 全局样式
├── components/
│   ├── Hero.tsx         # 首屏展示
│   ├── Education.tsx    # 教育背景
│   ├── ProfessionalExperience.tsx  # 工作经历
│   ├── AIProjects.tsx   # AI 项目展示
│   └── Contact.tsx      # 联系方式
├── public/
│   └── assets/          # 图片资源
└── vercel.json          # Vercel 部署配置
```

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 运行开发服务器

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 预览网站

### 3. 构建生产版本

```bash
npm run build
```

## 🌐 Vercel 部署指南

### 方法一：通过 Vercel CLI（推荐）

1. **安装 Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **登录 Vercel**
   ```bash
   vercel login
   ```
   选择 GitHub / GitLab / Bitbucket 或邮箱登录

3. **部署项目**
   ```bash
   cd portfolio
   vercel
   ```
   - 首次部署：按提示确认项目名称和配置
   - 后续更新：直接运行 `vercel` 即可

4. **生产环境部署**
   ```bash
   vercel --prod
   ```

### 方法二：通过 GitHub 集成

1. **推送到 GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/你的用户名/你的仓库名.git
   git push -u origin main
   ```

2. **在 Vercel 导入项目**
   - 访问 [vercel.com](https://vercel.com)
   - 点击 "Add New Project"
   - 选择 "Import Git Repository"
   - 选择你的 GitHub 仓库
   - 点击 "Deploy"

3. **自动部署**
   - 之后每次推送到 main 分支都会自动部署

### 方法三：通过 Vercel Dashboard

1. 访问 [vercel.com](https://vercel.com)
2. 点击 "Add New Project"
3. 选择 "Continue with Third Party" 或手动上传
4. 配置项目设置（框架自动检测为 Next.js）
5. 点击 "Deploy"

## 📊 网站内容

### 1. Hero Section
- 个人照片展示
- 主标题和 Slogan
- 一键复制邮箱功能

### 2. Education
- 香港科技大学（硕士）
- 同济大学（本科）
- 成都市实验外国语学校（高中）

### 3. Professional Experience
- **字节跳动**：商业分析实习
  - ROI 高达 11
  - GMV 增速 40%+
  - AUC 0.8+
  
- **美团**：产品运营实习
  - 归因时效 1 天
  - TGI 1.5~5 倍

### 4. AI & Tech Projects
- Coze 求职邮件 Agent
- 飞书财报机器人

## 🎨 自定义

### 修改联系方式
编辑 `components/Contact.tsx` 中的电话和 GitHub 链接

### 更新项目图片
替换 `public/assets/` 目录下的对应图片文件

### 调整配色方案
修改 `tailwind.config.ts` 中的 `primary` 颜色配置

## 📝 常用命令

```bash
# 开发模式
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm start

# 代码检查
npm run lint
```

## 📄 License

MIT

---

**期待有机会与您聊聊数据与 AI 的可能性！**

联系方式：hugocandoit@163.com
