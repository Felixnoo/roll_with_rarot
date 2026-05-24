/**
 * 实时订阅管理器
 * 塔罗牌学习平台 - 实时更新
 * 
 * @author Tarot Learning Platform
 * @date 2024-01-01
 */

import { supabase, TABLES } from './supabase';
import { getLocalUser } from './auth';

// 订阅类型
export type SubscriptionType = 'learning_progress' | 'daily_draws' | 'learning_journal' | 'quiz_scores' | 'user_stats';

// 订阅回调函数类型
export type SubscriptionCallback = (payload: any) => void;

// 订阅管理器
class RealtimeManager {
  private subscriptions: Map<string, any> = new Map();
  private listeners: Map<string, Set<SubscriptionCallback>> = new Map();
  
  // 订阅表变化
  subscribe(table: SubscriptionType, callback: SubscriptionCallback): () => void {
    const user = getLocalUser();
    if (!user) {
      console.warn('未登录，无法订阅实时更新');
      return () => {};
    }
    
    const channelName = `${table}_changes_${user.id}`;
    
    // 添加回调到监听器列表
    if (!this.listeners.has(table)) {
      this.listeners.set(table, new Set());
    }
    this.listeners.get(table)!.add(callback);
    
    // 如果还没有订阅这个表，创建订阅
    if (!this.subscriptions.has(channelName)) {
      const subscription = supabase
        .channel(channelName)
        .on('postgres_changes', 
          { 
            event: '*', 
            schema: 'public', 
            table: table,
            filter: `user_id=eq.${user.id}`
          },
          (payload) => {
            this.handlePayload(table, payload);
          }
        )
        .subscribe((status) => {
          console.log(`订阅状态 (${table}):`, status);
        });
      
      this.subscriptions.set(channelName, subscription);
    }
    
    // 返回取消订阅函数
    return () => {
      this.unsubscribe(table, callback);
    };
  }
  
  // 处理负载
  private handlePayload(table: SubscriptionType, payload: any): void {
    const listeners = this.listeners.get(table);
    if (listeners) {
      listeners.forEach(callback => {
        try {
          callback(payload);
        } catch (err) {
          console.error('实时回调执行失败:', err);
        }
      });
    }
    
    // 显示通知
    this.showNotification(table, payload);
  }
  
  // 显示通知
  private showNotification(table: SubscriptionType, payload: any): void {
    // 检查通知设置
    const settings = JSON.parse(localStorage.getItem('notification-settings') || '{}');
    if (!settings.syncNotifications) return;
    
    const eventType = payload.eventType;
    let message = '';
    
    switch (table) {
      case 'learning_progress':
        if (eventType === 'INSERT') message = '学习进度已更新';
        break;
      case 'daily_draws':
        if (eventType === 'INSERT') message = '新的每日抽牌记录';
        break;
      case 'learning_journal':
        if (eventType === 'INSERT') message = '新的学习日记';
        break;
      case 'quiz_scores':
        if (eventType === 'INSERT') message = '新的测验成绩';
        break;
      case 'user_stats':
        if (eventType === 'UPDATE') message = '统计数据已更新';
        break;
    }
    
    if (message) {
      this.showToast(message, 'info');
    }
  }
  
  // 显示提示
  private showToast(message: string, type: string = 'info'): void {
    const container = document.getElementById('toast-container');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <div class="toast-content">
        <span class="toast-icon">${type === 'success' ? '✓' : 'ℹ'}</span>
        <span class="toast-message">${message}</span>
      </div>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
      toast.remove();
    }, 3000);
  }
  
  // 取消订阅
  unsubscribe(table: SubscriptionType, callback: SubscriptionCallback): void {
    const listeners = this.listeners.get(table);
    if (listeners) {
      listeners.delete(callback);
      
      // 如果没有监听器了，取消整个订阅
      if (listeners.size === 0) {
        this.listeners.delete(table);
        
        const user = getLocalUser();
        if (user) {
          const channelName = `${table}_changes_${user.id}`;
          const subscription = this.subscriptions.get(channelName);
          if (subscription) {
            supabase.removeChannel(subscription);
            this.subscriptions.delete(channelName);
          }
        }
      }
    }
  }
  
  // 取消所有订阅
  unsubscribeAll(): void {
    this.subscriptions.forEach((subscription, channelName) => {
      supabase.removeChannel(subscription);
    });
    this.subscriptions.clear();
    this.listeners.clear();
  }
  
  // 获取订阅状态
  getSubscriptionStatus(table: SubscriptionType): boolean {
    const user = getLocalUser();
    if (!user) return false;
    
    const channelName = `${table}_changes_${user.id}`;
    return this.subscriptions.has(channelName);
  }
  
  // 获取所有订阅状态
  getAllSubscriptionStatus(): Record<SubscriptionType, boolean> {
    return {
      learning_progress: this.getSubscriptionStatus('learning_progress'),
      daily_draws: this.getSubscriptionStatus('daily_draws'),
      learning_journal: this.getSubscriptionStatus('learning_journal'),
      quiz_scores: this.getSubscriptionStatus('quiz_scores'),
      user_stats: this.getSubscriptionStatus('user_stats')
    };
  }
}

