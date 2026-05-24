/**
 * 课程数据
 * 塔罗牌学习平台 - 33节课程数据
 * 
 * @author Tarot Learning Platform
 * @date 2024-01-01
 */

// 课程类型定义
export interface Lesson {
  id: string;
  moduleId: number;
  lessonId: number;
  title: string;
  titleEn: string;
  description: string;
  objectives: string[];
  content: string;
  duration: number; // 分钟
  order: number;
}

export interface Module {
  id: number;
  title: string;
  titleEn: string;
  description: string;
  lessons: Lesson[];
  order: number;
}

// 模块0：欢迎与基础
const module0: Module = {
  id: 0,
  title: '欢迎与基础',
  titleEn: 'Welcome & Fundamentals',
  description: '了解塔罗牌的世界，开始你的学习之旅',
  order: 0,
  lessons: [
    {
      id: 'module-0-lesson-1',
      moduleId: 0,
      lessonId: 1,
      title: '塔罗牌的世界',
      titleEn: 'The World of Tarot',
      description: '了解塔罗牌的历史、结构和常见误解',
      objectives: [
        '了解塔罗牌的历史和起源',
        '认识塔罗牌的基本结构',
        '破除关于塔罗牌的常见误解'
      ],
      content: `
# 塔罗牌的世界

## 塔罗牌的起源

塔罗牌起源于15世纪的意大利，最初是一种纸牌游戏。随着时间的推移，它逐渐演变成一种用于自我探索和洞察的工具。

## 塔罗牌的结构

一副标准的塔罗牌由78张牌组成：

- **大阿尔卡纳（22张）**：代表人生重大主题和精神旅程
- **小阿尔卡纳（56张）**：代表日常生活中的细节和经历

## 常见误解

1. **塔罗牌是算命工具** ✗
   - 塔罗牌是自我探索的工具，不是预测未来的魔法

2. **需要天赋才能学习** ✗
   - 任何人都可以学习塔罗牌，不需要特殊天赋

3. **塔罗牌是魔法** ✗
   - 塔罗牌是心理学和象征学的结合，不是魔法

## 今日练习

观察3张塔罗牌，描述你看到了什么，记录你的第一印象。
      `,
      duration: 30,
      order: 0
    },
    {
      id: 'module-0-lesson-2',
      moduleId: 0,
      lessonId: 2,
      title: '开始你的旅程',
      titleEn: 'Starting Your Journey',
      description: '学习如何选择第一副塔罗牌和基本的牌面解读方法',
      objectives: [
        '了解如何选择第一副塔罗牌',
        '学习基本的牌面解读方法',
        '建立与塔罗牌的连接'
      ],
      content: `
# 开始你的旅程

## 选择你的第一副牌

韦特塔罗牌（Rider-Waite-Smith）是最适合初学者的牌组：
- 图像清晰易懂
- 象征意义丰富
- 学习资源丰富

## 第一次接触

### 如何握牌和洗牌
1. 用双手轻轻握住牌组
2. 随意洗牌，让能量流动
3. 专注于你的问题或意图

### 牌的正位和逆位
- **正位**：牌面朝上，能量顺畅
- **逆位**：牌面朝下，能量受阻或内化

## 基本解读方法

1. **观察牌面元素**
2. **注意颜色和符号**
3. **结合直觉与理性**

## 今日练习

进行第一次每日抽牌，记录你的感受和解读。
      `,
      duration: 30,
      order: 1
    },
    {
      id: 'module-0-lesson-3',
      moduleId: 0,
      lessonId: 3,
      title: '塔罗牌的语言',
      titleEn: 'The Language of Tarot',
      description: '理解塔罗牌的象征语言和基本解读框架',
      objectives: [
        '理解塔罗牌的象征系统',
        '学习基本的解读框架',
        '建立个人解读系统'
      ],
      content: `
# 塔罗牌的语言

## 象征系统

### 数字的含义
- **1**：开始、潜力、统一
- **2**：平衡、二元性、选择
- **3**：成长、创造、表达
- **4**：稳定、结构、基础
- **5**：冲突、变化、挑战

### 元素的含义
- **火（权杖）**：热情、行动、创造力
- **水（圣杯）**：情感、直觉、关系
- **风（宝剑）**：思想、沟通、冲突
- **土（星币）**：物质、稳定、实用

### 颜色的象征
- **红色**： passion、能量、行动
- **蓝色**：直觉、情感、平静
- **黄色**：智慧、 clarity、乐观
- **绿色**：成长、丰饶、自然

## 基本解读框架

1. **牌面描述**：你看到什么？
2. **情感反应**：你感受到什么？
3. **直觉联想**：你想到什么？
4. **传统含义**：牌义是什么？

## 今日练习

选择一张牌，用四个层面进行解读，创建你的第一张牌的个人笔记。
      `,
      duration: 45,
      order: 2
    }
  ]
};

