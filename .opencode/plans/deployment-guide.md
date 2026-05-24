# Netlify 部署指南

## 概述

本指南将帮助您将塔罗牌学习平台部署到 Netlify，让其他人可以方便地访问和体验您的项目。

## 前置条件

### 1. 准备工作

在开始部署之前，您需要：

1. **GitHub 账户**：用于存储项目代码
2. **Netlify 账户**：用于部署网站
3. **Supabase 项目**：用于数据存储和用户认证
4. **Node.js 环境**：用于本地开发和构建

### 2. 项目准备

确保您的项目：

1. 代码已推送到 GitHub 仓库
2. 项目可以本地正常运行
3. 所有功能已测试通过
4. 环境变量已配置

---

## 第一步：GitHub 仓库设置

### 1.1 创建 GitHub 仓库

1. 登录 GitHub
2. 点击右上角的 "+" 按钮，选择 "New repository"
3. 填写仓库信息：
   - **Repository name**：`roll_with_rarot`（或您喜欢的名称）
   - **Description**：塔罗牌学习平台
   - **Visibility**：选择 Public 或 Private
4. 点击 "Create repository" 按钮

### 1.2 推送代码到 GitHub

在项目目录中执行以下命令：

```bash
# 初始化 Git 仓库（如果还没有）
git init

# 添加所有文件
git add .

# 提交更改
git commit -m "Initial commit: 塔罗牌学习平台"

# 添加远程仓库
git remote add origin https://github.com/您的用户名/roll_with_rarot.git

# 推送到 GitHub
git push -u origin main
```

### 1.3 验证推送

1. 刷新 GitHub 仓库页面
2. 确认所有文件已成功推送
3. 检查文件结构是否正确

---

## 第二步：Netlify 账户设置

### 2.1 注册 Netlify 账户

