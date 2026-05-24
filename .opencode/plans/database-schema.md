# 数据库设计 (Supabase)

## 表结构设计

### 1. 学习进度表 (learning_progress)

存储用户的学习进度和课程完成状态。

```sql
CREATE TABLE learning_progress (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  module_id INTEGER NOT NULL, -- 模块ID (0-6)
  lesson_id INTEGER NOT NULL, -- 课程ID (1-33)
  completed BOOLEAN DEFAULT FALSE,
  completed_at TIMESTAMP WITH TIME ZONE,
  notes TEXT, -- 用户笔记
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, module_id, lesson_id)
);

-- 索引
CREATE INDEX idx_learning_progress_user ON learning_progress(user_id);
CREATE INDEX idx_learning_progress_module ON learning_progress(module_id, lesson_id);
```

### 2. 每日抽牌记录表 (daily_draws)

存储用户的每日抽牌记录。

```sql
CREATE TABLE daily_draws (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  card_id VARCHAR(50) NOT NULL, -- 卡牌ID (如 "major_0", "cups_1")
  draw_date DATE NOT NULL DEFAULT CURRENT_DATE,
  is_reversed BOOLEAN DEFAULT FALSE, -- 是否逆位
  keywords TEXT[], -- 关键词数组
  reflection TEXT, -- 用户反思
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, draw_date)
);

-- 索引
CREATE INDEX idx_daily_draws_user_date ON daily_draws(user_id, draw_date);
```

### 3. 学习日记表 (learning_journal)

存储用户的学习日记和笔记。

```sql
CREATE TABLE learning_journal (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  entry_type VARCHAR(50) NOT NULL, -- 'daily_draw', 'practice', 'reflection', 'quiz'
  related_card_id VARCHAR(50), -- 相关联的卡牌ID
  related_lesson_id INTEGER, -- 相关联的课程ID
  tags TEXT[], -- 标签数组
  is_public BOOLEAN DEFAULT FALSE, -- 是否公开
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 索引
CREATE INDEX idx_journal_user ON learning_journal(user_id);
CREATE INDEX idx_journal_type ON learning_journal(entry_type);
CREATE INDEX idx_journal_date ON learning_journal(created_at);
```

### 4. 测验成绩表 (quiz_scores)

存储用户的测验成绩和错题记录。

```sql
CREATE TABLE quiz_scores (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  quiz_type VARCHAR(50) NOT NULL, -- 'card_meaning', 'card_identification', 'scenario'
  score INTEGER NOT NULL, -- 得分
  total_questions INTEGER NOT NULL, -- 总题数
  correct_answers INTEGER NOT NULL, -- 正确答案数
  time_taken INTEGER, -- 用时(秒)
  wrong_answers JSONB, -- 错题记录 [{question, user_answer, correct_answer, explanation}]
  lesson_id INTEGER, -- 相关联的课程ID
  completed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 索引
CREATE INDEX idx_quiz_user ON quiz_scores(user_id);
CREATE INDEX idx_quiz_type ON quiz_scores(quiz_type);
CREATE INDEX idx_quiz_date ON quiz_scores(completed_at);
```

### 5. 用户偏好设置表 (user_preferences)

存储用户的个人偏好设置。

```sql
CREATE TABLE user_preferences (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  display_name VARCHAR(100),
  avatar_url TEXT,
  theme VARCHAR(20) DEFAULT 'mystical', -- 主题: 'mystical', 'light', 'dark'
  language VARCHAR(10) DEFAULT 'zh-CN',
  notification_settings JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 索引
CREATE INDEX idx_preferences_user ON user_preferences(user_id);
```

### 6. 用户统计表 (user_stats)

存储用户的统计数据（用于进度追踪）。

```sql
CREATE TABLE user_stats (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  total_lessons_completed INTEGER DEFAULT 0,
  total_quizzes_taken INTEGER DEFAULT 0,
  average_quiz_score DECIMAL(5,2) DEFAULT 0,
  total_cards_drawn INTEGER DEFAULT 0,
  streak_days INTEGER DEFAULT 0, -- 连续学习天数
  last_activity_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 索引
CREATE INDEX idx_stats_user ON user_stats(user_id);
```

## 行级安全策略 (RLS)

所有表都需要启用RLS，确保用户只能访问自己的数据。

```sql
-- 启用RLS
ALTER TABLE learning_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_draws ENABLE ROW LEVEL SECURITY;
ALTER TABLE learning_journal ENABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_stats ENABLE ROW LEVEL SECURITY;

-- 创建策略
CREATE POLICY "Users can view own learning progress" ON learning_progress
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own learning progress" ON learning_progress
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own learning progress" ON learning_progress
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own learning progress" ON learning_progress
  FOR DELETE USING (auth.uid() = user_id);

-- 为其他表创建类似策略...
```

## 触发器

创建触发器自动更新 `updated_at` 字段和用户统计。

```sql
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
```

## 初始化数据

当新用户注册时，自动创建用户统计和偏好记录。

```sql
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

## 卡牌数据结构

卡牌数据将硬编码在应用中，不需要存储在数据库中。每张卡牌的数据结构如下：

```typescript
interface TarotCard {
  id: string; // 如 "major_0", "cups_1"
  name: string; // 牌名
  nameEn: string; // 英文名
  type: 'major' | 'minor'; // 大阿尔卡纳或小阿尔卡纳
  suit?: 'cups' | 'pentacles' | 'swords' | 'wands'; // 花色（小阿尔卡纳）
  number: number; // 牌号
  keywords: string[]; // 关键词
  keywordsReversed: string[]; // 逆位关键词
  description: string; // 描述
  imageUrl: string; // 图片路径
  element?: string; // 元素
  astrology?: string; // 星象
  numerology?: number; // 数字命理
}
```

## 备份策略

建议定期备份Supabase数据库：
1. 使用Supabase Dashboard的备份功能
2. 导出重要数据为JSON格式
3. 定期检查数据完整性