// 模块1：大阿尔卡纳
const module1: Module = {
  id: 1,
  title: '大阿尔卡纳',
  titleEn: 'Major Arcana',
  description: '探索22张大阿尔卡纳牌的深层含义',
  order: 1,
  lessons: [
    {
      id: 'module-1-lesson-1',
      moduleId: 1,
      lessonId: 1,
      title: '愚者之旅 - 0到7号牌',
      titleEn: 'The Fool\'s Journey - Cards 0-7',
      description: '学习大阿尔卡纳前8张牌的含义和故事',
      objectives: [
        '理解大阿尔卡纳的叙事结构',
        '学习0-7号牌的基本含义',
        '通过故事理解牌义'
      ],
      content: `
# 愚者之旅 - 0到7号牌

## 愚者的故事

大阿尔卡纳讲述了"愚者之旅"——一个人从天真无知到智慧圆满的成长故事。

## 0-7号牌

### 愚者（0）
- **关键词**：新开始、冒险、自由
- **故事**：愚者踏上旅程，充满好奇和勇气

### 魔术师（1）
- **关键词**：创造力、技能、意志力
- **故事**：愚者发现自己拥有创造的力量

### 女祭司（2）
- **关键词**：直觉、神秘、内在智慧
- **故事**：愚者学会倾听内心的声音

### 女皇（3）
- **关键词**：丰饶、母性、自然
- **故事**：愚者体验到生命的丰盛

### 皇帝（4）
- **关键词**：权威、结构、稳定
- **故事**：愚者学习建立秩序

### 教皇（5）
- **关键词**：传统、指导、信仰
- **故事**：愚者寻求智慧的指引

### 恋人（6）
- **关键词**：爱情、选择、关系
- **故事**：愚者面临重要的人生选择

### 战车（7）
- **关键词**：意志力、胜利、决心
- **故事**：愚者通过决心取得胜利

## 今日练习

每日抽牌时，关注0-7号牌，记录这些牌在你生活中的体现。
      `,
      duration: 45,
      order: 0
    },
    {
      id: 'module-1-lesson-2',
      moduleId: 1,
      lessonId: 2,
      title: '力量与智慧 - 8到14号牌',
      titleEn: 'Strength & Wisdom - Cards 8-14',
      description: '学习大阿尔卡纳中间7张牌的含义',
      objectives: [
        '学习8-14号牌的含义',
        '理解内在力量和智慧的主题',
        '掌握更复杂的牌义'
      ],
      content: `
# 力量与智慧 - 8到14号牌

## 内在的旅程

愚者之旅的第二阶段关注内在力量和智慧的发展。

## 8-14号牌

### 力量（8）
- **关键词**：勇气、耐心、内在力量
- **故事**：愚者学会用温柔克服困难

### 隐士（9）
- **关键词**：内省、孤独、智慧
- **故事**：愚者在孤独中找到答案

### 命运之轮（10）
- **关键词**：变化、命运、机会
- **故事**：愚者接受命运的转折

### 正义（11）
- **关键词**：平衡、公正、真理
- **故事**：愚者学习为行为负责

### 倒吊人（12）
- **关键词**：牺牲、新视角、放下
- **故事**：愚者从不同角度看世界

### 死神（13）
- **关键词**：转变、结束、重生
- **故事**：愚者经历深刻的转变

### 节制（14）
- **关键词**：平衡、调和、耐心
- **故事**：愚者学会在生活中保持平衡

## 今日练习

解读一个关于"变化"的三张牌牌阵。
      `,
      duration: 45,
      order: 1
    },
    {
      id: 'module-1-lesson-3',
      moduleId: 1,
      lessonId: 3,
      title: '完成与超越 - 15到21号牌',
      titleEn: 'Completion & Transcendence - Cards 15-21',
      description: '学习大阿尔卡纳最后7张牌的含义',
      objectives: [
        '学习15-21号牌的含义',
        '理解挑战和完成的主题',
        '掌握大阿尔卡纳的完整叙事'
      ],
      content: `
# 完成与超越 - 15到21号牌

## 最后的考验

愚者之旅的最后阶段面对最深刻的挑战和最终的完成。

## 15-21号牌

### 恶魔（15）
- **关键词**：束缚、欲望、阴影
- **故事**：愚者面对内心的阴影

### 塔（16）
- **关键词**：突变、觉醒、真相
- **故事**：愚者经历结构的崩塌

### 星星（17）
- **关键词**：希望、灵感、信仰
- **故事**：愚者在黑暗中找到光明

### 月亮（18）
- **关键词**：幻象、潜意识、直觉
- **故事**：愚者面对内心的恐惧

### 太阳（19）
- **关键词**：成功、快乐、活力
- **故事**：愚者体验到纯粹的喜悦

### 审判（20）
- **关键词**：觉醒、召唤、重生
- **故事**：愚者接受更高的召唤

### 世界（21）
- **关键词**：完成、整合、成就
- **故事**：愚者完成旅程，准备新的开始

## 今日练习

进行一次完整的大阿尔卡纳抽牌，记录大阿尔卡纳在你人生中的对应。
      `,
      duration: 45,
      order: 2
    },
    {
      id: 'module-1-lesson-4',
      moduleId: 1,
      lessonId: 4,
      title: '大阿尔卡纳的深层智慧',
      titleEn: 'Deep Wisdom of the Major Arcana',
      description: '深入理解大阿尔卡纳的象征体系',
      objectives: [
        '深入理解大阿尔卡纳的象征体系',
        '掌握大阿尔卡纳的解读技巧',
        '建立个人与大阿尔卡纳的连接'
      ],
      content: `
# 大阿尔卡纳的深层智慧

## 象征体系

### 数字的象征
- **0**：无限潜力、空性
- **1-9**：个人发展阶段
- **10**：完成与新开始
- **11-21**：灵性发展阶段

### 元素的平衡
大阿尔卡纳包含了所有元素的平衡：
- 火： passion、行动
- 水：情感、直觉
- 风：思想、 clarity
- 土：物质、稳定

## 解读技巧

### 大阿尔卡纳的特殊地位
- 代表人生重大主题
- 能量更强烈
- 影响更深远

### 如何解读大阿尔卡纳的出现
1. 关注核心主题
2. 思考人生阶段
3. 寻找深层信息

## 今日练习

选择一张对你最有意义的大阿尔卡纳牌，深入研究它的所有象征意义。
      `,
      duration: 60,
      order: 3
    },
    {
      id: 'module-1-lesson-5',
      moduleId: 1,
      lessonId: 5,
      title: '大阿尔卡纳实战',
      titleEn: 'Major Arcana in Practice',
      description: '综合运用大阿尔卡纳知识进行解读',
      objectives: [
        '综合运用大阿尔卡纳知识',
        '进行大阿尔卡纳专题解读',
        '建立大阿尔卡纳解读信心'
      ],
      content: `
# 大阿尔卡纳实战

## 综合解读

### 大阿尔卡纳三张牌解读
1. **过去**：影响你的根源
2. **现在**：当前的主题
3. **未来**：发展的方向

### 大阿尔卡纳时间线解读
- 用5张牌代表人生阶段
- 每张牌代表一个时期的主题

## 实战练习

### 人生重大决策解读
1. 明确你的问题
2. 洗牌并抽取3张大阿尔卡纳
3. 解读每张牌的含义
4. 综合分析整体信息

### 个人成长主题解读
1. 选择一个成长主题
2. 抽取相关的大阿尔卡纳
3. 分析牌与主题的关联
4. 提供建议和指引

## 今日练习

进行一次完整的大阿尔卡纳解读，记录解读过程和结果。
      `,
      duration: 60,
      order: 4
    }
  ]
};

