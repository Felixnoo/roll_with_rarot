/**
 * 数据同步管理器
 * 塔罗牌学习平台 - 数据同步
 * 
 * @author Tarot Learning Platform
 * @date 2024-01-01
 */

import { supabase, TABLES } from './supabase';
import { getLocalUser } from './auth';

// 同步状态
export interface SyncStatus {
  isOnline: boolean;
  isSyncing: boolean;
  lastSyncTime: number | null;
  pendingChanges: number;
}

// 离线操作队列
interface OfflineOperation {
  id: string;
  table: string;
  operation: 'insert' | 'update' | 'delete';
  data: any;
  timestamp: number;
}

// 获取同步状态
export function getSyncStatus(): SyncStatus {
  return {
    isOnline: navigator.onLine,
    isSyncing: false,
    lastSyncTime: localStorage.getItem('last-sync-time') ? parseInt(localStorage.getItem('last-sync-time')!) : null,
    pendingChanges: getPendingOperations().length
  };
}

// 获取待同步操作
function getPendingOperations(): OfflineOperation[] {
  try {
    const ops = localStorage.getItem('pending-operations');
    return ops ? JSON.parse(ops) : [];
  } catch {
    return [];
  }
}

// 保存待同步操作
function savePendingOperations(operations: OfflineOperation[]): void {
  localStorage.setItem('pending-operations', JSON.stringify(operations));
}

// 添加离线操作
export function addOfflineOperation(table: string, operation: 'insert' | 'update' | 'delete', data: any): void {
  const operations = getPendingOperations();
  operations.push({
    id: Date.now().toString(),
    table,
    operation,
    data,
    timestamp: Date.now()
  });
  savePendingOperations(operations);
}

// 清除已同步的操作
function clearSyncedOperations(ids: string[]): void {
  const operations = getPendingOperations();
  const remaining = operations.filter(op => !ids.includes(op.id));
  savePendingOperations(remaining);
}

// 同步离线操作
export async function syncOfflineOperations(): Promise<{ success: boolean; synced: number; errors: number }> {
  const user = getLocalUser();
  if (!user) {
    return { success: false, synced: 0, errors: 0 };
  }
  
  const operations = getPendingOperations();
  if (operations.length === 0) {
    return { success: true, synced: 0, errors: 0 };
  }
  
  let synced = 0;
  let errors = 0;
  const syncedIds: string[] = [];
  
  for (const op of operations) {
    try {
      let result;
      
      switch (op.operation) {
        case 'insert':
          result = await supabase.from(op.table).insert({ ...op.data, user_id: user.id });
          break;
        case 'update':
          result = await supabase.from(op.table).update(op.data).eq('id', op.data.id);
          break;
        case 'delete':
          result = await supabase.from(op.table).delete().eq('id', op.data.id);
          break;
      }
      
      if (result && !result.error) {
        synced++;
        syncedIds.push(op.id);
      } else {
        errors++;
      }
    } catch {
      errors++;
    }
  }
  
  // 清除已同步的操作
  if (syncedIds.length > 0) {
    clearSyncedOperations(syncedIds);
  }
  
  // 更新最后同步时间
  localStorage.setItem('last-sync-time', Date.now().toString());
  
  return { success: errors === 0, synced, errors };
}

// 从云端拉取数据
export async function pullFromCloud(): Promise<{ success: boolean; data: any }> {
  const user = getLocalUser();
  if (!user) {
    return { success: false, data: null };
  }
  
  try {
    // 拉取学习进度
    const { data: progress } = await supabase
      .from(TABLES.LEARNING_PROGRESS)
      .select('*')
      .eq('user_id', user.id);
    
    // 拉取每日抽牌记录
    const { data: draws } = await supabase
      .from(TABLES.DAILY_DRAWS)
      .select('*')
      .eq('user_id', user.id)
      .order('draw_date', { ascending: false })
      .limit(30);
    
    // 拉取日记
    const { data: journal } = await supabase
      .from(TABLES.LEARNING_JOURNAL)
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(50);
    
    // 拉取测验成绩
    const { data: quiz } = await supabase
      .from(TABLES.QUIZ_SCORES)
      .select('*')
      .eq('user_id', user.id)
      .order('completed_at', { ascending: false })
      .limit(20);
    
    // 拉取用户统计
    const { data: stats } = await supabase
      .from(TABLES.USER_STATS)
      .select('*')
      .eq('user_id', user.id)
      .single();
    
    return {
      success: true,
      data: {
        progress: progress || [],
        draws: draws || [],
        journal: journal || [],
        quiz: quiz || [],
        stats: stats || null
      }
    };
  } catch (err) {
    console.error('拉取数据失败:', err);
    return { success: false, data: null };
  }
}

