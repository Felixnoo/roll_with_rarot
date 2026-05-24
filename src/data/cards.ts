/**
 * 塔罗牌数据
 * 78张韦特塔罗牌的完整数据
 * 
 * @author Tarot Learning Platform
 * @date 2024-01-01
 */

// 卡牌类型定义
export interface TarotCard {
  id: string;
  name: string;
  nameEn: string;
  type: 'major' | 'minor';
  suit?: 'cups' | 'pentacles' | 'swords' | 'wands';
  number: number;
  keywords: string[];
  keywordsReversed: string[];
  description: string;
  imageUrl: string;
  element?: string;
  astrology?: string;
  numerology?: number;
}

// 大阿尔卡纳数据
export const majorArcana: TarotCard[] = [
  {
    id: 'major_0',
    name: '愚者',
    nameEn: 'The Fool',
    type: 'major',
    number: 0,
    keywords: ['新开始', '冒险', '自由', '天真', '信仰'],
    keywordsReversed: ['鲁莽', '冲动', '愚蠢', '风险', '不成熟'],
    description: '愚者代表着新的开始和无限的可能性。他象征着纯真的心灵和对未知的勇敢探索。',
    imageUrl: '/assets/images/tarot_cards/major_0.jpg',
    element: '风',
    astrology: '天王星',
    numerology: 0
  },
  {
    id: 'major_1',
    name: '魔术师',
    nameEn: 'The Magician',
    type: 'major',
    number: 1,
    keywords: ['创造力', '技能', '意志力', '自信', '行动'],
    keywordsReversed: ['欺骗', '操纵', '能力不足', '浪费', '延迟'],
    description: '魔术师象征着将想法转化为现实的能力。他拥有所有必要的工具和技能来实现目标。',
    imageUrl: '/assets/images/tarot_cards/major_1.jpg',
    element: '风',
    astrology: '水星',
    numerology: 1
  },
  {
    id: 'major_2',
    name: '女祭司',
    nameEn: 'The High Priestess',
    type: 'major',
    number: 2,
    keywords: ['直觉', '神秘', '内在智慧', '潜意识', '耐心'],
    keywordsReversed: ['忽视直觉', '秘密', '混乱', '缺乏理解', '表面化'],
    description: '女祭司代表着内在的智慧和直觉。她提醒我们倾听内心的声音，相信自己的直觉。',
    imageUrl: '/assets/images/tarot_cards/major_2.jpg',
    element: '水',
    astrology: '月亮',
    numerology: 2
  },
  {
    id: 'major_3',
    name: '女皇',
    nameEn: 'The Empress',
    type: 'major',
    number: 3,
    keywords: ['丰饶', '母性', '自然', '美', '滋养'],
    keywordsReversed: ['依赖', '过度保护', '创造力受阻', '忽视自我', '匮乏'],
    description: '女皇象征着丰饶和母性的能量。她代表着创造力、美和自然的滋养力量。',
    imageUrl: '/assets/images/tarot_cards/major_3.jpg',
    element: '土',
    astrology: '金星',
    numerology: 3
  },
  {
    id: 'major_4',
    name: '皇帝',
    nameEn: 'The Emperor',
    type: 'major',
    number: 4,
    keywords: ['权威', '结构', '稳定', '领导力', '保护'],
    keywordsReversed: ['专制', '僵化', '控制欲', '缺乏纪律', '不稳定'],
    description: '皇帝代表着权威和结构。他象征着建立秩序和提供保护的能力。',
    imageUrl: '/assets/images/tarot_cards/major_4.jpg',
    element: '火',
    astrology: '白羊座',
    numerology: 4
  },
  {
    id: 'major_5',
    name: '教皇',
    nameEn: 'The Hierophant',
    type: 'major',
    number: 5,
    keywords: ['传统', '指导', '信仰', '教育', '智慧'],
    keywordsReversed: ['叛逆', '非传统', '打破规则', '独立思考', '新方法'],
    description: '教皇象征着传统智慧和精神指导。他代表着学习和传承知识的重要性。',
    imageUrl: '/assets/images/tarot_cards/major_5.jpg',
    element: '土',
    astrology: '金牛座',
    numerology: 5
  },
  {
    id: 'major_6',
    name: '恋人',
    nameEn: 'The Lovers',
    type: 'major',
    number: 6,
    keywords: ['爱情', '选择', '关系', '和谐', '价值观'],
    keywordsReversed: ['不和谐', '错误选择', '价值观冲突', '分离', '犹豫'],
    description: '恋人牌象征着爱情和重要的人生选择。它提醒我们跟随内心，做出符合价值观的决定。',
    imageUrl: '/assets/images/tarot_cards/major_6.jpg',
    element: '风',
    astrology: '双子座',
    numerology: 6
  },
  {
    id: 'major_7',
    name: '战车',
    nameEn: 'The Chariot',
    type: 'major',
    number: 7,
    keywords: ['意志力', '胜利', '决心', '行动', '控制'],
    keywordsReversed: ['缺乏方向', '失败', '失控', '阻碍', '犹豫不决'],
    description: '战车象征着通过意志力和决心取得胜利。它代表着克服困难和前进的动力。',
    imageUrl: '/assets/images/tarot_cards/major_7.jpg',
    element: '水',
    astrology: '巨蟹座',
    numerology: 7
  },
  {
    id: 'major_8',
    name: '力量',
    nameEn: 'Strength',
    type: 'major',
    number: 8,
    keywords: ['勇气', '耐心', '内在力量', '同情心', '自律'],
    keywordsReversed: ['软弱', '自我怀疑', '缺乏勇气', '失控', '暴力'],
    description: '力量牌象征着内在的力量和勇气。它代表着用温柔和耐心克服困难的能力。',
    imageUrl: '/assets/images/tarot_cards/major_8.jpg',
    element: '火',
    astrology: '狮子座',
    numerology: 8
  },
  {
    id: 'major_9',
    name: '隐士',
    nameEn: 'The Hermit',
    type: 'major',
    number: 9,
    keywords: ['内省', '孤独', '智慧', '指引', '沉思'],
    keywordsReversed: ['孤立', '逃避', '固执', '孤独感', '拒绝帮助'],
    description: '隐士象征着内省和寻求智慧。它代表着在孤独中找到答案和内在指引。',
    imageUrl: '/assets/images/tarot_cards/major_9.jpg',
    element: '土',
    astrology: '处女座',
    numerology: 9
  },
  {
    id: 'major_10',
    name: '命运之轮',
    nameEn: 'Wheel of Fortune',
    type: 'major',
    number: 10,
    keywords: ['命运', '变化', '机会', '转折点', '运气'],
    keywordsReversed: ['坏运气', '抗拒变化', '错失机会', '停滞', '不稳定'],
    description: '命运之轮象征着生命的循环和变化。它提醒我们抓住机会，接受命运的转折。',
    imageUrl: '/assets/images/tarot_cards/major_10.jpg',
    element: '火',
    astrology: '木星',
    numerology: 10
  },
  {
    id: 'major_11',
    name: '正义',
    nameEn: 'Justice',
    type: 'major',
    number: 11,
    keywords: ['平衡', '公正', '真理', '责任', '因果'],
    keywordsReversed: ['不公正', '逃避责任', '偏见', '谎言', '不公平'],
    description: '正义牌象征着平衡和公正。它提醒我们为自己的行为负责，追求真理和公平。',
    imageUrl: '/assets/images/tarot_cards/major_11.jpg',
    element: '风',
    astrology: '天秤座',
    numerology: 11
  },
  {
    id: 'major_12',
    name: '倒吊人',
    nameEn: 'The Hanged Man',
    type: 'major',
    number: 12,
    keywords: ['牺牲', '新视角', '放下', '等待', '觉醒'],
    keywordsReversed: ['拖延', '抗拒', '自私', '停滞', '不愿牺牲'],
    description: '倒吊人象征着通过牺牲获得新的视角。它提醒我们有时候需要放下执念，从不同角度看问题。',
    imageUrl: '/assets/images/tarot_cards/major_12.jpg',
    element: '水',
    astrology: '海王星',
    numerology: 12
  },
  {
    id: 'major_13',
    name: '死神',
    nameEn: 'Death',
    type: 'major',
    number: 13,
    keywords: ['转变', '结束', '重生', '放下', '新生'],
    keywordsReversed: ['抗拒变化', '恐惧', '停滞', '无法放下', '延迟'],
    description: '死神牌象征着转变和重生。它代表着结束旧的阶段，迎接新的开始。',
    imageUrl: '/assets/images/tarot_cards/major_13.jpg',
    element: '水',
    astrology: '天蝎座',
    numerology: 13
  },
  {
    id: 'major_14',
    name: '节制',
    nameEn: 'Temperance',
    type: 'major',
    number: 14,
    keywords: ['平衡', '调和', '耐心', '适度', '和谐'],
    keywordsReversed: ['失衡', '过度', '冲突', '缺乏耐心', '极端'],
    description: '节制牌象征着平衡和调和。它提醒我们在生活中保持适度，寻找和谐。',
    imageUrl: '/assets/images/tarot_cards/major_14.jpg',
    element: '火',
    astrology: '射手座',
    numerology: 14
  },
  {
    id: 'major_15',
    name: '恶魔',
    nameEn: 'The Devil',
    type: 'major',
    number: 15,
    keywords: ['束缚', '欲望', '物质主义', '阴影', '依赖'],
    keywordsReversed: ['解放', '克服诱惑', '自由', '觉醒', '打破束缚'],
    description: '恶魔牌象征着束缚和欲望。它提醒我们面对内心的阴影，打破物质和欲望的束缚。',
    imageUrl: '/assets/images/tarot_cards/major_15.jpg',
    element: '土',
    astrology: '摩羯座',
    numerology: 15
  },
  {
    id: 'major_16',
    name: '塔',
    nameEn: 'The Tower',
    type: 'major',
    number: 16,
    keywords: ['突变', '觉醒', '破坏', '真相', '解放'],
    keywordsReversed: ['恐惧变化', '避免灾难', '延迟', '恐惧', '抗拒'],
    description: '塔牌象征着突然的变化和觉醒。它代表着旧结构的崩塌和真相的揭示。',
    imageUrl: '/assets/images/tarot_cards/major_16.jpg',
    element: '火',
    astrology: '火星',
    numerology: 16
  },
  {
    id: 'major_17',
    name: '星星',
    nameEn: 'The Star',
    type: 'major',
    number: 17,
    keywords: ['希望', '灵感', '宁静', '信仰', '更新'],
    keywordsReversed: ['绝望', '缺乏信心', ' disconnect', '失望', '孤独'],
    description: '星星牌象征着希望和灵感。它代表着在黑暗中找到光明，保持信仰和希望。',
    imageUrl: '/assets/images/tarot_cards/major_17.jpg',
    element: '风',
    astrology: '水瓶座',
    numerology: 17
  },
  {
    id: 'major_18',
    name: '月亮',
    nameEn: 'The Moon',
    type: 'major',
    number: 18,
    keywords: ['幻象', '潜意识', '直觉', '恐惧', '不确定'],
    keywordsReversed: [' clarity', '真相', '克服恐惧', '理解', '确定'],
    description: '月亮牌象征着幻象和潜意识。它提醒我们面对内心的恐惧，相信直觉。',
    imageUrl: '/assets/images/tarot_cards/major_18.jpg',
    element: '水',
    astrology: '双鱼座',
    numerology: 18
  },
  {
    id: 'major_19',
    name: '太阳',
    nameEn: 'The Sun',
    type: 'major',
    number: 19,
    keywords: ['成功', '快乐', '活力', '乐观', '真理'],
    keywordsReversed: ['暂时的困难', '过度乐观', '延迟成功', '内心不安', '缺乏活力'],
    description: '太阳牌象征着成功和快乐。它代表着光明、活力和积极的能量。',
    imageUrl: '/assets/images/tarot_cards/major_19.jpg',
    element: '火',
    astrology: '太阳',
    numerology: 19
  },
  {
    id: 'major_20',
    name: '审判',
    nameEn: 'Judgement',
    type: 'major',
    number: 20,
    keywords: ['觉醒', '召唤', '重生', '反思', '救赎'],
    keywordsReversed: ['自我怀疑', '逃避', '无法原谅', '停滞', '拒绝改变'],
    description: '审判牌象征着觉醒和重生。它代表着接受召唤，回顾过去，迎接新的开始。',
    imageUrl: '/assets/images/tarot_cards/major_20.jpg',
    element: '火',
    astrology: '冥王星',
    numerology: 20
  },
  {
    id: 'major_21',
    name: '世界',
    nameEn: 'The World',
    type: 'major',
    number: 21,
    keywords: ['完成', '整合', '成就', '旅程', '圆满'],
    keywordsReversed: ['未完成', '延迟', '缺乏闭合', '停滞', '不完整'],
    description: '世界牌象征着完成和圆满。它代表着一个周期的结束和新旅程的开始。',
    imageUrl: '/assets/images/tarot_cards/major_21.jpg',
    element: '土',
    astrology: '土星',
    numerology: 21
  }
];