// 模块2：小阿尔卡纳 - 花色
const module2: Module = {
  id: 2,
  title: '小阿尔卡纳 - 花色',
  titleEn: 'Minor Arcana - Suits',
  description: '了解四元素与花色的象征意义',
  order: 2,
  lessons: [
    {
      id: 'module-2-lesson-1',
      moduleId: 2,
      lessonId: 1,
      title: '权杖 - 火元素',
      titleEn: 'Wands - Fire Element',
      description: '理解权杖花色的象征意义和牌义',
      objectives: [
        '理解权杖花色的象征意义',
        '学习权杖牌的基本含义',
        '掌握火元素的特质'
      ],
      content: `
# 权杖 - 火元素

## 火元素的特质

- **热情**：充满激情和动力
- **行动**：勇于采取行动
- **创造力**：富有创意和灵感
- **勇气**：敢于面对挑战

## 权杖花色概述

权杖与生活中的这些领域相关：
- 事业和工作
- 激情和动力
- 创意和灵感
- 个人成长

## 权杖宫廷牌

### 权杖国王
- 成熟的领导者
- 充满 vision 和 charisma

### 权杖王后
- 自信和热情
- 独立而温暖

### 权杖骑士
- 冒险和探索
- 充满 energy 和行动力

### 权杖侍从
- 好奇和探索
- 新想法和创意

## 今日练习

每日抽牌关注权杖牌，记录权杖牌在你生活中的体现。
      `,
      duration: 45,
      order: 0
    },
    {
      id: 'module-2-lesson-2',
      moduleId: 2,
      lessonId: 2,
      title: '圣杯 - 水元素',
      titleEn: 'Cups - Water Element',
      description: '理解圣杯花色的象征意义和牌义',
      objectives: [
        '理解圣杯花色的象征意义',
        '学习圣杯牌的基本含义',
        '掌握水元素的特质'
      ],
      content: `
# 圣杯 - 水元素

## 水元素的特质

- **情感**：深刻的情感体验
- **直觉**：敏锐的直觉能力
- **关系**：重视人际连接
- **创意**：丰富的想象力

## 圣杯花色概述

圣杯与生活中的这些领域相关：
- 爱情和关系
- 情感和感受
- 直觉和灵感
- 创意和想象

## 圣杯宫廷牌

### 圣杯国王
- 情感成熟和智慧
- 富有 compassion

### 圣杯王后
- 直觉和 empathy
- nurturing 和 caring

### 圣杯骑士
- 浪漫和理想主义
- 追求情感连接

### 圣杯侍从
- 情感敏感和好奇
- 新的情感体验

## 今日练习

每日抽牌关注圣杯牌，记录圣杯牌在你生活中的体现。
      `,
      duration: 45,
      order: 1
    },
    {
      id: 'module-2-lesson-3',
      moduleId: 2,
      lessonId: 3,
      title: '宝剑 - 风元素',
      titleEn: 'Swords - Air Element',
      description: '理解宝剑花色的象征意义和牌义',
      objectives: [
        '理解宝剑花色的象征意义',
        '学习宝剑牌的基本含义',
        '掌握风元素的特质'
      ],
      content: `
# 宝剑 - 风元素

## 风元素的特质

- **思想**：清晰的思维能力
- **沟通**：有效的表达
- **冲突**：面对挑战和困难
- **Clarity**：寻求真相和理解

## 宝剑花色概述

宝剑与生活中的这些领域相关：
- 思维和想法
- 沟通和表达
- 挑战和冲突
- 真相和正义

## 宝剑宫廷牌

### 宝剑国王
- 权威和 intellectual
- 公正和清晰

### 宝剑王后
- 独立和 clarity
- 智慧和 direct

### 宝剑骑士
- 行动和果断
- 快速和 direct

### 宝剑侍从
- 好奇和警觉
- 新想法和沟通

## 今日练习

每日抽牌关注宝剑牌，记录宝剑牌在你生活中的体现。
      `,
      duration: 45,
      order: 2
    },
    {
      id: 'module-2-lesson-4',
      moduleId: 2,
      lessonId: 4,
      title: '星币 - 土元素',
      titleEn: 'Pentacles - Earth Element',
      description: '理解星币花色的象征意义和牌义',
      objectives: [
        '理解星币花色的象征意义',
        '学习星币牌的基本含义',
        '掌握土元素的特质'
      ],
      content: `
# 星币 - 土元素

## 土元素的特质

- **物质**：关注物质世界
- **稳定**：追求安全感
- **实用**：脚踏实地
- **Abundance**：创造丰盛

## 星币花色概述

星币与生活中的这些领域相关：
- 工作和事业
- 财务和财富
- 健康和身体
- 家庭和安全

## 星币宫廷牌

### 星币国王
- 成功和 wealth
- 稳定的领导力

### 星币王后
- Nurturing 和 practicality
- 创造 abundance

### 星币骑士
- 勤奋和可靠
- 负责任的态度

### 星币侍从
- 学习和新技能
- 实用的态度

## 今日练习

每日抽牌关注星币牌，记录星币牌在你生活中的体现。
      `,
      duration: 45,
      order: 3
    },
    {
      id: 'module-2-lesson-5',
      moduleId: 2,
      lessonId: 5,
      title: '四元素整合',
      titleEn: 'Integrating the Four Elements',
      description: '理解四元素的相互关系和平衡',
      objectives: [
        '理解四元素的相互关系',
        '掌握元素平衡的解读方法',
        '综合运用四元素知识'
      ],
      content: `
# 四元素整合

## 四元素的相互关系

### 相生关系
- 火生土：行动创造成果
- 土生金：稳定带来价值
- 金生水：价值引发情感
- 水生木：情感滋养成长

### 相克关系
- 火克金： passion 克服物质
- 金克木： structure 限制成长
- 木克土：成长突破稳定
- 土克水： practicality 平衡情感

## 元素平衡解读

### 如何判断元素的平衡
1. 观察牌阵中各花色的比例
2. 分析元素的分布
3. 识别缺失或过多的元素

### 元素失衡的解读
- **火过多**：冲动、 burnout
- **水过多**：情绪化、不切实际
- **风过多**：过度思考、焦虑
- **土过多**：僵化、缺乏创意

## 今日练习

进行一次四元素综合解读，分析你个人的元素倾向。
      `,
      duration: 60,
      order: 4
    }
  ]
};

