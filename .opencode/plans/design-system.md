# 视觉设计系统 - 神秘学风格

## 设计理念

创建一个神秘、深邃、引人入胜的塔罗牌学习平台，通过视觉设计传达塔罗牌的神秘感和智慧感。

## 配色方案

### 主色调

```css
:root {
  /* 深色背景系 */
  --bg-primary: #0a0a12;      /* 深邃夜空 */
  --bg-secondary: #1a1a2e;    /* 神秘紫罗兰 */
  --bg-tertiary: #16213e;     /* 深海蓝 */
  
  /* 强调色 */
  --accent-gold: #d4af37;     /* 古老黄金 */
  --accent-silver: #c0c0c0;   /* 月光银 */
  --accent-copper: #b87333;   /* 铜色 */
  
  /* 文字颜色 */
  --text-primary: #e6e6e6;    /* 主要文字 */
  --text-secondary: #b3b3b3;  /* 次要文字 */
  --text-muted: #666666;      /* 弱化文字 */
  
  /* 功能色 */
  --success: #2d5a27;         /* 成功绿 */
  --warning: #8b6914;         /* 警告黄 */
  --error: #8b0000;           /* 错误红 */
  --info: #1a4a6b;            /* 信息蓝 */
}
```

### 辅助色

```css
:root {
  /* 元素颜色 */
  --element-fire: #8b2500;    /* 火元素 - 权杖 */
  --element-water: #1a4a6b;   /* 水元素 - 圣杯 */
  --element-air: #4a6b8b;     /* 风元素 - 宝剑 */
  --element-earth: #2d5a27;   /* 土元素 - 星币 */
  
  /* 大阿尔卡纳渐变 */
  --major-gradient: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0a0a12 100%);
  
  /* 装饰色 */
  --ornament-gold: #d4af37;
  --ornament-silver: #c0c0c0;
  --ornament-bronze: #b87333;
}
```

## 字体选择

### 中文字体

```css
:root {
  --font-chinese: 'Noto Serif SC', 'Source Han Serif SC', 'STSong', serif;
  --font-chinese-sans: 'Noto Sans SC', 'Source Han Sans SC', 'Microsoft YaHei', sans-serif;
}
```

### 英文字体

```css
:root {
  --font-english: 'Playfair Display', 'Georgia', serif;
  --font-english-sans: 'Inter', 'Helvetica', sans-serif;
}
```

### 字体大小

```css
:root {
  --text-xs: 0.75rem;    /* 12px */
  --text-sm: 0.875rem;   /* 14px */
  --text-base: 1rem;     /* 16px */
  --text-lg: 1.125rem;   /* 18px */
  --text-xl: 1.25rem;    /* 20px */
  --text-2xl: 1.5rem;    /* 24px */
  --text-3xl: 1.875rem;  /* 30px */
  --text-4xl: 2.25rem;   /* 36px */
  --text-5xl: 3rem;      /* 48px */
}
```

## 组件样式

### 卡片组件

```css
.tarot-card {
  background: linear-gradient(145deg, #1a1a2e 0%, #16213e 100%);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
  transition: all 0.3s ease;
}

.tarot-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 12px rgba(0, 0, 0, 0.4);
  border-color: rgba(212, 175, 55, 0.6);
}
```

### 按钮组件

```css
.btn {
  padding: 0.75rem 1.5rem;
  border-radius: 4px;
  font-weight: 500;
  transition: all 0.3s ease;
}

.btn-primary {
  background: linear-gradient(135deg, #d4af37 0%, #b87333 100%);
  color: #0a0a12;
  border: none;
}

.btn-primary:hover {
  background: linear-gradient(135deg, #e6c54b 0%, #ca8743 100%);
  transform: translateY(-2px);
}

.btn-secondary {
  background: transparent;
  color: #d4af37;
  border: 1px solid #d4af37;
}

.btn-secondary:hover {
  background: rgba(212, 175, 55, 0.1);
}
```

### 输入框组件

```css
.input {
  width: 100%;
  padding: 0.75rem 1rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(212, 175, 55, 0.3);
  border-radius: 4px;
  color: #e6e6e6;
  transition: all 0.3s ease;
}

.input:focus {
  outline: none;
  border-color: #d4af37;
  box-shadow: 0 0 0 2px rgba(212, 175, 55, 0.2);
}
```