// 小阿尔卡纳 - 圣杯（水元素）
export const cups: TarotCard[] = [
  {
    id: 'cups_1',
    name: '圣杯一',
    nameEn: 'Ace of Cups',
    type: 'minor',
    suit: 'cups',
    number: 1,
    keywords: ['新感情', '直觉', '创意', '爱', '情感开始'],
    keywordsReversed: ['情感封闭', '错失机会', '空虚', '缺乏爱', '创意受阻'],
    description: '圣杯一象征着新的情感开始和创意的涌现。它代表着爱、直觉和情感的新生。',
    imageUrl: '/assets/images/tarot_cards/cups_1.jpg',
    element: '水'
  },
  {
    id: 'cups_2',
    name: '圣杯二',
    nameEn: 'Two of Cups',
    type: 'minor',
    suit: 'cups',
    number: 2,
    keywords: [' partnership', '爱情', '连接', '平衡', '和谐'],
    keywordsReversed: ['分离', '不和谐', '误解', '失去连接', '自我中心'],
    description: '圣杯二象征着 partnership 和爱情的连接。它代表着两个人之间的情感纽带和和谐。',
    imageUrl: '/assets/images/tarot_cards/cups_2.jpg',
    element: '水'
  },
  {
    id: 'cups_3',
    name: '圣杯三',
    nameEn: 'Three of Cups',
    type: 'minor',
    suit: 'cups',
    number: 3,
    keywords: ['庆祝', '友谊', '社区', '快乐', '分享'],
    keywordsReversed: ['孤立', '过度放纵', ' gossip', '失去友谊', '孤独'],
    description: '圣杯三象征着庆祝和友谊。它代表着与他人分享快乐，享受社交和社区的温暖。',
    imageUrl: '/assets/images/tarot_cards/cups_3.jpg',
    element: '水'
  },
  {
    id: 'cups_4',
    name: '圣杯四',
    nameEn: 'Four of Cups',
    type: 'minor',
    suit: 'cups',
    number: 4,
    keywords: ['冥想', '反思', ' apathy', '重新评估', '内在关注'],
    keywordsReversed: ['新机会', '觉醒', ' motivation', '接受', '行动'],
    description: '圣杯四象征着冥想和反思。它提醒我们有时候需要停下来，重新评估自己的情感和欲望。',
    imageUrl: '/assets/images/tarot_cards/cups_4.jpg',
    element: '水'
  },
  {
    id: 'cups_5',
    name: '圣杯五',
    nameEn: 'Five of Cups',
    type: 'minor',
    suit: 'cups',
    number: 5,
    keywords: ['失落', '悲伤', '遗憾', '失望', '关注负面'],
    keywordsReversed: ['接受', ' moving on', '原谅', '向前看', '找到希望'],
    description: '圣杯五象征着失落和悲伤。它提醒我们关注积极的一面，从失望中学习和成长。',
    imageUrl: '/assets/images/tarot_cards/cups_5.jpg',
    element: '水'
  },
  {
    id: 'cups_6',
    name: '圣杯六',
    nameEn: 'Six of Cups',
    type: 'minor',
    suit: 'cups',
    number: 6,
    keywords: ['怀旧', '童年', '纯真', '回忆', '过去'],
    keywordsReversed: [' living in the past', '无法 moving on', '不成熟', '理想化', '现实'],
    description: '圣杯六象征着怀旧和童年的纯真。它提醒我们珍惜美好的回忆，但也要活在当下。',
    imageUrl: '/assets/images/tarot_cards/cups_6.jpg',
    element: '水'
  },
  {
    id: 'cups_7',
    name: '圣杯七',
    nameEn: 'Seven of Cups',
    type: 'minor',
    suit: 'cups',
    number: 7,
    keywords: ['幻想', '选择', '想象', '愿望', ' illusion'],
    keywordsReversed: ['现实', ' clarity', '做出决定', '专注', '脚踏实地'],
    description: '圣杯七象征着幻想和选择。它提醒我们区分现实和幻想，做出明智的选择。',
    imageUrl: '/assets/images/tarot_cards/cups_7.jpg',
    element: '水'
  },
  {
    id: 'cups_8',
    name: '圣杯八',
    nameEn: 'Eight of Cups',
    type: 'minor',
    suit: 'cups',
    number: 8,
    keywords: ['离开', '放弃', '寻求更深意义', ' moving on', '探索'],
    keywordsReversed: [' fear of change', '停滞', '害怕离开', '满足现状', '逃避'],
    description: '圣杯八象征着离开和寻求更深的意义。它代表着为了更高的目标而放弃现有的舒适。',
    imageUrl: '/assets/images/tarot_cards/cups_8.jpg',
    element: '水'
  },
  {
    id: 'cups_9',
    name: '圣杯九',
    nameEn: 'Nine of Cups',
    type: 'minor',
    suit: 'cups',
    number: 9,
    keywords: ['满足', '愿望成真', '幸福', '情感满足', ' contentment'],
    keywordsReversed: ['不满', '贪婪', ' materialism', '内心空虚', '过度放纵'],
    description: '圣杯九象征着满足和愿望成真。它代表着情感上的满足和幸福。',
    imageUrl: '/assets/images/tarot_cards/cups_9.jpg',
    element: '水'
  },
  {
    id: 'cups_10',
    name: '圣杯十',
    nameEn: 'Ten of Cups',
    type: 'minor',
    suit: 'cups',
    number: 10,
    keywords: ['幸福', '家庭', '和谐', '完美', '情感圆满'],
    keywordsReversed: ['家庭冲突', '不和谐', ' broken relationships', ' unrealistic expectations', '分离'],
    description: '圣杯十象征着幸福和家庭的和谐。它代表着情感上的圆满和完美的人际关系。',
    imageUrl: '/assets/images/tarot_cards/cups_10.jpg',
    element: '水'
  },
  {
    id: 'cups_11',
    name: '圣杯侍从',
    nameEn: 'Page of Cups',
    type: 'minor',
    suit: 'cups',
    number: 11,
    keywords: ['创意', '好奇心', '直觉', '新想法', '情感敏感'],
    keywordsReversed: ['创意受阻', '不成熟', '情绪化', '缺乏灵感', ' immaturity'],
    description: '圣杯侍从象征着创意和好奇心。它代表着新想法的萌芽和情感的敏感。',
    imageUrl: '/assets/images/tarot_cards/cups_11.jpg',
    element: '水'
  },
  {
    id: 'cups_12',
    name: '圣杯骑士',
    nameEn: 'Knight of Cups',
    type: 'minor',
    suit: 'cups',
    number: 12,
    keywords: ['浪漫', '理想主义', '魅力', '创意', '追求梦想'],
    keywordsReversed: ['不切实际', ' jealousy', ' moodiness', '创意受阻', '理想破灭'],
    description: '圣杯骑士象征着浪漫和理想主义。它代表着追求梦想和情感的旅程。',
    imageUrl: '/assets/images/tarot_cards/cups_12.jpg',
    element: '水'
  },
  {
    id: 'cups_13',
    name: '圣杯王后',
    nameEn: 'Queen of Cups',
    type: 'minor',
    suit: 'cups',
    number: 13,
    keywords: [' compassion', '直觉', '情感智慧', ' nurturing', ' empathy'],
    keywordsReversed: ['情绪不稳定', '过度敏感', '依赖', ' martyr', '情感操控'],
    description: '圣杯王后象征着 compassion 和直觉。她代表着情感智慧和 nurturing 的力量。',
    imageUrl: '/assets/images/tarot_cards/cups_13.jpg',
    element: '水'
  },
  {
    id: 'cups_14',
    name: '圣杯国王',
    nameEn: 'King of Cups',
    type: 'minor',
    suit: 'cups',
    number: 14,
    keywords: ['情感成熟', '智慧', '平衡', ' diplomacy', ' compassion'],
    keywordsReversed: ['情绪失控', '冷酷', ' manipulative', '情感压抑', '不成熟'],
    description: '圣杯国王象征着情感成熟和智慧。他代表着在情感和理性之间找到平衡的能力。',
    imageUrl: '/assets/images/tarot_cards/cups_14.jpg',
    element: '水'
  }
];