// 模块3：小阿尔卡纳 - 数字与宫廷牌
const module3: Module = {
  id: 3,
  title: '小阿尔卡纳 - 数字与宫廷牌',
  titleEn: 'Minor Arcana - Numbers & Court Cards',
  description: '掌握数字牌和宫廷牌的解读方法',
  order: 3,
  lessons: [
    {
      id: 'module-3-lesson-1',
      moduleId: 3,
      lessonId: 1,
      title: '数字牌的基础 - 1到5',
      titleEn: 'Number Cards Basics - 1 to 5',
      description: '理解数字1-5的基本含义',
      objectives: [
        '理解数字1-5的基本含义',
        '学习数字牌的解读方法',
        '掌握数字牌的象征意义'
      ],
      content: `
# 数字牌的基础 - 1到5

## 数字的象征意义

### 数字1：开始
- 新的开始和潜力
- 原始的能量和动力
- 统一和专注

### 数字2：平衡
- 二元性和选择
- 平衡和对立
- partnership 和连接

### 数字3：成长
- 创造和表达
- 扩展和成长
- 合作和团队

### 数字4：稳定
- 结构和基础
- 稳定和安全
- 秩序和规则

### 数字5：冲突
- 变化和挑战
- 冲突和不稳定
- 成长的机会

## 数字牌解读

每个数字在四花色中的体现：
- **权杖**：火元素的数字表达
- **圣杯**：水元素的数字表达
- **宝剑**：风元素的数字表达
- **星币**：土元素的数字表达

## 今日练习

每日抽牌关注数字牌，记录数字牌在你生活中的体现。
      `,
      duration: 45,
      order: 0
    },
    {
      id: 'module-3-lesson-2',
      moduleId: 3,
      lessonId: 2,
      title: '数字牌的进阶 - 6到10',
      titleEn: 'Advanced Number Cards - 6 to 10',
      description: '理解数字6-10的基本含义',
      objectives: [
        '理解数字6-10的基本含义',
        '学习数字牌的进阶解读',
        '掌握数字牌的完整体系'
      ],
      content: `
# 数字牌的进阶 - 6到10

## 数字的象征意义

### 数字6：和谐
- 平衡和责任
- 和谐与 beauty
- 服务和给予

### 数字7：挑战
- 内省和反思
- 挑战和考验
- 灵性成长

### 数字8：行动
- 成就和 mastery
- 行动和 movement
- 技能和精通

### 数字9：完成
- 智慧和 experience
- 接近完成
- 内在满足

### 数字10：结束
- 完成和圆满
- 循环的结束
- 新的开始

## 数字牌完整体系

1-10的完整旅程：
1. 开始 → 2. 选择 → 3. 成长 → 4. 稳定 → 5. 挑战 → 6. 和谐 → 7. 反思 → 8. 行动 → 9. 智慧 → 10. 完成

## 今日练习

理解数字牌的完整旅程，思考它在你生活中的体现。
      `,
      duration: 45,
      order: 1
    },
    {
      id: 'module-3-lesson-3',
      moduleId: 3,
      lessonId: 3,
      title: '宫廷牌入门',
      titleEn: 'Introduction to Court Cards',
      description: '理解宫廷牌的基本结构和解读方法',
      objectives: [
        '理解宫廷牌的基本结构',
        '学习宫廷牌的解读方法',
        '掌握宫廷牌的象征意义'
      ],
      content: `
# 宫廷牌入门

## 宫廷牌概述

宫廷牌包括：
- **侍从**：学生、 messenger、新开始
- **骑士**：行动者、 explorer、追求者
- **王后**： nurturer、 master、内在力量
- **国王**：领导者、 authority、外在力量

## 宫廷牌解读

### 作为人物
- 代表具体的人
- 描述人物特质
- 反映关系动态

### 作为能量
- 代表某种能量
- 描述 situation
- 反映心理状态

### 作为建议
- 提供行动建议
- 指导发展方向
- 启发思考

## 四花色的宫廷牌

每个花色的宫廷牌都代表该元素的不同发展阶段：
- **侍从**：元素的开始
- **骑士**：元素的行动
- **王后**：元素的内在
- **国王**：元素的外在

## 今日练习

每日抽牌关注宫廷牌，记录宫廷牌在你生活中的体现。
      `,
      duration: 45,
      order: 2
    },
    {
      id: 'module-3-lesson-4',
      moduleId: 3,
      lessonId: 4,
      title: '宫廷牌深入',
      titleEn: 'Deep Dive into Court Cards',
      description: '深入理解宫廷牌的含义和解读',
      objectives: [
        '深入理解宫廷牌的含义',
        '学习宫廷牌的复杂解读',
        '掌握宫廷牌的特殊用法'
      ],
      content: `
# 宫廷牌深入

## 宫廷牌的深层含义

### 心理学意义
- 代表人格的不同方面
- 反映心理发展阶段
- 展现内在冲突和整合

### 原型象征
- 侍从： student、 messenger
- 骑士： hero、 warrior
- 王后： mother、 nurturer
- 国王： father、 leader

## 宫廷牌复杂解读

### 逆位含义
- 能量受阻或过度
- 特质的扭曲
- 需要整合的方面

### 组合解读
- 多张宫廷牌的互动
- 人物关系的动态
- 能量的平衡

## 实际应用

### 人际关系
- 理解他人特质
- 改善沟通方式
- 处理关系冲突

### 个人成长
- 认识自我特质
- 发展缺失方面
- 整合内在冲突

## 今日练习

进行一次宫廷牌专题解读，记录宫廷牌的解读心得。
      `,
      duration: 60,
      order: 3
    },
    {
      id: 'module-3-lesson-5',
      moduleId: 3,
      lessonId: 5,
      title: '数字与宫廷牌的整合',
      titleEn: 'Integrating Numbers & Court Cards',
      description: '理解数字与宫廷牌的关系',
      objectives: [
        '理解数字与宫廷牌的关系',
        '学习数字与宫廷牌的综合解读',
        '掌握小阿尔卡纳的完整体系'
      ],
      content: `
# 数字与宫廷牌的整合

## 数字与宫廷牌的关系

### 对应关系
- 侍从 ≈ 数字1：开始和潜力
- 骑士 ≈ 数字5：行动和挑战
- 王后 ≈ 数字9：智慧和完成
- 国王 ≈ 数字10： mastery 和 authority

### 互补关系
- 数字牌：描述 situation 和经历
- 宫廷牌：代表人物和能量

## 综合解读

### 小阿尔卡纳的整体解读
1. 花色：主题领域
2. 数字：发展阶段
3. 宫廷牌：人物能量

### 实际应用
- 分析 situation 的各个方面
- 理解人物关系
- 指导行动方向

## 今日练习

进行一次小阿尔卡纳综合解读，记录解读心得。
      `,
      duration: 60,
      order: 4
    },
    {
      id: 'module-3-lesson-6',
      moduleId: 3,
      lessonId: 6,
      title: '小阿尔卡纳实战',
      titleEn: 'Minor Arcana in Practice',
      description: '综合运用小阿尔卡纳知识进行解读',
      objectives: [
        '综合运用小阿尔卡纳知识',
        '进行小阿尔卡纳专题解读',
        '建立小阿尔卡纳解读信心'
      ],
      content: `
# 小阿尔卡纳实战

## 综合解读

### 小阿尔卡纳三张牌解读
1. **过去**： situation 的根源
2. **现在**：当前的挑战
3. **未来**：发展的可能

### 主题解读
- 选择一个生活主题
- 抽取相关的小阿尔卡纳
- 分析主题的各个方面

## 实战练习

### 日常问题解读
1. 明确你的问题
2. 洗牌并抽取3张小阿尔卡纳
3. 解读每张牌的含义
4. 综合分析整体信息

### 人际关系解读
1. 选择一个人际关系问题
2. 抽取相关的小阿尔卡纳
3. 分析关系动态
4. 提供建议和指引

## 今日练习

进行一次完整的小阿尔卡纳解读，记录解读过程和结果。
      `,
      duration: 60,
      order: 5
    },
    {
      id: 'module-3-lesson-7',
      moduleId: 3,
      lessonId: 7,
      title: '78张牌的完整理解',
      titleEn: 'Complete Understanding of 78 Cards',
      description: '整合大阿尔卡纳和小阿尔卡纳的知识',
      objectives: [
        '整合大阿尔卡纳和小阿尔卡纳的知识',
        '建立78张牌的完整理解',
        '掌握全面的解读能力'
      ],
      content: `
# 78张牌的完整理解

## 78张牌的完整体系

### 大阿尔卡纳（22张）
- 人生重大主题
- 灵性旅程
- 深层智慧

### 小阿尔卡纳（56张）
- 日常生活
- 具体经历
- 实用指导

## 完整解读

### 大小阿尔卡纳的配合
- 大阿尔卡纳：主题和方向
- 小阿尔卡纳：细节和方法

### 实际应用
- 分析人生的各个方面
- 理解深层主题和日常细节
- 提供全面的指导

## 今日练习

进行一次78张牌的综合解读，记录解读心得。
      `,
      duration: 60,
      order: 6
    }
  ]
};

