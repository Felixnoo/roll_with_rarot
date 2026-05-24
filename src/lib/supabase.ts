/**
 * Supabase 客户端配置
 * 塔罗牌学习平台 - 数据库连接
 * 
 * @author Tarot Learning Platform
 * @date 2024-01-01
 */

import { createClient } from '@supabase/supabase-js';

// 环境变量
const supabaseUrl = import.meta.env.SUPABASE_URL;
const supabaseAnonKey = import.meta.env.SUPABASE_ANON_KEY;

// 验证环境变量
if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('缺少 Supabase 环境变量。请检查 .env 文件。');
}

// 创建 Supabase 客户端
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  },
  realtime: {
    params: {
      eventsPerSecond: 10
    }
  }
});

// 数据库表名常量
export const TABLES = {
  LEARNING_PROGRESS: 'learning_progress',
  DAILY_DRAWS: 'daily_draws',
  LEARNING_JOURNAL: 'learning_journal',
  QUIZ_SCORES: 'quiz_scores',
  USER_PREFERENCES: 'user_preferences',
  USER_STATS: 'user_stats'
} as const;

// 认证相关函数
export const auth = {
  // 注册
  signUp: async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password
    });
    return { data, error };
  },

  // 登录
  signIn: async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    return { data, error };
  },

  // 登出
  signOut: async () => {
    const { error } = await supabase.auth.signOut();
    return { error };
  },

  // 获取当前用户
  getUser: async () => {
    const { data: { user }, error } = await supabase.auth.getUser();
    return { user, error };
  },

  // 获取当前会话
  getSession: async () => {
    const { data: { session }, error } = await supabase.auth.getSession();
    return { session, error };
  },

  // 监听认证状态变化
  onAuthStateChange: (callback: (event: string, session: any) => void) => {
    return supabase.auth.onAuthStateChange(callback);
  }
};

// 实时订阅相关函数
export const realtime = {
  // 订阅表变化
  subscribe: (table: string, callback: (payload: any) => void) => {
    return supabase
      .channel(`${table}_changes`)
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: table },
        callback
      )
      .subscribe();
  },

  // 订阅特定事件
  subscribeToEvent: (table: string, event: 'INSERT' | 'UPDATE' | 'DELETE', callback: (payload: any) => void) => {
    return supabase
      .channel(`${table}_${event.toLowerCase()}`)
      .on('postgres_changes', 
        { event: event, schema: 'public', table: table },
        callback
      )
      .subscribe();
  },

  // 取消订阅
  unsubscribe: (subscription: any) => {
    return supabase.removeChannel(subscription);
  }
};

// 学习进度相关函数
export const progress = {
  // 获取用户学习进度
  getUserProgress: async (userId: string) => {
    const { data, error } = await supabase
      .from(TABLES.LEARNING_PROGRESS)
      .select('*')
      .eq('user_id', userId)
      .order('module_id', { ascending: true })
      .order('lesson_id', { ascending: true });
    return { data, error };
  },

  // 更新课程完成状态
  updateLessonStatus: async (userId: string, moduleId: number, lessonId: number, completed: boolean, notes?: string) => {
    const { data, error } = await supabase
      .from(TABLES.LEARNING_PROGRESS)
      .upsert({
        user_id: userId,
        module_id: moduleId,
        lesson_id: lessonId,
        completed: completed,
        completed_at: completed ? new Date().toISOString() : null,
        notes: notes
      })
      .select();
    return { data, error };
  },

  // 获取课程笔记
  getLessonNotes: async (userId: string, moduleId: number, lessonId: number) => {
    const { data, error } = await supabase
      .from(TABLES.LEARNING_PROGRESS)
      .select('notes')
      .eq('user_id', userId)
      .eq('module_id', moduleId)
      .eq('lesson_id', lessonId)
      .single();
    return { data, error };
  }
};

// 每日抽牌相关函数
export const dailyDraws = {
  // 获取今日抽牌
  getTodayDraw: async (userId: string) => {
    const today = new Date().toISOString().split('T')[0];
    const { data, error } = await supabase
      .from(TABLES.DAILY_DRAWS)
      .select('*')
      .eq('user_id', userId)
      .eq('draw_date', today)
      .single();
    return { data, error };
  },

  // 保存抽牌结果
  saveDraw: async (userId: string, cardId: string, isReversed: boolean, keywords: string[]) => {
    const today = new Date().toISOString().split('T')[0];
    const { data, error } = await supabase
      .from(TABLES.DAILY_DRAWS)
      .upsert({
        user_id: userId,
        card_id: cardId,
        draw_date: today,
        is_reversed: isReversed,
        keywords: keywords
      })
      .select();
    return { data, error };
  },

  // 更新反思
  updateReflection: async (userId: string, reflection: string) => {
    const today = new Date().toISOString().split('T')[0];
    const { data, error } = await supabase
      .from(TABLES.DAILY_DRAWS)
      .update({ reflection: reflection })
      .eq('user_id', userId)
      .eq('draw_date', today)
      .select();
    return { data, error };
  },

  // 获取抽牌历史
  getDrawHistory: async (userId: string, limit: number = 30) => {
    const { data, error } = await supabase
      .from(TABLES.DAILY_DRAWS)
      .select('*')
      .eq('user_id', userId)
      .order('draw_date', { ascending: false })
      .limit(limit);
    return { data, error };
  }
};

