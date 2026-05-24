# 塔罗牌学习平台

一个专为零基础学习者设计的塔罗牌学习平台，通过33节精心设计的课程，帮助用户从完全不了解塔罗牌到能够独立进行塔罗牌解读。

## ✨ 特色功能

- 📚 **33节课程**：7个模块，从基础到进阶
- 🃏 **78张卡牌**：完整韦特塔罗牌图鉴
- 🎯 **互动测验**：牌义匹配、看图识牌、情境选择
- 📝 **学习日记**：记录学习心得和解牌练习
- 🔮 **每日抽牌**：每日一牌，反思当下
- 📊 **进度追踪**：学习统计和连续学习天数
- 🔐 **用户系统**：登录注册，数据云端同步
- 📡 **离线支持**：Service Worker 缓存，离线可用

## 🛠️ 技术栈

| 类别 | 技术 |
|------|------|
| 前端框架 | [Astro](https://astro.build/) |
| UI 组件 | 原生 HTML/CSS + JavaScript |
| 样式系统 | CSS 变量 + 自定义设计系统 |
| 数据存储 | [Supabase](https://supabase.com/) |
| 用户认证 | Supabase Auth |
| 部署平台 | [Netlify](https://www.netlify.com/) |

## 🚀 快速开始

### 前置条件

- Node.js 18+
- npm 或 yarn

### 安装

```bash
# 克隆项目
git clone https://github.com/Felixnoo/roll_with_rarot.git
cd roll_with_rarot

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

访问 http://localhost:3000 查看项目

### 构建

```bash
# 构建生产版本
npm run build

# 预览构建结果
npm run preview
```

## 📁 项目结构

```
roll_with_rarot/
├── .opencode/plans/           # 开发计划文档
├── assets/images/tarot_cards/ # 塔罗牌图片（79张）
├── public/                    # 静态资源
│   ├── sw.js                 # Service Worker
│   └── offline.html          # 离线页面
├── src/
│   ├── components/           # 可重用组件
│   ├── data/                 # 数据文件
│   │   ├── cards.ts          # 78张牌数据
│   │   └── courses.ts        # 33节课程数据
│   ├── layouts/              # 页面布局
│   │   ├── Layout.astro      # 主布局
│   │   └── LessonLayout.astro # 课程布局
│   ├── lib/                  # 工具函数
│   │   ├── supabase.ts       # Supabase 客户端
│   │   ├── auth.ts           # 认证管理
│   │   ├── sync.ts           # 数据同步
│   │   ├── realtime.ts       # 实时订阅
│   │   └── offline.ts        # 离线支持
│   ├── pages/                # 页面路由
│   │   ├── index.astro       # 首页
│   │   ├── auth/             # 认证页面
│   │   ├── cards/            # 卡牌库
│   │   ├── courses/          # 课程
│   │   ├── daily/            # 每日抽牌
│   │   ├── journal/          # 学习日记
│   │   ├── profile/          # 个人中心
│   │   ├── quiz/             # 测验
│   │   └── settings/         # 设置
│   └── styles/               # 样式文件
│       ├── variables.css     # CSS 变量
│       ├── global.css        # 全局样式
│       └── components.css    # 组件样式
├── .env                      # 环境变量
├── .gitignore                # Git 忽略文件
├── astro.config.mjs          # Astro 配置
├── package.json              # 项目依赖
├── tsconfig.json             # TypeScript 配置
└── README.md                 # 项目说明
```

## ⚙️ 配置

### 环境变量

复制 `.env.example` 为 `.env`：

```bash
cp .env.example .env
```

然后编辑 `.env` 文件，填入您的 Supabase 配置：

```env
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=your-anon-key
```

> ⚠️ **注意**：`.env` 文件已被 `.gitignore` 忽略，不会推送到 GitHub。

### Supabase 配置

1. 登录 [Supabase Dashboard](https://supabase.com/dashboard)
2. 创建项目
3. 在 SQL Editor 中执行 `.opencode/plans/database-schema.md` 中的 SQL 代码
4. 启用 Realtime 功能

详细配置请参考 `.opencode/plans/database-schema.md`

## 📦 部署

### Netlify 部署

1. 推送代码到 GitHub
2. 登录 [Netlify](https://app.netlify.com/)
3. 导入项目
4. 配置构建设置：
   - Build command: `npm run build`
   - Publish directory: `dist`
5. 配置环境变量
6. 部署

详细部署指南请参考 `.opencode/plans/deployment-guide.md`

## 📚 文档

| 文档 | 说明 |
|------|------|
| [数据库设计](.opencode/plans/database-schema.md) | Supabase 数据库表结构 |
| [设计系统](.opencode/plans/design-system.md) | 视觉设计规范 |
| [课程大纲](.opencode/plans/curriculum-outline.md) | 33节课程内容 |
| [开发计划](.opencode/plans/development-plan.md) | 功能开发计划 |
| [部署指南](.opencode/plans/deployment-guide.md) | Netlify 部署教程 |

## 🎨 设计风格

- **风格**：神秘学风格
- **主色调**：深邃夜空 (#0a0a12) + 古老黄金 (#d4af37)
- **字体**：Noto Serif SC + Playfair Display
- **特效**：发光效果、翻牌动画、浮动动画

## 📱 功能截图

### 首页
- 英雄区域展示
- 功能特色介绍
- 课程体系预览

### 卡牌库
- 78张牌完整展示
- 按类型/花色筛选
- 卡牌详情页面

### 每日抽牌
- 洗牌动画
- 翻牌动画
- 关键词和反思提示

### 测验
- 牌义匹配
- 看图识牌
- 情境选择

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 🙏 致谢

- [韦特塔罗牌](https://en.wikipedia.org/wiki/Rider-Waite_tarot_deck) - 卡牌设计
- [Astro](https://astro.build/) - 前端框架
- [Supabase](https://supabase.com/) - 后端服务
- [Netlify](https://www.netlify.com/) - 部署平台

---

**开始你的塔罗牌学习之旅吧！** 🔮