// 模块4：组合与语境
const module4: Module = {
  id: 4,
  title: '组合与语境',
  titleEn: 'Combinations & Context',
  description: '学习牌的组合与语境解读技巧',
  order: 4,
  lessons: [
    {
      id: 'module-4-lesson-1',
      moduleId: 4,
      lessonId: 1,
      title: '牌的组合基础',
      titleEn: 'Basic Card Combinations',
      description: '理解牌的组合原理和解读方法',
      objectives: [
        '理解牌的组合原理',
        '学习基本的组合解读方法',
        '掌握组合解读的技巧'
      ],
      content: `
# 牌的组合基础

## 组合原理

### 牌与牌的相互影响
- 相邻牌的能量流动
- 牌的主题叠加
- 牌的象征意义扩展

### 组合的解读方法
1. **观察整体主题**
2. **分析牌的关系**
3. **寻找共同信息**
4. **综合解读**

## 基本组合

### 两张牌的组合
- 对比组合：相反能量
- 互补组合：相似主题
- 因果组合：前后关系

### 三张牌的组合
- 时间线：过去-现在-未来
- 情况-行动-结果
- 身体-心灵-精神

## 今日练习

每日抽牌关注牌的组合，记录组合解读的心得。
      `,
      duration: 45,
      order: 0
    },
    {
      id: 'module-4-lesson-2',
      moduleId: 4,
      lessonId: 2,
      title: '牌的语境解读',
      titleEn: 'Contextual Card Reading',
      description: '理解语境对牌义的影响',
      objectives: [
        '理解语境对牌义的影响',
        '学习语境解读的方法',
        '掌握语境解读的技巧'
      ],
      content: `
# 牌的语境解读

## 语境的重要性

### 语境对牌义的影响
- 问题类型的影响
- 问题背景的影响
- 问题时间的影响

### 语境解读的方法
1. **理解问题**
2. **分析背景**
3. **考虑时间**
4. **综合解读**

## 语境解读

### 问题类型的影响
- **爱情问题**：关注情感和关系
- **事业问题**：关注行动和结果
- **健康问题**：关注身体和能量

### 问题背景的影响
- **个人背景**：考虑个人经历
- **关系背景**：考虑人际动态
- **环境背景**：考虑外部因素

## 今日练习

每日抽牌关注语境的影响，记录语境解读的心得。
      `,
      duration: 45,
      order: 1
    },
    {
      id: 'module-4-lesson-3',
      moduleId: 4,
      lessonId: 3,
      title: '复杂牌阵解读',
      titleEn: 'Complex Spread Reading',
      description: '学习复杂牌阵的解读方法',
      objectives: [
        '理解复杂牌阵的结构',
        '学习复杂牌阵的解读方法',
        '掌握复杂牌阵的技巧'
      ],
      content: `
# 复杂牌阵解读

## 复杂牌阵概述

### 常见复杂牌阵
- **凯尔特十字**：10张牌，全面分析
- **关系牌阵**：分析两人关系
- **问题解决牌阵**：分析问题和解决方案

### 复杂牌阵的解读方法
1. **理解每个位置的含义**
2. **分析牌与牌的关系**
3. **寻找整体主题**
4. **综合解读**

## 凯尔特十字牌阵

### 位置含义
1. **当前情况**
2. **挑战**
3. **过去影响**
4. **近期过去**
5. **最佳结果**
6. **近期未来**
7. **自我认知**
8. **环境影响**
9. **希望和恐惧**
10. **最终结果**

## 今日练习

进行一次复杂牌阵解读，记录复杂牌阵解读的心得。
      `,
      duration: 60,
      order: 2
    },
    {
      id: 'module-4-lesson-4',
      moduleId: 4,
      lessonId: 4,
      title: '综合解读实战',
      titleEn: 'Comprehensive Reading Practice',
      description: '综合运用组合与语境知识进行解读',
      objectives: [
        '综合运用组合与语境知识',
        '进行综合解读实战',
        '建立综合解读信心'
      ],
      content: `
# 综合解读实战

## 综合解读

### 组合与语境的综合运用
1. **理解问题语境**
2. **分析牌的组合**
3. **寻找深层信息**
4. **提供实用建议**

### 解读的步骤
1. **明确问题**
2. **洗牌抽牌**
3. **观察整体**
4. **分析细节**
5. **综合解读**
6. **提供建议**

## 实战练习

### 综合解读练习
1. 选择一个复杂问题
2. 使用合适的牌阵
3. 进行综合解读
4. 记录解读过程

### 解读反馈
1. 记录解读结果
2. 观察实际情况
3. 分析解读准确性
4. 总结经验教训

## 今日练习

进行一次综合解读实战，记录综合解读的心得。
      `,
      duration: 60,
      order: 3
    }
  ]
};