// 小阿尔卡纳 - 星币（土元素）
export const pentacles: TarotCard[] = [
  {
    id: 'pentacles_1',
    name: '星币一',
    nameEn: 'Ace of Pentacles',
    type: 'minor',
    suit: 'pentacles',
    number: 1,
    keywords: ['新机会', '财富', '稳定', '新开始', '物质成功'],
    keywordsReversed: ['错失机会', '财务困难', '不稳定', '缺乏规划', ' materialism'],
    description: '星币一象征着新的物质机会和财富的开始。它代表着稳定和物质成功的新阶段。',
    imageUrl: '/assets/images/tarot_cards/pentacles_1.jpg',
    element: '土'
  },
  {
    id: 'pentacles_2',
    name: '星币二',
    nameEn: 'Two of Pentacles',
    type: 'minor',
    suit: 'pentacles',
    number: 2,
    keywords: ['平衡', ' adaptability', ' juggling', '灵活', '多任务'],
    keywordsReversed: ['失衡', 'overwhelmed', ' prioritizing', '财务困难', '不灵活'],
    description: '星币二象征着平衡和 adaptability。它代表着在多个任务和责任之间保持平衡的能力。',
    imageUrl: '/assets/images/tarot_cards/pentacles_2.jpg',
    element: '土'
  },
  {
    id: 'pentacles_3',
    name: '星币三',
    nameEn: 'Three of Pentacles',
    type: 'minor',
    suit: 'pentacles',
    number: 3,
    keywords: [' teamwork', '合作', '技能', ' craftsmanship', ' quality'],
    keywordsReversed: ['缺乏合作', '平庸', ' laziness', '缺乏技能', '团队冲突'],
    description: '星币三象征着 teamwork 和合作。它代表着通过合作和技能创造出高质量的成果。',
    imageUrl: '/assets/images/tarot_cards/pentacles_3.jpg',
    element: '土'
  },
  {
    id: 'pentacles_4',
    name: '星币四',
    nameEn: 'Four of Pentacles',
    type: 'minor',
    suit: 'pentacles',
    number: 4,
    keywords: ['安全', '保守', '控制', ' possessiveness', '稳定'],
    keywordsReversed: ['贪婪', 'generosity', ' letting go', '财务不稳定', '过度消费'],
    description: '星币四象征着安全和保守。它提醒我们在追求稳定的同时，也要保持开放和 generosity。',
    imageUrl: '/assets/images/tarot_cards/pentacles_4.jpg',
    element: '土'
  },
  {
    id: 'pentacles_5',
    name: '星币五',
    nameEn: 'Five of Pentacles',
    type: 'minor',
    suit: 'pentacles',
    number: 5,
    keywords: ['困难', '贫困', ' isolation', '挑战', '物质匮乏'],
    keywordsReversed: [' recovery', '帮助', '改善', '走出困境', '希望'],
    description: '星币五象征着物质上的困难和挑战。它提醒我们在困境中寻找帮助和希望。',
    imageUrl: '/assets/images/tarot_cards/pentacles_5.jpg',
    element: '土'
  },
  {
    id: 'pentacles_6',
    name: '星币六',
    nameEn: 'Six of Pentacles',
    type: 'minor',
    suit: 'pentacles',
    number: 6,
    keywords: ['generosity', '分享', '给予', '公平', ' abundance'],
    keywordsReversed: ['自私', '不公平', ' strings attached', '贪婪', '债务'],
    description: '星币六象征着 generosity 和分享。它代表着给予和接受之间的平衡。',
    imageUrl: '/assets/images/tarot_cards/pentacles_6.jpg',
    element: '土'
  },
  {
    id: 'pentacles_7',
    name: '星币七',
    nameEn: 'Seven of Pentacles',
    type: 'minor',
    suit: 'pentacles',
    number: 7,
    keywords: ['耐心', '投资', '长期目标', '等待', '收获'],
    keywordsReversed: [' impatience', '急于求成', '缺乏规划', '浪费', '延迟'],
    description: '星币七象征着耐心和长期投资。它提醒我们等待收获，坚持长期目标。',
    imageUrl: '/assets/images/tarot_cards/pentacles_7.jpg',
    element: '土'
  },
  {
    id: 'pentacles_8',
    name: '星币八',
    nameEn: 'Eight of Pentacles',
    type: 'minor',
    suit: 'pentacles',
    number: 8,
    keywords: ['技能', ' craftsmanship', '专注', '努力', '精通'],
    keywordsReversed: ['缺乏专注', '平庸', ' laziness', '缺乏目标', '重复'],
    description: '星币八象征着技能和 craftsmanship。它代表着通过专注和努力达到精通。',
    imageUrl: '/assets/images/tarot_cards/pentacles_8.jpg',
    element: '土'
  },
  {
    id: 'pentacles_9',
    name: '星币九',
    nameEn: 'Nine of Pentacles',
    type: 'minor',
    suit: 'pentacles',
    number: 9,
    keywords: ['独立', ' abundance', '成功', ' luxury', '自给自足'],
    keywordsReversed: ['依赖', 'over-extension', '孤独', ' materialism', '不安全'],
    description: '星币九象征着独立和 abundance。它代表着通过努力获得的成功和自给自足。',
    imageUrl: '/assets/images/tarot_cards/pentacles_9.jpg',
    element: '土'
  },
  {
    id: 'pentacles_10',
    name: '星币十',
    nameEn: 'Ten of Pentacles',
    type: 'minor',
    suit: 'pentacles',
    number: 10,
    keywords: ['财富', '家庭', ' legacy', '稳定', '长期成功'],
    keywordsReversed: ['财务困难', '家庭冲突', '不稳定', ' loss', '缺乏规划'],
    description: '星币十象征着财富和家庭的 legacy。它代表着长期的稳定和成功。',
    imageUrl: '/assets/images/tarot_cards/pentacles_10.jpg',
    element: '土'
  },
  {
    id: 'pentacles_11',
    name: '星币侍从',
    nameEn: 'Page of Pentacles',
    type: 'minor',
    suit: 'pentacles',
    number: 11,
    keywords: ['学习', '新技能', ' ambition', ' opportunity', ' practicality'],
    keywordsReversed: ['缺乏目标', ' laziness', '不切实际', '浪费机会', '不成熟'],
    description: '星币侍从象征着学习和新技能。它代表着新的机会和 practicality 的态度。',
    imageUrl: '/assets/images/tarot_cards/pentacles_11.jpg',
    element: '土'
  },
  {
    id: 'pentacles_12',
    name: '星币骑士',
    nameEn: 'Knight of Pentacles',
    type: 'minor',
    suit: 'pentacles',
    number: 12,
    keywords: ['勤奋', '可靠', ' responsibility', '耐心', '稳定'],
    keywordsReversed: [' laziness', '不负责任', '急于求成', '缺乏目标', '停滞'],
    description: '星币骑士象征着勤奋和可靠。它代表着负责任和稳定的态度。',
    imageUrl: '/assets/images/tarot_cards/pentacles_12.jpg',
    element: '土'
  },
  {
    id: 'pentacles_13',
    name: '星币王后',
    nameEn: 'Queen of Pentacles',
    type: 'minor',
    suit: 'pentacles',
    number: 13,
    keywords: [' nurturing', ' practicality', ' abundance', '安全', ' motherly'],
    keywordsReversed: ['嫉妒', ' possessiveness', '过度保护', ' materialism', '忽视自我'],
    description: '星币王后象征着 nurturing 和 practicality。她代表着创造 abundance 和安全的能力。',
    imageUrl: '/assets/images/tarot_cards/pentacles_13.jpg',
    element: '土'
  },
  {
    id: 'pentacles_14',
    name: '星币国王',
    nameEn: 'King of Pentacles',
    type: 'minor',
    suit: 'pentacles',
    number: 14,
    keywords: ['成功', ' wealth', ' leadership', '稳定', ' abundance'],
    keywordsReversed: ['贪婪', ' materialism', '财务困难', '不稳定', '控制欲'],
    description: '星币国王象征着成功和 wealth。他代表着通过 leadership 和稳定创造 abundance。',
    imageUrl: '/assets/images/tarot_cards/pentacles_14.jpg',
    element: '土'
  }
];