// 推送数据到云端
export async function pushToCloud(): Promise<{ success: boolean; pushed: number }> {
  const user = getLocalUser();
  if (!user) {
    return { success: false, pushed: 0 };
  }
  
  try {
    let pushed = 0;
    
    // 推送学习进度
    const progress = JSON.parse(localStorage.getItem('learning-progress') || '[]');
    if (progress.length > 0) {
      const { error } = await supabase
        .from(TABLES.LEARNING_PROGRESS)
        .upsert(progress.map((p: any) => ({ ...p, user_id: user.id })));
      if (!error) pushed += progress.length;
    }
    
    // 推送每日抽牌记录
    const draws = JSON.parse(localStorage.getItem('daily-draw-history') || '[]');
    if (draws.length > 0) {
      const { error } = await supabase
        .from(TABLES.DAILY_DRAWS)
        .upsert(draws.map((d: any) => ({ ...d, user_id: user.id })));
      if (!error) pushed += draws.length;
    }
    
    // 推送日记
    const journal = JSON.parse(localStorage.getItem('journal-entries') || '[]');
    if (journal.length > 0) {
      const { error } = await supabase
        .from(TABLES.LEARNING_JOURNAL)
        .upsert(journal.map((j: any) => ({ ...j, user_id: user.id })));
      if (!error) pushed += journal.length;
    }
    
    // 推送测验成绩
    const quiz = JSON.parse(localStorage.getItem('quiz-records') || '[]');
    if (quiz.length > 0) {
      const { error } = await supabase
        .from(TABLES.QUIZ_SCORES)
        .upsert(quiz.map((q: any) => ({ ...q, user_id: user.id })));
      if (!error) pushed += quiz.length;
    }
    
    // 更新最后同步时间
    localStorage.setItem('last-sync-time', Date.now().toString());
    
    return { success: true, pushed };
  } catch (err) {
    console.error('推送数据失败:', err);
    return { success: false, pushed: 0 };
  }
}

// 完整同步（拉取 + 推送）
export async function fullSync(): Promise<{ success: boolean; message: string }> {
  const user = getLocalUser();
  if (!user) {
    return { success: false, message: '未登录' };
  }
  
  if (!navigator.onLine) {
    return { success: false, message: '网络未连接' };
  }
  
  try {
    // 先同步离线操作
    await syncOfflineOperations();
    
    // 拉取云端数据
    const pullResult = await pullFromCloud();
    if (pullResult.success && pullResult.data) {
      // 合并数据（这里简单处理，实际应该更复杂）
      mergeData(pullResult.data);
    }
    
    // 推送本地数据
    const pushResult = await pushToCloud();
    
    return {
      success: true,
      message: `同步完成，推送 ${pushResult.pushed} 条数据`
    };
  } catch (err) {
    return {
      success: false,
      message: '同步失败，请稍后重试'
    };
  }
}

// 合并云端数据到本地
function mergeData(cloudData: any): void {
  // 简单合并策略：云端数据优先
  // 实际应用中应该实现更复杂的冲突解决逻辑
  
  if (cloudData.progress && cloudData.progress.length > 0) {
    localStorage.setItem('learning-progress', JSON.stringify(cloudData.progress));
  }
  
  if (cloudData.draws && cloudData.draws.length > 0) {
    const localDraws = JSON.parse(localStorage.getItem('daily-draw-history') || '[]');
    const mergedDraws = mergeArrays(localDraws, cloudData.draws, 'date');
    localStorage.setItem('daily-draw-history', JSON.stringify(mergedDraws));
  }
  
  if (cloudData.journal && cloudData.journal.length > 0) {
    const localJournal = JSON.parse(localStorage.getItem('journal-entries') || '[]');
    const mergedJournal = mergeArrays(localJournal, cloudData.journal, 'id');
    localStorage.setItem('journal-entries', JSON.stringify(mergedJournal));
  }
  
  if (cloudData.quiz && cloudData.quiz.length > 0) {
    const localQuiz = JSON.parse(localStorage.getItem('quiz-records') || '[]');
    const mergedQuiz = mergeArrays(localQuiz, cloudData.quiz, 'timestamp');
    localStorage.setItem('quiz-records', JSON.stringify(mergedQuiz));
  }
  
  if (cloudData.stats) {
    localStorage.setItem('user-stats', JSON.stringify(cloudData.stats));
  }
}