// 模块5：牌阵与解牌
const module5: Module = {
  id: 5,
  title: '牌阵与解牌',
  titleEn: 'Spreads & Reading',
  description: '掌握常用牌阵和解牌方法',
  order: 5,
  lessons: [
    {
      id: 'module-5-lesson-1',
      moduleId: 5,
      lessonId: 1,
      title: '三张牌牌阵',
      titleEn: 'Three-Card Spread',
      description: '学习三张牌牌阵的结构和解读方法',
      objectives: [
        '理解三张牌牌阵的结构',
        '学习三张牌牌阵的解读方法',
        '掌握三张牌牌阵的技巧'
      ],
      content: `
# 三张牌牌阵

## 三张牌牌阵概述

### 常见三张牌牌阵
1. **过去-现在-未来**
2. **情况-行动-结果**
3. **身体-心灵-精神**
4. **意识-潜意识-超意识**

### 解读方法
1. **理解每个位置的含义**
2. **分析牌与牌的关系**
3. **寻找整体主题**
4. **综合解读**

## 实战练习

### 过去-现在-未来牌阵
1. 明确你的问题
2. 洗牌并抽取3张牌
3. 解读每张牌的含义
4. 分析时间线的发展

### 情况-行动-结果牌阵
1. 明确你的问题
2. 洗牌并抽取3张牌
3. 解读当前情况
4. 分析建议行动
5. 预测可能结果

## 今日练习

进行一次三张牌牌阵解读，记录解读心得。
      `,
      duration: 45,
      order: 0
    },
    {
      id: 'module-5-lesson-2',
      moduleId: 5,
      lessonId: 2,
      title: '凯尔特十字牌阵',
      titleEn: 'Celtic Cross Spread',
      description: '学习凯尔特十字牌阵的结构和解读方法',
      objectives: [
        '理解凯尔特十字牌阵的结构',
        '学习凯尔特十字牌阵的解读方法',
        '掌握凯尔特十字牌阵的技巧'
      ],
      content: `
# 凯尔特十字牌阵

## 凯尔特十字牌阵概述

### 位置含义
1. **当前情况**：核心问题
2. **挑战**：面临的障碍
3. **过去影响**：根源
4. **近期过去**：最近经历
5. **最佳结果**：理想 outcome
6. **近期未来**：即将发生
7. **自我认知**：如何看待自己
8. **环境影响**：外部因素
9. **希望和恐惧**：内心状态
10. **最终结果**： likely outcome

### 解读方法
1. **理解每个位置的含义**
2. **分析牌与牌的关系**
3. **寻找整体主题**
4. **综合解读**

## 实战练习

### 凯尔特十字牌阵解读
1. 明确你的问题
2. 洗牌并抽取10张牌
3. 按位置摆放
4. 逐张解读
5. 综合分析

## 今日练习

进行一次凯尔特十字牌阵解读，记录解读心得。
      `,
      duration: 60,
      order: 1
    },
    {
      id: 'module-5-lesson-3',
      moduleId: 5,
      lessonId: 3,
      title: '其他常用牌阵',
      titleEn: 'Other Common Spreads',
      description: '学习其他常用牌阵的结构和解读方法',
      objectives: [
        '了解其他常用牌阵',
        '学习不同牌阵的解读方法',
        '掌握不同牌阵的技巧'
      ],
      content: `
# 其他常用牌阵

## 常用牌阵

### 五张牌牌阵
- **位置**：过去、现在、挑战、建议、结果
- **适用**：中等复杂度问题

### 关系牌阵
- **位置**：你、对方、关系现状、挑战、建议
- **适用**：人际关系问题

### 问题解决牌阵
- **位置**：问题根源、当前情况、挑战、建议、结果
- **适用**：具体问题解决

### 马蹄形牌阵
- **位置**：过去、现在、未来、环境、希望、恐惧、结果
- **适用**：全面分析

## 解读方法

### 选择牌阵的考虑
1. **问题类型**
2. **复杂度需求**
3. **时间限制**
4. **个人偏好**

### 解读技巧
1. **理解位置含义**
2. **分析牌的关系**
3. **寻找整体主题**
4. **综合解读**

## 今日练习

选择一个新牌阵进行解读，记录解读心得。
      `,
      duration: 60,
      order: 2
    },
    {
      id: 'module-5-lesson-4',
      moduleId: 5,
      lessonId: 4,
      title: '解牌技巧进阶',
      titleEn: 'Advanced Reading Techniques',
      description: '深入理解解牌技巧',
      objectives: [
        '深入理解解牌技巧',
        '学习解牌的进阶方法',
        '掌握解牌的高级技巧'
      ],
      content: `
# 解牌技巧进阶

## 解牌技巧深入

### 心理学基础
- 荣格心理学
- 原型理论
- 集体无意识

### 象征学基础
- 符号解读
- 颜色象征
- 数字意义

### 直觉基础
- 信任直觉
- 开放感知
- 整合理性

## 解牌进阶方法

### 如何深入解读一张牌
1. **观察细节**
2. **感受能量**
3. **联想记忆**
4. **整合信息**

### 如何解读牌的组合
1. **分析关系**
2. **寻找主题**
3. **综合信息**
4. **提供建议**

## 今日练习

进行一次解牌技巧进阶练习，记录解牌技巧的心得。
      `,
      duration: 60,
      order: 3
    },
    {
      id: 'module-5-lesson-5',
      moduleId: 5,
      lessonId: 5,
      title: '解牌实战综合',
      titleEn: 'Comprehensive Reading Practice',
      description: '综合运用解牌知识进行实战',
      objectives: [
        '综合运用解牌知识',
        '进行解牌实战',
        '建立解牌信心'
      ],
      content: `
# 解牌实战综合

## 综合解牌

### 解牌的综合运用
1. **理解问题**
2. **选择牌阵**
3. **抽牌解读**
4. **提供指导**

### 解牌的步骤
1. **明确问题**
2. **洗牌抽牌**
3. **观察整体**
4. **分析细节**
5. **综合解读**
6. **提供建议**

## 实战练习

### 综合解牌练习
1. 选择一个复杂问题
2. 使用合适的牌阵
3. 进行综合解读
4. 记录解读过程

### 解读反馈
1. 记录解读结果
2. 观察实际情况
3. 分析解读准确性
4. 总结经验教训

## 今日练习

进行一次解牌实战综合，记录解牌实战的心得。
      `,
      duration: 60,
      order: 4
    }
  ]
};