1. 访问 [netlify.com](https://www.netlify.com/)
2. 点击 "Sign up" 按钮
3. 选择注册方式：
   - **GitHub**：使用 GitHub 账户登录（推荐）
   - **Email**：使用邮箱注册
4. 完成注册流程

### 2.2 授权 GitHub 访问

1. 登录 Netlify
2. 点击右上角的头像，选择 "User settings"
3. 在左侧菜单选择 "OAuth"
4. 点击 "Install on GitHub" 按钮
5. 授权 Netlify 访问您的 GitHub 仓库

---

## 第三步：创建 Netlify 站点

### 3.1 创建新站点

1. 登录 Netlify Dashboard
2. 点击 "Add new site" 按钮
3. 选择 "Import an existing project"

### 3.2 选择 GitHub 仓库

1. 选择 "Deploy with GitHub"
2. 授权 Netlify 访问 GitHub
3. 选择您的仓库：`roll_with_rarot`

### 3.3 配置构建设置

填写以下配置：

**Build command**：
```bash
npm run build
```

**Publish directory**：
```
dist
```

**Node version**（在 Environment variables 中设置）：
```
NODE_VERSION = 18
```

### 3.4 部署站点

1. 点击 "Deploy site" 按钮
2. 等待构建完成（通常需要 2-5 分钟）
3. 构建完成后，您会看到一个随机生成的 URL（如 `https://random-name.netlify.app`）

---

## 第四步：配置自定义域名（可选）

### 4.1 购买域名

如果您没有域名，可以从以下服务商购买：

- **Namecheap**：价格实惠
- **Google Domains**：界面简洁
- **GoDaddy**：知名服务商
- **阿里云**：国内服务商

### 4.2 添加自定义域名

1. 在 Netlify Dashboard 中，选择您的站点
2. 点击 "Domain settings"
3. 点击 "Add custom domain"
4. 输入您的域名（如 `tarot-learning.com`）
5. 点击 "Verify" 按钮

### 4.3 配置 DNS

根据 Netlify 的提示，配置 DNS 记录：

**方法一：使用 Netlify DNS（推荐）**

1. 在域名注册商处，将 DNS 服务器更改为 Netlify 提供的 DNS 服务器
2. 等待 DNS 传播（通常需要 24-48 小时）

**方法二：使用 CNAME 记录**

1. 在域名注册商处，添加 CNAME 记录：
   - **Name**：`www`（或您想要的子域名）
   - **Value**：`your-site-name.netlify.app`
2. 等待 DNS 传播

### 4.4 启用 HTTPS

1. 在 Netlify Dashboard 中，选择您的站点
2. 点击 "Domain settings"
3. 点击 "HTTPS"
4. 点击 "Verify DNS configuration"
5. 等待 SSL 证书生成（通常需要几分钟）
6. 启用 "Force HTTPS" 选项

---

## 第五步：配置环境变量

### 5.1 获取 Supabase 配置

1. 登录 Supabase Dashboard
2. 选择您的项目
3. 进入 "Settings" -> "API"
4. 复制以下信息：
   - **Project URL**：`https://lpaeqkxycvpriifhqjlt.supabase.co`
   - **anon public key**：`sb_publishable_eskgJ3sRULzNVET2GdEfpg_vrd2dZdu`

### 5.2 在 Netlify 中配置环境变量

1. 在 Netlify Dashboard 中，选择您的站点
2. 点击 "Site settings"
3. 在左侧菜单选择 "Environment variables"
4. 点击 "Add a variable" 按钮
5. 添加以下变量：

**变量 1：**
- **Key**：`SUPABASE_URL`
- **Value**：`https://lpaeqkxycvpriifhqjlt.supabase.co`
- **Scopes**：选择所有选项

**变量 2：**
- **Key**：`SUPABASE_ANON_KEY`
- **Value**：`sb_publishable_eskgJ3sRULzNVET2GdEfpg_vrd2dZdu`
- **Scopes**：选择所有选项

### 5.3 重新部署站点

1. 点击 "Deploys" 选项卡
2. 点击 "Trigger deploy" 按钮
3. 选择 "Deploy site"
4. 等待构建完成

---

## 第六步：配置 Supabase 数据库

### 6.1 创建数据库表

1. 登录 Supabase Dashboard
2. 选择您的项目
3. 进入 "SQL Editor"
4. 复制以下 SQL 代码并执行：

```sql
-- 学习进度表
CREATE TABLE learning_progress (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  module_id INTEGER NOT NULL,
  lesson_id INTEGER NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  completed_at TIMESTAMP WITH TIME ZONE,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, module_id, lesson_id)
);

-- 每日抽牌记录表
CREATE TABLE daily_draws (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  card_id VARCHAR(50) NOT NULL,
  draw_date DATE NOT NULL DEFAULT CURRENT_DATE,
  is_reversed BOOLEAN DEFAULT FALSE,
  keywords TEXT[],
  reflection TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, draw_date)
);

-- 学习日记表
CREATE TABLE learning_journal (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  entry_type VARCHAR(50) NOT NULL,
  related_card_id VARCHAR(50),
  related_lesson_id INTEGER,
  tags TEXT[],
  is_public BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 测验成绩表
CREATE TABLE quiz_scores (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  quiz_type VARCHAR(50) NOT NULL,
  score INTEGER NOT NULL,
  total_questions INTEGER NOT NULL,
  correct_answers INTEGER NOT NULL,
  time_taken INTEGER,
  wrong_answers JSONB,
  lesson_id INTEGER,
  completed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 用户偏好设置表
CREATE TABLE user_preferences (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  display_name VARCHAR(100),
  avatar_url TEXT,
  theme VARCHAR(20) DEFAULT 'mystical',
  language VARCHAR(10) DEFAULT 'zh-CN',
  notification_settings JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 用户统计表
CREATE TABLE user_stats (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  total_lessons_completed INTEGER DEFAULT 0,
  total_quizzes_taken INTEGER DEFAULT 0,
  average_quiz_score DECIMAL(5,2) DEFAULT 0,
  total_cards_drawn INTEGER DEFAULT 0,
  streak_days INTEGER DEFAULT 0,
  last_activity_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 启用行级安全策略
ALTER TABLE learning_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_draws ENABLE ROW LEVEL SECURITY;
ALTER TABLE learning_journal ENABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_stats ENABLE ROW LEVEL SECURITY;

-- 创建安全策略
CREATE POLICY "Users can view own learning progress" ON learning_progress
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own learning progress" ON learning_progress
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own learning progress" ON learning_progress
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own learning progress" ON learning_progress
  FOR DELETE USING (auth.uid() = user_id);

-- 为其他表创建类似策略...

-- 更新 updated_at 字段的函数
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- 为需要的表创建触发器
CREATE TRIGGER update_learning_progress_updated_at
  BEFORE UPDATE ON learning_progress
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_learning_journal_updated_at
  BEFORE UPDATE ON learning_journal
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_preferences_updated_at
  BEFORE UPDATE ON user_preferences
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_stats_updated_at
  BEFORE UPDATE ON user_stats
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- 创建新用户时自动创建统计和偏好记录的函数
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO user_stats (user_id) VALUES (NEW.id);
  INSERT INTO user_preferences (user_id) VALUES (NEW.id);
  RETURN NEW;
END;
$$ language 'plpgsql';

-- 创建触发器
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();
```

### 6.2 配置认证设置

1. 在 Supabase Dashboard 中，进入 "Authentication"
2. 进入 "Providers" 选项卡
3. 确保 "Email" 提供商已启用
4. 配置以下设置：
   - **Enable email confirmations**：根据需要启用
   - **Enable email change confirmations**：根据需要启用
   - **Secure email change**：根据需要启用

### 6.3 测试数据库连接

1. 在 Supabase Dashboard 中，进入 "Table Editor"
2. 检查所有表是否已创建
3. 尝试插入测试数据
4. 验证数据是否正确存储

---

## 第七步：配置持续部署

### 7.1 启用自动部署

Netlify 默认启用自动部署，当您推送代码到 GitHub 时，会自动触发构建和部署。

### 7.2 配置部署通知

1. 在 Netlify Dashboard 中，选择您的站点
2. 点击 "Site settings"
3. 在左侧菜单选择 "Build & deploy"
4. 点击 "Deploy notifications"
5. 添加通知：
   - **Email**：部署成功/失败时发送邮件
   - **Slack**：集成 Slack 通知（可选）
   - **Webhook**：自定义 webhook（可选）

### 7.3 配置分支部署

1. 在 Netlify Dashboard 中，选择您的站点
2. 点击 "Site settings"
3. 在左侧菜单选择 "Build & deploy"
4. 点击 "Continuous deployment"
5. 配置分支设置：
   - **Production branch**：`main`
   - **Deploy previews**：启用 PR 预览
   - **Branch deploys**：配置其他分支

---

## 第八步：性能优化

### 8.1 启用 CDN

Netlify 自动启用 CDN，但您可以进一步优化：

1. 在 Netlify Dashboard 中，选择您的站点
2. 点击 "Site settings"
3. 在左侧菜单选择 "Build & deploy"
4. 点击 "Post processing"
5. 启用以下选项：
   - **Asset optimization**：压缩 CSS、JS、图片
   - **Pretty URLs**：美化 URL
   - **Prerendering**：预渲染页面

### 8.2 配置缓存

1. 在项目根目录创建 `netlify.toml` 文件：

```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "18"

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-XSS-Protection = "1; mode=block"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"

[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/*.js"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/*.css"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### 8.3 启用压缩

Netlify 默认启用 Gzip 压缩，但您可以验证：

1. 在浏览器中打开开发者工具
2. 切换到 "Network" 选项卡
3. 刷新页面
4. 检查响应头中的 `Content-Encoding` 是否为 `gzip`

---

## 第九步：监控与分析

### 9.1 启用 Netlify Analytics

1. 在 Netlify Dashboard 中，选择您的站点
2. 点击 "Analytics"
3. 启用 Netlify Analytics（免费版提供基本功能）
4. 查看访问统计、页面浏览量、流量来源等

### 9.2 集成 Google Analytics（可选）

1. 创建 Google Analytics 账户
2. 获取跟踪 ID（如 `G-XXXXXXXXXX`）
3. 在项目中添加跟踪代码：

```html
<!-- 在 index.html 的 <head> 标签中添加 -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### 9.3 监控错误

1. 在 Netlify Dashboard 中，选择您的站点
2. 点击 "Functions"（如果使用 Netlify Functions）
3. 查看函数日志和错误
4. 配置错误通知

---

## 第十步：维护与更新

### 10.1 定期更新依赖

```bash
# 检查过时的依赖
npm outdated

# 更新依赖
npm update

# 更新 package.json
npm audit fix
```

### 10.2 备份数据

1. 定期备份 Supabase 数据库
2. 在 Supabase Dashboard 中，进入 "Settings" -> "Database"
3. 点击 "Backups" 选项卡
4. 创建手动备份或配置自动备份

### 10.3 监控性能

1. 使用 Lighthouse 测试网站性能
2. 在 Chrome DevTools 中运行 Lighthouse
3. 根据建议优化性能
4. 定期监控 Core Web Vitals

### 10.4 更新内容

1. 添加新的课程内容
2. 更新测验题目
3. 优化现有内容
4. 收集用户反馈并改进

---

## 常见问题解答

### Q1：部署失败怎么办？

**A1：检查以下几点**
1. 确认构建命令正确：`npm run build`
2. 确认发布目录正确：`dist`
3. 检查环境变量是否配置正确
4. 查看构建日志，找到错误信息

### Q2：网站访问速度慢怎么办？

**A2：优化建议**
1. 启用 Netlify CDN
2. 压缩图片和资源
3. 启用浏览器缓存
4. 使用懒加载技术

### Q3：如何更新网站内容？

**A3：更新流程**
1. 在本地修改代码
2. 推送到 GitHub
3. Netlify 自动触发部署
4. 等待构建完成

### Q4：如何添加自定义域名？

**A4：步骤**
1. 在域名注册商处购买域名
2. 在 Netlify 中添加自定义域名
3. 配置 DNS 记录
4. 等待 DNS 传播
5. 启用 HTTPS

### Q5：如何备份数据？

**A5：备份方法**
1. 在 Supabase Dashboard 中创建备份
2. 定期导出重要数据
3. 测试备份恢复流程
4. 保存备份到安全位置

### Q6：如何监控网站状态？

**A6：监控方法**
1. 启用 Netlify Analytics
2. 配置部署通知
3. 定期检查网站可用性
4. 监控性能指标

---

## 部署检查清单

### 部署前检查

- [ ] 代码已推送到 GitHub
- [ ] 项目可以本地正常运行
- [ ] 环境变量已配置
- [ ] 数据库表已创建
- [ ] 认证功能已测试

### 部署后检查

- [ ] 网站可以正常访问
- [ ] 所有功能正常工作
- [ ] 用户认证正常
- [ ] 数据存储正常
- [ ] 性能表现良好

### 持续维护

- [ ] 定期更新依赖
- [ ] 定期备份数据
- [ ] 监控网站性能
- [ ] 收集用户反馈
- [ ] 持续优化改进

---

## 总结

通过本指南，您应该已经成功将塔罗牌学习平台部署到 Netlify。现在，其他人可以通过您提供的 URL 访问和体验您的项目。

记住：
1. 定期更新和维护网站
2. 备份重要数据
3. 监控网站性能和可用性
4. 收集用户反馈并持续改进

祝您的塔罗牌学习平台取得成功！