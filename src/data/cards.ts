/**
 * 塔罗牌数据
 * 78张韦特塔罗牌的完整数据
 * 数据来源: assets/tarot_knowledge.json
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
  symbolism?: Record<string, string>;
}

// 大阿尔卡纳数据
export const majorArcana: TarotCard[] = [
  {
    id: 'major_0',
    name: '愚者',
    nameEn: 'The Fool',
    type: 'major',
    number: 0,
    keywords: ['新开始', '冒险', '自由', '天真', '信仰', '无限潜能', '自发性'],
    keywordsReversed: ['鲁莽', '不负责任', '错失良机', '盲目行动', '恐惧未知'],
    description: '愚者代表着无限的潜能、新的开始、冒险与自发性。这是一张充满纯粹能量的牌，鼓励你放下过去的包袱，跟随内心的直觉去跃入未知。它象征着不用世俗的标准来束缚自己，保持一颗好奇和开放的心。',
    imageUrl: '/assets/images/tarot_cards/major_0.jpg',
    element: '风',
    astrology: '天王星',
    numerology: 0,
    symbolism: {
      '悬崖': '未知与冒险的边缘，但也暗示着潜藏的危险。',
      '白狗': '直觉与本能的指引，也是忠诚的警告者。',
      '行囊': '少量的行李代表放下了过去的重担，轻装上阵。',
      '白玫瑰': '纯洁的思想与未被世俗污染的灵魂。'
    }
  },
  {
    id: 'major_1',
    name: '魔术师',
    nameEn: 'The Magician',
    type: 'major',
    number: 1,
    keywords: ['创造力', '意志力', '技能', '自信', '行动', '资源', '专注'],
    keywordsReversed: ['能力滥用', '欺骗', '才华被压抑', '自我怀疑', '缺乏执行力'],
    description: '魔术师是创造力和意志力的化身。他桌前摆放着四大元素（权杖、圣杯、宝剑、星币），代表你目前已经具备了实现目标所需的所有资源和能力。这是将精神想法转化为现实物质的绝佳时机，专注和自信是成功的关键。',
    imageUrl: '/assets/images/tarot_cards/major_1.jpg',
    element: '风',
    astrology: '水星',
    numerology: 1,
    symbolism: {
      '举起的手与指向地的手': '"如其在上，如其在下"的炼金术法则，连接精神与物质世界。',
      '桌上的四件法器': '构筑世界的四大元素，象征着完备的工具与资源。',
      '无限符号 (∞)': '无穷的智慧与创造潜能。',
      '红玫瑰与白百合': '热情（欲望）与纯洁（思想）的完美平衡。'
    }
  },
  {
    id: 'major_2',
    name: '女祭司',
    nameEn: 'The High Priestess',
    type: 'major',
    number: 2,
    keywords: ['直觉', '潜意识', '神秘智慧', '内在平静', '隐藏的秘密'],
    keywordsReversed: ['忽略直觉', '被表象蒙蔽', '内心混乱', '秘密泄露', '肤浅'],
    description: '女祭司代表着直觉、潜意识、神秘的智慧与内在的平静。她提醒你要学会倾听内心的声音，此时并不适合采取外部的激烈行动，而是应该向内探索。隐藏的秘密或者尚未显露的信息可能会在此刻浮现。',
    imageUrl: '/assets/images/tarot_cards/major_2.jpg',
    element: '水',
    astrology: '月亮',
    numerology: 2,
    symbolism: {
      '黑白双柱': '分别写着B(Boaz)和J(Jachin)，象征着二元性、阴阳、光暗的平衡。',
      '手中的卷轴': '写着TORA，代表隐藏的宇宙法则与深奥的智慧。',
      '脚下的弯月': '与潜意识、直觉以及女性能量相连接。',
      '身后的帷幕': '遮挡着通往潜意识的入口，上面画着棕榈树和石榴，代表丰饶。'
    }
  },
  {
    id: 'major_3',
    name: '皇后',
    nameEn: 'The Empress',
    type: 'major',
    number: 3,
    keywords: ['丰饶', '母性', '感官享受', '自然', '创造力', '滋养', '富足'],
    keywordsReversed: ['创造力停滞', '过度依赖', '缺乏自我关爱', '匮乏', '浪费'],
    description: '皇后是丰饶、母性、感官享受与自然创造力的象征。她代表着一种滋养的能量，预示着项目的开花结果、物质的富足或者是感情的升温。这是一张鼓励你亲近自然，享受生活美好事物的牌。',
    imageUrl: '/assets/images/tarot_cards/major_3.jpg',
    element: '土',
    astrology: '金星',
    numerology: 3,
    symbolism: {
      '茂盛的森林与河流': '源源不断的生命力与情感的自然流动。',
      '金星符号': '代表爱、美、艺术和吸引力。',
      '十二颗星的皇冠': '对应十二星座，象征她在自然界中的统治地位。',
      '丰满的麦穗': '代表着即将到来的丰收与物质的富足。'
    }
  },
  {
    id: 'major_4',
    name: '皇帝',
    nameEn: 'The Emperor',
    type: 'major',
    number: 4,
    keywords: ['权威', '结构', '规则', '权力', '领导力', '秩序', '责任'],
    keywordsReversed: ['滥用职权', '暴政', '固执', '缺乏纪律', '失控', '混乱'],
    description: '皇帝代表着权威、结构、规则和世俗的权力。他是一位父亲的形象，强调逻辑、理性和秩序。在正位时，这意味着你需要建立秩序，承担责任，或者通过坚定的领导力和规则来掌控局面。',
    imageUrl: '/assets/images/tarot_cards/major_4.jpg',
    element: '火',
    astrology: '白羊座',
    numerology: 4,
    symbolism: {
      '白羊座石雕': '刻在王座上，代表着火星的能量、行动力、冲动和领导力。',
      '严酷的岩石山脉': '象征着不可动摇的基础、规则和严酷的现实。',
      '金色的十字圆球': '代表着对世俗物质世界的绝对统治。',
      '盔甲': '即使在和平时期也穿着盔甲，随时准备应对挑战。'
    }
  },
  {
    id: 'major_5',
    name: '教皇',
    nameEn: 'The Hierophant',
    type: 'major',
    number: 5,
    keywords: ['传统', '信仰', '教育', '精神指引', '体制', '团体', '导师'],
    keywordsReversed: ['挑战传统', '打破常规', '摆脱束缚', '质疑权威', '虚伪的导师'],
    description: '教皇代表着传统、信仰、教育和精神指引。他往往象征着一种体制或既定的社会规则（如学校、教会、婚姻）。正位鼓励你遵循传统的智慧，寻求导师的建议，或者融入一个有着共同信仰的团体。',
    imageUrl: '/assets/images/tarot_cards/major_5.jpg',
    element: '土',
    astrology: '金牛座',
    numerology: 5,
    symbolism: {
      '两把交叉的钥匙': '通往外在世界与内在精神世界的理解之钥。',
      '三层皇冠与三重十字': '代表物质、思想和精神三个层面的权威。',
      '两位信徒': '代表着知识的传承和对权威的顺从。',
      '灰色的石柱': '虽然坚固但不如女祭司那般具有神秘的二元性，代表清晰的教条。'
    }
  },
  {
    id: 'major_6',
    name: '恋人',
    nameEn: 'The Lovers',
    type: 'major',
    number: 6,
    keywords: ['爱情', '情感连结', '价值观', '选择', '和谐', '关系'],
    keywordsReversed: ['关系不和谐', '信任破裂', '价值观分歧', '错误选择', '束缚'],
    description: '恋人牌不仅仅代表着浪漫的爱情和深刻的情感连结，更代表着价值观的一致和重要的生命选择。它意味着你正面临一个需要倾听内心、基于真爱而非世俗利益做出的抉择。',
    imageUrl: '/assets/images/tarot_cards/major_6.jpg',
    element: '风',
    astrology: '双子座',
    numerology: 6,
    symbolism: {
      '天使拉斐尔': '神圣的祝福与治愈，代表着超脱世俗的指引。',
      '生命之树与十二团火焰': '位于男人身后，象征欲望与人类的热情。',
      '知善恶树与蛇': '位于女人身后，象征智慧与潜藏的诱惑。',
      '裸体': '坦诚相见，毫无保留的纯粹与脆弱。'
    }
  },
  {
    id: 'major_7',
    name: '战车',
    nameEn: 'The Chariot',
    type: 'major',
    number: 7,
    keywords: ['意志力', '决心', '克服困难', '胜利', '行动力', '专注', '前进'],
    keywordsReversed: ['失控', '方向迷失', '难以逾越的障碍', '沮丧', '停滞'],
    description: '战车代表着意志力、决心、克服困难与胜利。这是一张极具行动力的牌，意味着只要你保持专注，控制住自己内心的冲突（如情绪和理智），就能战胜眼前的阻碍，朝着目标全速前进。',
    imageUrl: '/assets/images/tarot_cards/major_7.jpg',
    element: '水',
    astrology: '巨蟹座',
    numerology: 7,
    symbolism: {
      '黑白双面斯芬克斯': '代表着对立的力量（理智与情感、战车主人必须用强大的意志力驾驭它们）。',
      '星辰顶篷': '与宇宙能量的连接，象征神圣的保护。',
      '城市在身后': '把物质的安逸留在身后，踏上征途。',
      '方形胸甲': '土元素的象征，代表稳定与防御力。'
    }
  },
  {
    id: 'major_8',
    name: '力量',
    nameEn: 'Strength',
    type: 'major',
    number: 8,
    keywords: ['内在勇气', '耐心', '同情心', '柔克刚', '驯服', '坚定'],
    keywordsReversed: ['自我怀疑', '恐惧占上风', '情绪失控', '虚弱', '强硬'],
    description: '力量牌代表着内在的勇气、耐心、同情心和柔克刚。它不是指肉体上的暴力，而是指你能够用温柔和坚定的内心去驯服内心的恐惧（狮子）。面对困难时，用爱与理解代替愤怒与对抗。',
    imageUrl: '/assets/images/tarot_cards/major_8.jpg',
    element: '火',
    astrology: '狮子座',
    numerology: 8,
    symbolism: {
      '狮子': '人类内心的本能、欲望、动物性以及原始的力量。',
      '无限符号 (∞)': '与魔术师相同，代表无穷的精神力量与潜能。',
      '花环': '将自然界的美与和谐作为羁绊，而非铁链。',
      '白袍女子': '纯洁、温柔的精神力量，不战而屈人之兵。'
    }
  },
  {
    id: 'major_9',
    name: '隐士',
    nameEn: 'The Hermit',
    type: 'major',
    number: 9,
    keywords: ['内省', '灵魂指引', '孤独', '深度思考', '智慧', '安静'],
    keywordsReversed: ['过度孤立', '逃避现实', '极度孤独', '被误解', '犹豫不决'],
    description: '隐士代表着内省、寻找灵魂的指引、孤独与深度的思考。这是一段需要你远离人群、向内探索的时期。外界的喧嚣无法给你答案，唯有在安静中审视自我，你才能找到真正的智慧之光。',
    imageUrl: '/assets/images/tarot_cards/major_9.jpg',
    element: '土',
    astrology: '处女座',
    numerology: 9,
    symbolism: {
      '六芒星提灯': '内在的智慧之光，虽然光芒微弱但足以照亮脚下的路。',
      '雪山之巅': '精神的最高境界，远离世俗的喧嚣。',
      '长长的手杖': '经验与智慧的支撑，也是潜意识的探测器。',
      '灰色的斗篷': '代表低调、隐匿和不被外界干扰的决心。'
    }
  },
  {
    id: 'major_10',
    name: '命运之轮',
    nameEn: 'Wheel of Fortune',
    type: 'major',
    number: 10,
    keywords: ['转变', '周期', '好运', '业力', '命运', '循环', '机遇'],
    keywordsReversed: ['坏运气', '停滞', '抗拒改变', '被命运捉弄', '失去控制'],
    description: '命运之轮代表着不可预测的转变、周期的更迭、好运与业力。它提醒你，生命就是不断的循环，无论你现在处于巅峰还是谷底，轮子都在转动。顺应命运的改变，把握住这股向上的推动力。',
    imageUrl: '/assets/images/tarot_cards/major_10.jpg',
    element: '火',
    astrology: '木星',
    numerology: 10,
    symbolism: {
      '轮盘上的字母 (TARO)': '可以拼成 TAROT (塔罗)、TORA (法则)、ROTA (轮子)。',
      '阿努比斯 (上升)': '代表着智慧与向上的力量。',
      '提丰 (下降)': '代表着向下的、破坏性的力量。',
      '四个角落的神兽': '分别是鹰、牛、狮、人，代表四元素、四福音书与固定星座。'
    }
  },
  {
    id: 'major_11',
    name: '正义',
    nameEn: 'Justice',
    type: 'major',
    number: 11,
    keywords: ['平衡', '公正', '真理', '因果', '责任', '决定', '法律'],
    keywordsReversed: ['不公正', '逃避责任', '偏见', '谎言', '不公平', '失衡'],
    description: '正义象征着宇宙能量的一个关键节点。在正位时，它代表着某种力量的平衡与显化，预示着你即将进入一个重要的成长周期。',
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
    keywords: ['牺牲', '新视角', '放下', '等待', '觉醒', '暂停', '奉献'],
    keywordsReversed: ['拖延', '抗拒', '自私', '停滞', '不愿牺牲', '无谓的牺牲'],
    description: '倒吊人象征着宇宙能量的一个关键节点。在正位时，它代表着某种力量的平衡与显化，预示着你即将进入一个重要的成长周期。',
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
    keywords: ['转变', '结束', '重生', '放下', '新生', '转化', '告别'],
    keywordsReversed: ['抗拒变化', '恐惧', '停滞', '无法放下', '延迟', '衰败'],
    description: '死神象征着宇宙能量的一个关键节点。在正位时，它代表着某种力量的平衡与显化，预示着你即将进入一个重要的成长周期。',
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
    keywords: ['平衡', '调和', '耐心', '适度', '和谐', '融合', '中庸'],
    keywordsReversed: ['失衡', '过度', '冲突', '缺乏耐心', '极端', '不协调'],
    description: '节制象征着宇宙能量的一个关键节点。在正位时，它代表着某种力量的平衡与显化，预示着你即将进入一个重要的成长周期。',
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
    keywords: ['束缚', '欲望', '物质主义', '阴影', '依赖', '诱惑', '恐惧'],
    keywordsReversed: ['解放', '克服诱惑', '自由', '觉醒', '打破束缚', '解脱'],
    description: '恶魔象征着宇宙能量的一个关键节点。在正位时，它代表着某种力量的平衡与显化，预示着你即将进入一个重要的成长周期。',
    imageUrl: '/assets/images/tarot_cards/major_15.jpg',
    element: '土',
    astrology: '摩羯座',
    numerology: 15
  },
  {
    id: 'major_16',
    name: '高塔',
    nameEn: 'The Tower',
    type: 'major',
    number: 16,
    keywords: ['突变', '觉醒', '破坏', '真相', '解放', '颠覆', '启示'],
    keywordsReversed: ['恐惧变化', '避免灾难', '延迟', '恐惧', '抗拒', '内在变革'],
    description: '高塔象征着宇宙能量的一个关键节点。在正位时，它代表着某种力量的平衡与显化，预示着你即将进入一个重要的成长周期。',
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
    keywords: ['希望', '灵感', '宁静', '信仰', '更新', '治愈', '指引'],
    keywordsReversed: ['绝望', '缺乏信心', 'disconnect', '失望', '孤独', '失去方向'],
    description: '星星象征着宇宙能量的一个关键节点。在正位时，它代表着某种力量的平衡与显化，预示着你即将进入一个重要的成长周期。',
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
    keywords: ['幻象', '潜意识', '直觉', '恐惧', '不确定', '迷惑', '梦境'],
    keywordsReversed: ['clarity', '真相', '克服恐惧', '理解', '确定', '释放恐惧'],
    description: '月亮象征着宇宙能量的一个关键节点。在正位时，它代表着某种力量的平衡与显化，预示着你即将进入一个重要的成长周期。',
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
    keywords: ['成功', '快乐', '活力', '乐观', '真理', '光明', '温暖'],
    keywordsReversed: ['暂时的困难', '过度乐观', '延迟成功', '内心不安', '缺乏活力'],
    description: '太阳象征着宇宙能量的一个关键节点。在正位时，它代表着某种力量的平衡与显化，预示着你即将进入一个重要的成长周期。',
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
    keywords: ['觉醒', '召唤', '重生', '反思', '救赎', '评估', '复活'],
    keywordsReversed: ['自我怀疑', '逃避', '无法原谅', '停滞', '拒绝改变', '批评'],
    description: '审判象征着宇宙能量的一个关键节点。在正位时，它代表着某种力量的平衡与显化，预示着你即将进入一个重要的成长周期。',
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
    keywords: ['完成', '整合', '成就', '旅程', '圆满', '统一', '实现'],
    keywordsReversed: ['未完成', '延迟', '缺乏闭合', '停滞', '不完整', '空虚'],
    description: '世界象征着宇宙能量的一个关键节点。在正位时，它代表着某种力量的平衡与显化，预示着你即将进入一个重要的成长周期。',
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
    name: '圣杯首牌',
    nameEn: 'Ace of Cups',
    type: 'minor',
    suit: 'cups',
    number: 1,
    keywords: ['情感满溢', '直觉觉醒', '新关系', '爱', '喜悦'],
    keywordsReversed: ['情感堵塞', '失望', '压抑感受', '空虚', '隔阂'],
    description: '圣杯首牌象征着情感的满溢与直觉的觉醒。它代表着一段新关系的开始，或是内心深处被纯粹的爱与喜悦所填满的状态。',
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
    keywords: ['partnership', '爱情', '连接', '平衡', '和谐'],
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
    keywordsReversed: ['孤立', '过度放纵', 'gossip', '失去友谊', '孤独'],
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
    keywords: ['冥想', '反思', 'apathy', '重新评估', '内在关注'],
    keywordsReversed: ['新机会', '觉醒', 'motivation', '接受', '行动'],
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
    keywordsReversed: ['接受', 'moving on', '原谅', '向前看', '找到希望'],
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
    keywordsReversed: ['living in the past', '无法 moving on', '不成熟', '理想化', '现实'],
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
    keywords: ['幻想', '选择', '想象', '愿望', 'illusion'],
    keywordsReversed: ['现实', 'clarity', '做出决定', '专注', '脚踏实地'],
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
    keywords: ['离开', '放弃', '寻求更深意义', 'moving on', '探索'],
    keywordsReversed: ['fear of change', '停滞', '害怕离开', '满足现状', '逃避'],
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
    keywords: ['满足', '愿望成真', '幸福', '情感满足', 'contentment'],
    keywordsReversed: ['不满', '贪婪', 'materialism', '内心空虚', '过度放纵'],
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
    keywordsReversed: ['家庭冲突', '不和谐', 'broken relationships', 'unrealistic expectations', '分离'],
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
    keywordsReversed: ['创意受阻', '不成熟', '情绪化', '缺乏灵感', 'immaturity'],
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
    keywordsReversed: ['不切实际', 'jealousy', 'moodiness', '创意受阻', '理想破灭'],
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
    keywords: ['compassion', '直觉', '情感智慧', 'nurturing', 'empathy'],
    keywordsReversed: ['情绪不稳定', '过度敏感', '依赖', 'martyr', '情感操控'],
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
    keywords: ['情感成熟', '智慧', '平衡', 'diplomacy', 'compassion'],
    keywordsReversed: ['情绪失控', '冷酷', 'manipulative', '情感压抑', '不成熟'],
    description: '圣杯国王象征着情感成熟和智慧。他代表着在情感和理性之间找到平衡的能力。',
    imageUrl: '/assets/images/tarot_cards/cups_14.jpg',
    element: '水'
  }
];

// 小阿尔卡纳 - 星币（土元素）
export const pentacles: TarotCard[] = [
  {
    id: 'pentacles_1',
    name: '星币首牌',
    nameEn: 'Ace of Pentacles',
    type: 'minor',
    suit: 'pentacles',
    number: 1,
    keywords: ['物质机遇', '财富', '新工作', '脚踏实地', '回报'],
    keywordsReversed: ['错失良机', '财务挥霍', '眼高手低', '计划流产', '不稳定'],
    description: '星币首牌代表着物质世界的坚实机遇。它象征着财富的增长、新工作的降临，以及通过脚踏实地的努力获得丰厚回报的潜力。',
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
    keywords: ['平衡', 'adaptability', 'juggling', '灵活', '多任务'],
    keywordsReversed: ['失衡', 'overwhelmed', 'prioritizing', '财务困难', '不灵活'],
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
    keywords: ['teamwork', '合作', '技能', 'craftsmanship', 'quality'],
    keywordsReversed: ['缺乏合作', '平庸', 'laziness', '缺乏技能', '团队冲突'],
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
    keywords: ['安全', '保守', '控制', 'possessiveness', '稳定'],
    keywordsReversed: ['贪婪', 'generosity', 'letting go', '财务不稳定', '过度消费'],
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
    keywords: ['困难', '贫困', 'isolation', '挑战', '物质匮乏'],
    keywordsReversed: ['recovery', '帮助', '改善', '走出困境', '希望'],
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
    keywords: ['generosity', '分享', '给予', '公平', 'abundance'],
    keywordsReversed: ['自私', '不公平', 'strings attached', '贪婪', '债务'],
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
    keywordsReversed: ['impatience', '急于求成', '缺乏规划', '浪费', '延迟'],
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
    keywords: ['技能', 'craftsmanship', '专注', '努力', '精通'],
    keywordsReversed: ['缺乏专注', '平庸', 'laziness', '缺乏目标', '重复'],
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
    keywords: ['独立', 'abundance', '成功', 'luxury', '自给自足'],
    keywordsReversed: ['依赖', 'over-extension', '孤独', 'materialism', '不安全'],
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
    keywords: ['财富', '家庭', 'legacy', '稳定', '长期成功'],
    keywordsReversed: ['财务困难', '家庭冲突', '不稳定', 'loss', '缺乏规划'],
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
    keywords: ['学习', '新技能', 'ambition', 'opportunity', 'practicality'],
    keywordsReversed: ['缺乏目标', 'laziness', '不切实际', '浪费机会', '不成熟'],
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
    keywords: ['勤奋', '可靠', 'responsibility', '耐心', '稳定'],
    keywordsReversed: ['laziness', '不负责任', '急于求成', '缺乏目标', '停滞'],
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
    keywords: ['nurturing', 'practicality', 'abundance', '安全', 'motherly'],
    keywordsReversed: ['嫉妒', 'possessiveness', '过度保护', 'materialism', '忽视自我'],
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
    keywords: ['成功', 'wealth', 'leadership', '稳定', 'abundance'],
    keywordsReversed: ['贪婪', 'materialism', '财务困难', '不稳定', '控制欲'],
    description: '星币国王象征着成功和 wealth。他代表着通过 leadership 和稳定创造 abundance。',
    imageUrl: '/assets/images/tarot_cards/pentacles_14.jpg',
    element: '土'
  }
];

// 小阿尔卡纳 - 宝剑（风元素）
export const swords: TarotCard[] = [
  {
    id: 'swords_1',
    name: '宝剑首牌',
    nameEn: 'Ace of Swords',
    type: 'minor',
    suit: 'swords',
    number: 1,
    keywords: ['突破性洞察力', '理智胜利', '清晰思路', '决策', '斩断乱麻'],
    keywordsReversed: ['思维混乱', '言语伤害', '过度理智', '冷酷', '逻辑死胡同'],
    description: '宝剑首牌代表着突破性的洞察力与理智的胜利。它意味着你将获得清晰的思路去斩断乱麻，是做出重大决策的绝佳时刻。',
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
    keywordsReversed: ['信息过载', '做出决定', '释放', 'clarity', '行动'],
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
    keywords: ['heartbreak', '悲伤', '分离', '痛苦', '背叛'],
    keywordsReversed: ['recovery', '释放', '原谅', 'moving on', '愈合'],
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
    keywordsReversed: ['burnout', '不安', '急于行动', '缺乏休息', '焦虑'],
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
    keywordsReversed: ['和解', 'moving on', '原谅', '接受', '新开始'],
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
    keywords: ['过渡', 'moving on', 'leaving behind', '平静', '旅程'],
    keywordsReversed: ['stuck', '无法 moving on', 'baggage', '过去', '停滞'],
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
    keywords: ['策略', '欺骗', 'cleverness', '逃跑', '独立'],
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
    keywords: ['束缚', '限制', 'victim', '无助', '恐惧'],
    keywordsReversed: ['自由', '新视角', '释放', 'empowerment', 'clarity'],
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
    keywords: ['焦虑', '恐惧', 'worry', '失眠', '噩梦'],
    keywordsReversed: ['希望', 'light at the end', 'recovery', '放下', '光明'],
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
    keywords: ['结束', '背叛', '痛苦', 'rock bottom', '新开始'],
    keywordsReversed: ['recovery', '无法 letting go', '抗拒', '希望', '重生'],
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
    keywords: ['好奇', '警觉', '沟通', '新想法', 'vigilance'],
    keywordsReversed: ['gossipy', '缺乏经验', 'hasty', '防御性', '信息错误'],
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
    keywords: ['行动', '果断', 'ambition', '快速', 'direct'],
    keywordsReversed: ['hasty', '鲁莽', 'impulsive', '缺乏方向', '冲突'],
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
    keywords: ['独立', 'clarity', 'direct', '智慧', '界限'],
    keywordsReversed: ['冷酷', 'bitter', 'manipulative', '过于严厉', '孤独'],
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
    keywords: ['权威', 'intellectual', '公正', '领导力', 'clarity'],
    keywordsReversed: ['滥用权力', 'manipulative', '冷酷', '不公正', 'rigid'],
    description: '宝剑国王象征着权威和 intellectual。他代表着公正和清晰的领导力。',
    imageUrl: '/assets/images/tarot_cards/swords_14.jpg',
    element: '风'
  }
];

// 小阿尔卡纳 - 权杖（火元素）
export const wands: TarotCard[] = [
  {
    id: 'wands_1',
    name: '权杖首牌',
    nameEn: 'Ace of Wands',
    type: 'minor',
    suit: 'wands',
    number: 1,
    keywords: ['爆发的灵感', '全新激情', '行动起点', '动力', '新计划'],
    keywordsReversed: ['灵感枯竭', '动力不足', '时机未成熟', '热情被消耗', '延迟'],
    description: '权杖首牌代表着爆发的灵感与全新的激情。它象征着行动的起点，预示着你拥有极强的动力去开启一项新计划。',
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
    keywords: ['planning', '决定', '未来', '个人力量', 'discovery'],
    keywordsReversed: ['fear of change', '缺乏 planning', '过度谨慎', '错失机会', '停滞'],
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
    keywords: ['foresight', 'expansion', 'leadership', '新视野', 'progress'],
    keywordsReversed: ['障碍', '延迟', 'frustration', '缺乏 foresight', '限制'],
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
    keywords: ['庆祝', '和谐', '家庭', '稳定', 'community'],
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
    keywordsReversed: ['避免冲突', '合作', 'resolution', '和谐', '统一'],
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
    keywords: ['胜利', '成功', '认可', '自信', 'triumph'],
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
    keywordsReversed: ['放弃', 'overwhelmed', '压力', '屈服', '失去立场'],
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
    keywords: ['速度', '行动', '进展', '消息', 'movement'],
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
    keywordsReversed: ['释放', '放下', '委托', '减轻负担', 'burnout'],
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
    keywords: ['探索', '热情', '新想法', '冒险', 'discovery'],
    keywordsReversed: ['缺乏方向', '不成熟', 'hasty', '创意受阻', 'distractions'],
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
    keywords: ['冒险', '热情', 'energy', '行动', '探索'],
    keywordsReversed: ['hasty', '冲动', '缺乏耐心', '鲁莽', '延迟'],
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
    keywords: ['自信', '热情', '独立', '领导力', 'warmth'],
    keywordsReversed: ['自私', '嫉妒', 'insecure', '控制欲', '缺乏自信'],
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
    keywords: ['领导力', 'vision', '企业家', 'bold', 'charisma'],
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