// 模块6：发展你的实践
const module6: Module = {
  id: 6,
  title: '发展你的实践',
  titleEn: 'Developing Your Practice',
  description: '建立个人塔罗牌实践，持续成长',
  order: 6,
  lessons: [
    {
      id: 'module-6-lesson-1',
      moduleId: 6,
      lessonId: 1,
      title: '建立个人塔罗牌实践',
      titleEn: 'Building Your Tarot Practice',
      description: '学习如何建立个人塔罗牌实践',
      objectives: [
        '了解如何建立个人塔罗牌实践',
        '学习个人实践的方法',
        '掌握个人实践的技巧'
      ],
      content: `
# 建立个人塔罗牌实践

## 个人实践概述

### 为什么需要个人实践
- 深化理解
- 发展直觉
- 建立连接
- 持续成长

### 个人实践的要素
1. **定期练习**
2. **记录反思**
3. **学习研究**
4. **分享交流**

## 建立个人实践

### 日常练习
- 每日抽牌
- 定期解读
- 问题探索
- 主题研究

### 记录方法
- 学习日记
- 解牌记录
- 反思笔记
- 成长追踪

## 今日练习

建立个人塔罗牌实践计划，记录个人实践的心得。
      `,
      duration: 45,
      order: 0
    },
    {
      id: 'module-6-lesson-2',
      moduleId: 6,
      lessonId: 2,
      title: '塔罗牌与个人成长',
      titleEn: 'Tarot & Personal Growth',
      description: '学习如何将塔罗牌应用于个人成长',
      objectives: [
        '了解塔罗牌与个人成长的关系',
        '学习塔罗牌在个人成长中的应用',
        '掌握塔罗牌的个人成长技巧'
      ],
      content: `
# 塔罗牌与个人成长

## 塔罗牌与个人成长

### 塔罗牌如何促进个人成长
- 自我认知
- 情感理解
- 模式识别
- 决策支持

### 个人成长的领域
1. **情感成长**
2. **关系发展**
3. **职业发展**
4. **灵性成长**

## 应用方法

### 自我探索
- 了解自我特质
- 识别优势劣势
- 发现内在潜力
- 整合内在冲突

### 问题解决
- 分析问题根源
- 探索解决方案
- 评估选择
- 做出决定

## 今日练习

将塔罗牌应用于个人成长，记录个人成长的心得。
      `,
      duration: 45,
      order: 1
    },
    {
      id: 'module-6-lesson-3',
      moduleId: 6,
      lessonId: 3,
      title: '塔罗牌伦理与责任',
      titleEn: 'Tarot Ethics & Responsibility',
      description: '了解塔罗牌的伦理问题和责任',
      objectives: [
        '了解塔罗牌的伦理问题',
        '学习塔罗牌的责任',
        '掌握塔罗牌的伦理准则'
      ],
      content: `
# 塔罗牌伦理与责任

## 塔罗牌伦理

### 常见伦理问题
- 预测未来
- 他人隐私
- 依赖问题
- 误导风险

### 伦理准则
1. **尊重自由意志**
2. **保护隐私**
3. **避免依赖**
4. **诚实沟通**

## 责任与伦理

### 对自己的责任
- 诚实面对自我
- 持续学习成长
- 保持开放心态
- 接受不确定性

### 对他人的责任
- 尊重他人选择
- 保护他人隐私
- 提供支持而非控制
- 鼓励自主决策

## 今日练习

学习塔罗牌的伦理准则，记录伦理学习的心得。
      `,
      duration: 45,
      order: 2
    },
    {
      id: 'module-6-lesson-4',
      moduleId: 6,
      lessonId: 4,
      title: '课程总结与未来发展',
      titleEn: 'Course Summary & Future Development',
      description: '总结课程内容，规划未来发展',
      objectives: [
        '总结课程内容',
        '规划未来发展',
        '建立持续学习计划'
      ],
      content: `
# 课程总结与未来发展

## 课程总结

### 学习成果回顾
- 塔罗牌基础知识
- 78张牌的理解
- 解读技巧和方法
- 个人实践建立

### 重要概念回顾
1. **象征语言**
2. **元素系统**
3. **数字意义**
4. **解读框架**

## 未来发展

### 继续学习的方向
- 深入研究特定领域
- 探索不同牌组
- 学习高级技巧
- 分享和教导

### 建立持续学习计划
1. **定期练习**
2. **持续学习**
3. **分享交流**
4. **反思成长**

## 今日练习

制定个人未来发展计划，建立持续学习计划。
      `,
      duration: 60,
      order: 3
    }
  ]
};