// 学习日记相关函数
export const journal = {
  // 获取日记列表
  getEntries: async (userId: string, page: number = 1, pageSize: number = 10) => {
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;
    
    const { data, error, count } = await supabase
      .from(TABLES.LEARNING_JOURNAL)
      .select('*', { count: 'exact' })
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .range(from, to);
    return { data, error, count };
  },

  // 创建日记
  createEntry: async (userId: string, entry: {
    title: string;
    content: string;
    entry_type: string;
    related_card_id?: string;
    related_lesson_id?: number;
    tags?: string[];
  }) => {
    const { data, error } = await supabase
      .from(TABLES.LEARNING_JOURNAL)
      .insert({
        user_id: userId,
        ...entry
      })
      .select();
    return { data, error };
  },

  // 更新日记
  updateEntry: async (entryId: string, updates: {
    title?: string;
    content?: string;
    tags?: string[];
  }) => {
    const { data, error } = await supabase
      .from(TABLES.LEARNING_JOURNAL)
      .update(updates)
      .eq('id', entryId)
      .select();
    return { data, error };
  },

  // 删除日记
  deleteEntry: async (entryId: string) => {
    const { error } = await supabase
      .from(TABLES.LEARNING_JOURNAL)
      .delete()
      .eq('id', entryId);
    return { error };
  }
};

// 测验成绩相关函数
export const quizScores = {
  // 保存测验成绩
  saveScore: async (userId: string, score: {
    quiz_type: string;
    score: number;
    total_questions: number;
    correct_answers: number;
    time_taken?: number;
    wrong_answers?: any[];
    lesson_id?: number;
  }) => {
    const { data, error } = await supabase
      .from(TABLES.QUIZ_SCORES)
      .insert({
        user_id: userId,
        ...score
      })
      .select();
    return { data, error };
  },

  // 获取测验历史
  getHistory: async (userId: string, quizType?: string, limit: number = 20) => {
    let query = supabase
      .from(TABLES.QUIZ_SCORES)
      .select('*')
      .eq('user_id', userId)
      .order('completed_at', { ascending: false })
      .limit(limit);
    
    if (quizType) {
      query = query.eq('quiz_type', quizType);
    }
    
    const { data, error } = await query;
    return { data, error };
  },

  // 获取统计数据
  getStats: async (userId: string) => {
    const { data, error } = await supabase
      .from(TABLES.QUIZ_SCORES)
      .select('score, total_questions, correct_answers')
      .eq('user_id', userId);
    
    if (error) return { data: null, error };
    
    const totalQuizzes = data.length;
    const totalScore = data.reduce((sum, q) => sum + q.score, 0);
    const totalCorrect = data.reduce((sum, q) => sum + q.correct_answers, 0);
    const totalQuestions = data.reduce((sum, q) => sum + q.total_questions, 0);
    
    return {
      data: {
        total_quizzes: totalQuizzes,
        average_score: totalQuizzes > 0 ? totalScore / totalQuizzes : 0,
        accuracy: totalQuestions > 0 ? (totalCorrect / totalQuestions) * 100 : 0
      },
      error: null
    };
  }
};

// 用户偏好设置相关函数
export const preferences = {
  // 获取用户偏好
  getPreferences: async (userId: string) => {
    const { data, error } = await supabase
      .from(TABLES.USER_PREFERENCES)
      .select('*')
      .eq('user_id', userId)
      .single();
    return { data, error };
  },

  // 更新用户偏好
  updatePreferences: async (userId: string, updates: {
    display_name?: string;
    avatar_url?: string;
    theme?: string;
    language?: string;
    notification_settings?: any;
  }) => {
    const { data, error } = await supabase
      .from(TABLES.USER_PREFERENCES)
      .update(updates)
      .eq('user_id', userId)
      .select();
    return { data, error };
  }
};

// 用户统计相关函数
export const stats = {
  // 获取用户统计
  getStats: async (userId: string) => {
    const { data, error } = await supabase
      .from(TABLES.USER_STATS)
      .select('*')
      .eq('user_id', userId)
      .single();
    return { data, error };
  },

  // 更新用户统计
  updateStats: async (userId: string, updates: {
    total_lessons_completed?: number;
    total_quizzes_taken?: number;
    average_quiz_score?: number;
    total_cards_drawn?: number;
    streak_days?: number;
    last_activity_date?: string;
  }) => {
    const { data, error } = await supabase
      .from(TABLES.USER_STATS)
      .update(updates)
      .eq('user_id', userId)
      .select();
    return { data, error };
  },

  // 增加课程完成数
  incrementLessonsCompleted: async (userId: string) => {
    const { data: currentStats } = await supabase
      .from(TABLES.USER_STATS)
      .select('total_lessons_completed')
      .eq('user_id', userId)
      .single();
    
    if (currentStats) {
      const { data, error } = await supabase
        .from(TABLES.USER_STATS)
        .update({ 
          total_lessons_completed: currentStats.total_lessons_completed + 1,
          last_activity_date: new Date().toISOString().split('T')[0]
        })
        .eq('user_id', userId)
        .select();
      return { data, error };
    }
    
    return { data: null, error: new Error('用户统计不存在') };
  },

  // 增加抽牌数
  incrementCardsDrawn: async (userId: string) => {
    const { data: currentStats } = await supabase
      .from(TABLES.USER_STATS)
      .select('total_cards_drawn')
      .eq('user_id', userId)
      .single();
    
    if (currentStats) {
      const { data, error } = await supabase
        .from(TABLES.USER_STATS)
        .update({ 
          total_cards_drawn: currentStats.total_cards_drawn + 1,
          last_activity_date: new Date().toISOString().split('T')[0]
        })
        .eq('user_id', userId)
        .select();
      return { data, error };
    }
    
    return { data: null, error: new Error('用户统计不存在') };
  }
};

// 导出默认客户端
export default supabase;