// 小阿尔卡纳 - 宝剑（风元素）
export const swords: TarotCard[] = [
  {
    id: 'swords_1',
    name: '宝剑一',
    nameEn: 'Ace of Swords',
    type: 'minor',
    suit: 'swords',
    number: 1,
    keywords: [' clarity', '真相', '新想法', '突破', '正义'],
    keywordsReversed: ['混乱', '误解', '缺乏 clarity', '暴力', '不公正'],
    description: '宝剑一象征着 clarity 和真相。它代表着新的想法和突破性的理解。',
    imageUrl: '/assets/images/tarot_cards/swords_1.jpg',
    element: '风'
  },
  {
    id: 'swords_2',
    name: '宝剑二',
    nameEn: 'Two of Swords',
    type: 'minor',
    suit: 'swords',
    number: 2,
    keywords: ['僵局', '决定', '平衡', '犹豫', '内心冲突'],
    keywordsReversed: ['信息过载', '做出决定', '释放', ' clarity', '行动'],
    description: '宝剑二象征着僵局和决定。它提醒我们在面对困难选择时寻找 clarity。',
    imageUrl: '/assets/images/tarot_cards/swords_2.jpg',
    element: '风'
  },
  {
    id: 'swords_3',
    name: '宝剑三',
    nameEn: 'Three of Swords',
    type: 'minor',
    suit: 'swords',
    number: 3,
    keywords: [' heartbreak', '悲伤', '分离', '痛苦', '背叛'],
    keywordsReversed: [' recovery', '释放', '原谅', ' moving on', '愈合'],
    description: '宝剑三象征着 heartbreak 和悲伤。它提醒我们面对痛苦，最终走向愈合。',
    imageUrl: '/assets/images/tarot_cards/swords_3.jpg',
    element: '风'
  },
  {
    id: 'swords_4',
    name: '宝剑四',
    nameEn: 'Four of Swords',
    type: 'minor',
    suit: 'swords',
    number: 4,
    keywords: ['休息', '恢复', '冥想', '和平', '准备'],
    keywordsReversed: [' burnout', '不安', '急于行动', '缺乏休息', '焦虑'],
    description: '宝剑四象征着休息和恢复。它提醒我们需要停下来，为下一步做准备。',
    imageUrl: '/assets/images/tarot_cards/swords_4.jpg',
    element: '风'
  },
  {
    id: 'swords_5',
    name: '宝剑五',
    nameEn: 'Five of Swords',
    type: 'minor',
    suit: 'swords',
    number: 5,
    keywords: ['冲突', '失败', '赢', '竞争', '自私'],
    keywordsReversed: ['和解', ' moving on', '原谅', '接受', '新开始'],
    description: '宝剑五象征着冲突和竞争。它提醒我们有时候胜利的代价可能太高。',
    imageUrl: '/assets/images/tarot_cards/swords_5.jpg',
    element: '风'
  },
  {
    id: 'swords_6',
    name: '宝剑六',
    nameEn: 'Six of Swords',
    type: 'minor',
    suit: 'swords',
    number: 6,
    keywords: ['过渡', ' moving on', ' leaving behind', '平静', '旅程'],
    keywordsReversed: [' stuck', '无法 moving on', ' baggage', '过去', '停滞'],
    description: '宝剑六象征着过渡和 moving on。它代表着离开困难，走向更平静的地方。',
    imageUrl: '/assets/images/tarot_cards/swords_6.jpg',
    element: '风'
  },
  {
    id: 'swords_7',
    name: '宝剑七',
    nameEn: 'Seven of Swords',
    type: 'minor',
    suit: 'swords',
    number: 7,
    keywords: ['策略', '欺骗', ' cleverness', '逃跑', '独立'],
    keywordsReversed: ['坦诚', '失败', '被发现', '责任感', '合作'],
    description: '宝剑七象征着策略和 cleverness。它提醒我们有时候需要机智地处理情况。',
    imageUrl: '/assets/images/tarot_cards/swords_7.jpg',
    element: '风'
  },
  {
    id: 'swords_8',
    name: '宝剑八',
    nameEn: 'Eight of Swords',
    type: 'minor',
    suit: 'swords',
    number: 8,
    keywords: ['束缚', '限制', ' victim', '无助', '恐惧'],
    keywordsReversed: ['自由', '新视角', '释放', ' empowerment', ' clarity'],
    description: '宝剑八象征着束缚和限制。它提醒我们这些限制往往是 self-imposed。',
    imageUrl: '/assets/images/tarot_cards/swords_8.jpg',
    element: '风'
  },
  {
    id: 'swords_9',
    name: '宝剑九',
    nameEn: 'Nine of Swords',
    type: 'minor',
    suit: 'swords',
    number: 9,
    keywords: ['焦虑', '恐惧', ' worry', '失眠', '噩梦'],
    keywordsReversed: ['希望', ' light at the end', ' recovery', '放下', '光明'],
    description: '宝剑九象征着焦虑和恐惧。它提醒我们这些担忧往往是 exaggerated。',
    imageUrl: '/assets/images/tarot_cards/swords_9.jpg',
    element: '风'
  },
  {
    id: 'swords_10',
    name: '宝剑十',
    nameEn: 'Ten of Swords',
    type: 'minor',
    suit: 'swords',
    number: 10,
    keywords: ['结束', '背叛', '痛苦', ' rock bottom', '新开始'],
    keywordsReversed: [' recovery', '无法 letting go', '抗拒', '希望', '重生'],
    description: '宝剑十象征着结束和 rock bottom。它代表着最坏的情况已经过去，只能向上。',
    imageUrl: '/assets/images/tarot_cards/swords_10.jpg',
    element: '风'
  },
  {
    id: 'swords_11',
    name: '宝剑侍从',
    nameEn: 'Page of Swords',
    type: 'minor',
    suit: 'swords',
    number: 11,
    keywords: ['好奇', '警觉', '沟通', '新想法', ' vigilance'],
    keywordsReversed: [' gossipy', '缺乏经验', ' hasty', '防御性', '信息错误'],
    description: '宝剑侍从象征着好奇和警觉。它代表着新想法和沟通的能量。',
    imageUrl: '/assets/images/tarot_cards/swords_11.jpg',
    element: '风'
  },
  {
    id: 'swords_12',
    name: '宝剑骑士',
    nameEn: 'Knight of Swords',
    type: 'minor',
    suit: 'swords',
    number: 12,
    keywords: ['行动', '果断', ' ambition', '快速', ' direct'],
    keywordsReversed: [' hasty', '鲁莽', ' impulsive', '缺乏方向', '冲突'],
    description: '宝剑骑士象征着行动和果断。它代表着快速和 direct 的能量。',
    imageUrl: '/assets/images/tarot_cards/swords_12.jpg',
    element: '风'
  },
  {
    id: 'swords_13',
    name: '宝剑王后',
    nameEn: 'Queen of Swords',
    type: 'minor',
    suit: 'swords',
    number: 13,
    keywords: ['独立', ' clarity', ' direct', '智慧', '界限'],
    keywordsReversed: ['冷酷', ' bitter', ' manipulative', '过于严厉', '孤独'],
    description: '宝剑王后象征着独立和 clarity。她代表着智慧和 direct 的沟通。',
    imageUrl: '/assets/images/tarot_cards/swords_13.jpg',
    element: '风'
  },
  {
    id: 'swords_14',
    name: '宝剑国王',
    nameEn: 'King of Swords',
    type: 'minor',
    suit: 'swords',
    number: 14,
    keywords: ['权威', ' intellectual', '公正', '领导力', ' clarity'],
    keywordsReversed: ['滥用权力', ' manipulative', '冷酷', '不公正', ' rigid'],
    description: '宝剑国王象征着权威和 intellectual。他代表着公正和清晰的领导力。',
    imageUrl: '/assets/images/tarot_cards/swords_14.jpg',
    element: '风'
  }
];