// 所有模块
export const modules: Module[] = [
  module0,
  module1,
  module2,
  module3,
  module4,
  module5,
  module6
];

// 获取所有课程
export function getAllLessons(): Lesson[] {
  return modules.flatMap(module => module.lessons);
}

// 获取课程
export function getLessonById(id: string): Lesson | undefined {
  return getAllLessons().find(lesson => lesson.id === id);
}

// 获取模块
export function getModuleById(id: number): Module | undefined {
  return modules.find(module => module.id === id);
}

// 获取模块的课程
export function getModuleLessons(moduleId: number): Lesson[] {
  const module = getModuleById(moduleId);
  return module ? module.lessons : [];
}

// 获取下一课
export function getNextLesson(currentLessonId: string): Lesson | undefined {
  const lessons = getAllLessons();
  const currentIndex = lessons.findIndex(lesson => lesson.id === currentLessonId);
  if (currentIndex >= 0 && currentIndex < lessons.length - 1) {
    return lessons[currentIndex + 1];
  }
  return undefined;
}

// 获取上一课
export function getPrevLesson(currentLessonId: string): Lesson | undefined {
  const lessons = getAllLessons();
  const currentIndex = lessons.findIndex(lesson => lesson.id === currentLessonId);
  if (currentIndex > 0) {
    return lessons[currentIndex - 1];
  }
  return undefined;
}

// 获取课程总数
export function getTotalLessons(): number {
  return getAllLessons().length;
}

// 获取模块总数
export function getTotalModules(): number {
  return modules.length;
}