## 装饰元素

### 神秘符文边框

```css
.rune-border {
  position: relative;
  border: 1px solid rgba(212, 175, 55, 0.3);
}

.rune-border::before,
.rune-border::after {
  content: '✦';
  position: absolute;
  color: #d4af37;
  font-size: 1.2rem;
}

.rune-border::before {
  top: -0.6rem;
  left: 50%;
  transform: translateX(-50%);
}

.rune-border::after {
  bottom: -0.6rem;
  left: 50%;
  transform: translateX(-50%);
}
```

### 星空背景

```css
.starfield {
  background: radial-gradient(circle at 20% 80%, rgba(212, 175, 55, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(192, 192, 192, 0.1) 0%, transparent 50%),
              #0a0a12;
}
```

### 月相装饰

```css
.moon-phase {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #d4af37 0%, #b87333 100%);
  box-shadow: 0 0 20px rgba(212, 175, 55, 0.5);
}
```

## 动画效果

### 翻牌动画

```css
@keyframes cardFlip {
  0% {
    transform: rotateY(0deg);
  }
  50% {
    transform: rotateY(90deg);
  }
  100% {
    transform: rotateY(0deg);
  }
}

.card-flip {
  animation: cardFlip 0.6s ease-in-out;
}
```

### 发光效果

```css
@keyframes glow {
  0%, 100% {
    box-shadow: 0 0 5px rgba(212, 175, 55, 0.5);
  }
  50% {
    box-shadow: 0 0 20px rgba(212, 175, 55, 0.8);
  }
}

.glow-effect {
  animation: glow 2s ease-in-out infinite;
}
```

### 淡入效果

```css
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-in {
  animation: fadeIn 0.5s ease-out;
}
```

## 布局系统

### 网格布局

```css
.grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  padding: 2rem;
}
```

### 卡牌网格

```css
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1.5rem;
}
```

## 响应式断点

```css
/* 移动端 */
@media (max-width: 768px) {
  :root {
    --text-5xl: 2.5rem;
    --text-4xl: 2rem;
    --text-3xl: 1.5rem;
  }
}

/* 平板端 */
@media (min-width: 769px) and (max-width: 1024px) {
  :root {
    --text-5xl: 2.75rem;
    --text-4xl: 2.25rem;
  }
}

/* 桌面端 */
@media (min-width: 1025px) {
  :root {
    --text-5xl: 3rem;
    --text-4xl: 2.5rem;
  }
}
```

## 图标系统

### 推荐图标库

1. **Feather Icons** - 简洁线条图标
2. **Font Awesome** - 全面图标库
3. **Tabler Icons** - 现代风格图标

### 自定义图标

建议创建以下自定义图标：
- 塔罗牌图标
- 星星图标
- 月亮图标
- 太阳图标
- 元素图标（火、水、风、土）

## 图片处理

### 卡牌图片

```css
.tarot-card-image {
  width: 100%;
  height: auto;
  border-radius: 4px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
  transition: transform 0.3s ease;
}

.tarot-card-image:hover {
  transform: scale(1.05);
}
```

### 背景图片

```css
.section-background {
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  position: relative;
}

.section-background::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(10, 10, 18, 0.7);
}
```

## 特殊效果

### 悬浮效果

```css
.float {
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}
```

### 脉动效果

```css
.pulse {
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}
```

## 无障碍设计

### 对比度要求

- 主要文字：至少 4.5:1 对比度
- 次要文字：至少 3:1 对比度
- 大文字：至少 3:1 对比度

### 焦点状态

```css
*:focus {
  outline: 2px solid #d4af37;
  outline-offset: 2px;
}
```

### 屏幕阅读器支持

```css
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
```

## 设计原则总结

1. **神秘感**：深色背景、金色点缀、符文元素
2. **层次感**：通过阴影、渐变、透明度创造深度
3. **一致性**：统一的组件样式、间距、动画
4. **可访问性**：良好的对比度、焦点状态、屏幕阅读器支持
5. **响应式**：适配各种设备尺寸