// 合并数组（去重）
function mergeArrays(local: any[], cloud: any[], key: string): any[] {
  const merged = [...local];
  
  for (const cloudItem of cloud) {
    const existingIndex = merged.findIndex(item => item[key] === cloudItem[key]);
    if (existingIndex >= 0) {
      // 更新已存在的项目
      merged[existingIndex] = { ...merged[existingIndex], ...cloudItem };
    } else {
      // 添加新项目
      merged.push(cloudItem);
    }
  }
  
  return merged;
}

// 初始化同步监听
export function initSyncListeners(): void {
  // 监听网络状态变化
  window.addEventListener('online', () => {
    console.log('网络已连接，开始同步...');
    syncOfflineOperations();
  });
  
  window.addEventListener('offline', () => {
    console.log('网络已断开，进入离线模式');
  });
  
  // 定期同步（每5分钟）
  setInterval(async () => {
    if (navigator.onLine && getLocalUser()) {
      await syncOfflineOperations();
    }
  }, 5 * 60 * 1000);
}

// 保存数据（自动处理离线/在线）
export async function saveData(table: string, data: any, operation: 'insert' | 'update' | 'delete' = 'insert'): Promise<boolean> {
  const user = getLocalUser();
  if (!user) {
    return false;
  }
  
  // 先保存到本地
  saveToLocal(table, data, operation);
  
  // 如果在线，直接同步
  if (navigator.onLine) {
    try {
      let result;
      
      switch (operation) {
        case 'insert':
          result = await supabase.from(table).insert({ ...data, user_id: user.id });
          break;
        case 'update':
          result = await supabase.from(table).update(data).eq('id', data.id);
          break;
        case 'delete':
          result = await supabase.from(table).delete().eq('id', data.id);
          break;
      }
      
      if (result && !result.error) {
        return true;
      }
    } catch (err) {
      console.error('保存到云端失败:', err);
    }
  }
  
  // 离线或同步失败，添加到待同步队列
  addOfflineOperation(table, operation, data);
  return true;
}

// 保存到本地存储
function saveToLocal(table: string, data: any, operation: 'insert' | 'update' | 'delete'): void {
  const storageKey = getStorageKey(table);
  if (!storageKey) return;
  
  const localData = JSON.parse(localStorage.getItem(storageKey) || '[]');
  
  switch (operation) {
    case 'insert':
      localData.unshift(data);
      break;
    case 'update': {
      const index = localData.findIndex((item: any) => item.id === data.id);
      if (index >= 0) {
        localData[index] = { ...localData[index], ...data };
      }
      break;
    }
    case 'delete': {
      const deleteIndex = localData.findIndex((item: any) => item.id === data.id);
      if (deleteIndex >= 0) {
        localData.splice(deleteIndex, 1);
      }
      break;
    }
  }
  
  localStorage.setItem(storageKey, JSON.stringify(localData));
}

// 获取本地存储键名
function getStorageKey(table: string): string | null {
  const keyMap: Record<string, string> = {
    [TABLES.LEARNING_PROGRESS]: 'learning-progress',
    [TABLES.DAILY_DRAWS]: 'daily-draw-history',
    [TABLES.LEARNING_JOURNAL]: 'journal-entries',
    [TABLES.QUIZ_SCORES]: 'quiz-records',
    [TABLES.USER_STATS]: 'user-stats',
    [TABLES.USER_PREFERENCES]: 'user-preferences'
  };
  
  return keyMap[table] || null;
}