// 小阿尔卡纳 - 权杖（火元素）
export const wands: TarotCard[] = [
  {
    id: 'wands_1',
    name: '权杖一',
    nameEn: 'Ace of Wands',
    type: 'minor',
    suit: 'wands',
    number: 1,
    keywords: ['灵感', '新开始', '创造力', '潜力', ' passion'],
    keywordsReversed: ['缺乏灵感', '延迟', '创意受阻', '缺乏方向', ' distractions'],
    description: '权杖一象征着灵感和新的开始。它代表着创造力和 passion 的涌现。',
    imageUrl: '/assets/images/tarot_cards/wands_1.jpg',
    element: '火'
  },
  {
    id: 'wands_2',
    name: '权杖二',
    nameEn: 'Two of Wands',
    type: 'minor',
    suit: 'wands',
    number: 2,
    keywords: [' planning', '决定', '未来', '个人力量', ' discovery'],
    keywordsReversed: [' fear of change', '缺乏 planning', '过度谨慎', '错失机会', '停滞'],
    description: '权杖二象征着 planning 和决定。它代表着为未来做计划和个人力量的运用。',
    imageUrl: '/assets/images/tarot_cards/wands_2.jpg',
    element: '火'
  },
  {
    id: 'wands_3',
    name: '权杖三',
    nameEn: 'Three of Wands',
    type: 'minor',
    suit: 'wands',
    number: 3,
    keywords: [' foresight', ' expansion', ' leadership', '新视野', ' progress'],
    keywordsReversed: ['障碍', '延迟', ' frustration', '缺乏 foresight', '限制'],
    description: '权杖三象征着 foresight 和 expansion。它代表着看到新视野和领导力。',
    imageUrl: '/assets/images/tarot_cards/wands_3.jpg',
    element: '火'
  },
  {
    id: 'wands_4',
    name: '权杖四',
    nameEn: 'Four of Wands',
    type: 'minor',
    suit: 'wands',
    number: 4,
    keywords: ['庆祝', '和谐', '家庭', '稳定', ' community'],
    keywordsReversed: ['不稳定', '缺乏支持', '过渡期', '家庭冲突', '孤独'],
    description: '权杖四象征着庆祝和和谐。它代表着家庭和 community 的稳定。',
    imageUrl: '/assets/images/tarot_cards/wands_4.jpg',
    element: '火'
  },
  {
    id: 'wands_5',
    name: '权杖五',
    nameEn: 'Five of Wands',
    type: 'minor',
    suit: 'wands',
    number: 5,
    keywords: ['冲突', '竞争', '挑战', '多样性', '成长'],
    keywordsReversed: ['避免冲突', '合作', ' resolution', '和谐', '统一'],
    description: '权杖五象征着冲突和竞争。它代表着通过挑战成长和学习。',
    imageUrl: '/assets/images/tarot_cards/wands_5.jpg',
    element: '火'
  },
  {
    id: 'wands_6',
    name: '权杖六',
    nameEn: 'Six of Wands',
    type: 'minor',
    suit: 'wands',
    number: 6,
    keywords: ['胜利', '成功', '认可', '自信', ' triumph'],
    keywordsReversed: ['失败', '缺乏认可', '自大', '延迟', '跌落'],
    description: '权杖六象征着胜利和成功。它代表着得到认可和自信的时刻。',
    imageUrl: '/assets/images/tarot_cards/wands_6.jpg',
    element: '火'
  },
  {
    id: 'wands_7',
    name: '权杖七',
    nameEn: 'Seven of Wands',
    type: 'minor',
    suit: 'wands',
    number: 7,
    keywords: ['防御', '坚持', '挑战', '勇气', '立场'],
    keywordsReversed: ['放弃', ' overwhelmed', '压力', '屈服', '失去立场'],
    description: '权杖七象征着防御和坚持。它代表着面对挑战时保持立场的勇气。',
    imageUrl: '/assets/images/tarot_cards/wands_7.jpg',
    element: '火'
  },
  {
    id: 'wands_8',
    name: '权杖八',
    nameEn: 'Eight of Wands',
    type: 'minor',
    suit: 'wands',
    number: 8,
    keywords: ['速度', '行动', '进展', '消息', ' movement'],
    keywordsReversed: ['延迟', '挫折', '等待', '缺乏进展', '混乱'],
    description: '权杖八象征着速度和行动。它代表着快速的进展和 movement。',
    imageUrl: '/assets/images/tarot_cards/wands_8.jpg',
    element: '火'
  },
  {
    id: 'wands_9',
    name: '权杖九',
    nameEn: 'Nine of Wands',
    type: 'minor',
    suit: 'wands',
    number: 9,
    keywords: ['韧性', '坚持', '毅力', '边界', '最后冲刺'],
    keywordsReversed: ['疲惫', '放弃', '过度防御', '固执', '缺乏韧性'],
    description: '权杖九象征着韧性和坚持。它代表着在最后阶段保持毅力。',
    imageUrl: '/assets/images/tarot_cards/wands_9.jpg',
    element: '火'
  },
  {
    id: 'wands_10',
    name: '权杖十',
    nameEn: 'Ten of Wands',
    type: 'minor',
    suit: 'wands',
    number: 10,
    keywords: ['负担', '责任', '压力', '努力', '完成'],
    keywordsReversed: ['释放', '放下', '委托', '减轻负担', ' burnout'],
    description: '权杖十象征着负担和责任。它提醒我们有时候需要放下一些东西。',
    imageUrl: '/assets/images/tarot_cards/wands_10.jpg',
    element: '火'
  },
  {
    id: 'wands_11',
    name: '权杖侍从',
    nameEn: 'Page of Wands',
    type: 'minor',
    suit: 'wands',
    number: 11,
    keywords: ['探索', '热情', '新想法', '冒险', ' discovery'],
    keywordsRewards: ['缺乏方向', '不成熟', ' hasty', '创意受阻', ' distractions'],
    description: '权杖侍从象征着探索和热情。它代表着新想法和冒险的精神。',
    imageUrl: '/assets/images/tarot_cards/wands_11.jpg',
    element: '火'
  },
  {
    id: 'wands_12',
    name: '权杖骑士',
    nameEn: 'Knight of Wands',
    type: 'minor',
    suit: 'wands',
    number: 12,
    keywords: ['冒险', '热情', ' energy', '行动', '探索'],
    keywordsReversed: [' hasty', '冲动', '缺乏耐心', '鲁莽', '延迟'],
    description: '权杖骑士象征着冒险和热情。它代表着充满 energy 的行动和探索。',
    imageUrl: '/assets/images/tarot_cards/wands_12.jpg',
    element: '火'
  },
  {
    id: 'wands_13',
    name: '权杖王后',
    nameEn: 'Queen of Wands',
    type: 'minor',
    suit: 'wands',
    number: 13,
    keywords: ['自信', '热情', '独立', '领导力', ' warmth'],
    keywordsReversed: ['自私', '嫉妒', ' insecure', '控制欲', '缺乏自信'],
    description: '权杖王后象征着自信和热情。她代表着独立和温暖的领导力。',
    imageUrl: '/assets/images/tarot_cards/wands_13.jpg',
    element: '火'
  },
  {
    id: 'wands_14',
    name: '权杖国王',
    nameEn: 'King of Wands',
    type: 'minor',
    suit: 'wands',
    number: 14,
    keywords: ['领导力', ' vision', '企业家', ' bold', ' charisma'],
    keywordsReversed: ['冲动', '霸道', '不切实际', '缺乏 vision', '控制欲'],
    description: '权杖国王象征着领导力和 vision。他代表着 bold 和 charismatic 的领导风格。',
    imageUrl: '/assets/images/tarot_cards/wands_14.jpg',
    element: '火'
  }
];

// 所有卡牌
export const allCards: TarotCard[] = [
  ...majorArcana,
  ...cups,
  ...pentacles,
  ...swords,
  ...wands
];

// 按类型分组
export const cardsByType = {
  major: majorArcana,
  minor: [...cups, ...pentacles, ...swords, ...wands]
};

// 按花色分组
export const cardsBySuit = {
  cups,
  pentacles,
  swords,
  wands
};

// 获取卡牌
export function getCardById(id: string): TarotCard | undefined {
  return allCards.find(card => card.id === id);
}

// 获取随机卡牌
export function getRandomCard(): TarotCard {
  const randomIndex = Math.floor(Math.random() * allCards.length);
  return allCards[randomIndex];
}

// 获取随机卡牌（可选是否逆位）
export function getRandomCardWithReversed(): { card: TarotCard; isReversed: boolean } {
  const card = getRandomCard();
  const isReversed = Math.random() < 0.5;
  return { card, isReversed };
}

// 洗牌
export function shuffleCards(): TarotCard[] {
  const shuffled = [...allCards];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