// 创建单例实例
export const realtimeManager = new RealtimeManager();

// 便捷的订阅函数
export function subscribeToLearningProgress(callback: SubscriptionCallback): () => void {
  return realtimeManager.subscribe('learning_progress', callback);
}

export function subscribeToDailyDraws(callback: SubscriptionCallback): () => void {
  return realtimeManager.subscribe('daily_draws', callback);
}

export function subscribeToLearningJournal(callback: SubscriptionCallback): () => void {
  return realtimeManager.subscribe('learning_journal', callback);
}

export function subscribeToQuizScores(callback: SubscriptionCallback): () => void {
  return realtimeManager.subscribe('quiz_scores', callback);
}

export function subscribeToUserStats(callback: SubscriptionCallback): () => void {
  return realtimeManager.subscribe('user_stats', callback);
}

// 初始化实时订阅
export function initRealtimeSubscriptions(): void {
  const user = getLocalUser();
  if (!user) return;
  
  // 订阅用户统计变化
  subscribeToUserStats((payload) => {
    if (payload.eventType === 'UPDATE') {
      // 更新本地统计
      const stats = payload.new;
      localStorage.setItem('user-stats', JSON.stringify(stats));
      
      // 触发自定义事件
      window.dispatchEvent(new CustomEvent('stats-updated', { detail: stats }));
    }
  });
  
  // 订阅学习进度变化
  subscribeToLearningProgress((payload) => {
    if (payload.eventType === 'INSERT' || payload.eventType === 'UPDATE') {
      // 更新本地进度
      const progress = JSON.parse(localStorage.getItem('learning-progress') || '[]');
      const index = progress.findIndex((p: any) => p.id === payload.new.id);
      
      if (index >= 0) {
        progress[index] = payload.new;
      } else {
        progress.push(payload.new);
      }
      
      localStorage.setItem('learning-progress', JSON.stringify(progress));
      
      // 触发自定义事件
      window.dispatchEvent(new CustomEvent('progress-updated', { detail: payload.new }));
    }
  });
  
  // 订阅每日抽牌变化
  subscribeToDailyDraws((payload) => {
    if (payload.eventType === 'INSERT') {
      // 更新本地记录
      const draws = JSON.parse(localStorage.getItem('daily-draw-history') || '[]');
      draws.unshift(payload.new);
      localStorage.setItem('daily-draw-history', JSON.stringify(draws));
      
      // 触发自定义事件
      window.dispatchEvent(new CustomEvent('draw-added', { detail: payload.new }));
    }
  });
  
  // 订阅日记变化
  subscribeToLearningJournal((payload) => {
    if (payload.eventType === 'INSERT') {
      // 更新本地日记
      const journal = JSON.parse(localStorage.getItem('journal-entries') || '[]');
      journal.unshift(payload.new);
      localStorage.setItem('journal-entries', JSON.stringify(journal));
      
      // 触发自定义事件
      window.dispatchEvent(new CustomEvent('journal-added', { detail: payload.new }));
    }
  });
  
  // 订阅测验成绩变化
  subscribeToQuizScores((payload) => {
    if (payload.eventType === 'INSERT') {
      // 更新本地成绩
      const quiz = JSON.parse(localStorage.getItem('quiz-records') || '[]');
      quiz.unshift(payload.new);
      localStorage.setItem('quiz-records', JSON.stringify(quiz));
      
      // 触发自定义事件
      window.dispatchEvent(new CustomEvent('quiz-added', { detail: payload.new }));
    }
  });
}

// 清理实时订阅
export function cleanupRealtimeSubscriptions(): void {
  realtimeManager.unsubscribeAll();
}
