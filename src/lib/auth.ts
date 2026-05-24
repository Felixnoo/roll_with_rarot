/**
 * 认证状态管理
 * 塔罗牌学习平台 - 用户认证
 * 
 * @author Tarot Learning Platform
 * @date 2024-01-01
 */

import { supabase } from './supabase';

// 用户类型定义
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

// 认证状态
export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// 获取当前用户
export async function getCurrentUser(): Promise<User | null> {
  try {
    const { data: { user }, error } = await supabase.auth.getUser();
    
    if (error || !user) {
      return null;
    }
    
    return {
      id: user.id,
      email: user.email || '',
      name: user.user_metadata?.name || user.email?.split('@')[0] || '用户',
      avatar: user.user_metadata?.avatar_url
    };
  } catch (err) {
    console.error('获取用户信息失败:', err);
    return null;
  }
}

// 检查是否已登录
export async function isAuthenticated(): Promise<boolean> {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    return !!session;
  } catch (err) {
    return false;
  }
}

// 登录
export async function signIn(email: string, password: string): Promise<{ success: boolean; error?: string }> {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    
    if (error) {
      return {
        success: false,
        error: error.message === 'Invalid login credentials' ? '邮箱或密码错误' : error.message
      };
    }
    
    // 保存用户信息到本地
    if (data.user) {
      const userData: User = {
        id: data.user.id,
        email: data.user.email || '',
        name: data.user.user_metadata?.name || data.user.email?.split('@')[0] || '用户',
        avatar: data.user.user_metadata?.avatar_url
      };
      localStorage.setItem('user-data', JSON.stringify(userData));
    }
    
    return { success: true };
  } catch (err) {
    return {
      success: false,
      error: '登录失败，请稍后重试'
    };
  }
}

// 注册
export async function signUp(email: string, password: string, name: string): Promise<{ success: boolean; error?: string }> {
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name: name
        }
      }
    });
    
    if (error) {
      return {
        success: false,
        error: error.message === 'User already registered' ? '该邮箱已注册' : error.message
      };
    }
    
    // 保存用户信息到本地
    if (data.user) {
      const userData: User = {
        id: data.user.id,
        email: data.user.email || '',
        name: name,
        avatar: data.user.user_metadata?.avatar_url
      };
      localStorage.setItem('user-data', JSON.stringify(userData));
    }
    
    return { success: true };
  } catch (err) {
    return {
      success: false,
      error: '注册失败，请稍后重试'
    };
  }
}

// 登出
export async function signOut(): Promise<void> {
  try {
    await supabase.auth.signOut();
    localStorage.removeItem('user-data');
  } catch (err) {
    console.error('登出失败:', err);
  }
}

// 重置密码
export async function resetPassword(email: string): Promise<{ success: boolean; error?: string }> {
  try {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/reset-password`
    });
    
    if (error) {
      return {
        success: false,
        error: error.message
      };
    }
    
    return { success: true };
  } catch (err) {
    return {
      success: false,
      error: '发送失败，请稍后重试'
    };
  }
}

// 更新用户信息
export async function updateUser(updates: { name?: string; avatar?: string }): Promise<{ success: boolean; error?: string }> {
  try {
    const { error } = await supabase.auth.updateUser({
      data: updates
    });
    
    if (error) {
      return {
        success: false,
        error: error.message
      };
    }
    
    // 更新本地存储
    const userData = JSON.parse(localStorage.getItem('user-data') || '{}');
    const updatedData = { ...userData, ...updates };
    localStorage.setItem('user-data', JSON.stringify(updatedData));
    
    return { success: true };
  } catch (err) {
    return {
      success: false,
      error: '更新失败，请稍后重试'
    };
  }
}

// 监听认证状态变化
export function onAuthStateChange(callback: (user: User | null) => void): () => void {
  const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
    if (session?.user) {
      const user: User = {
        id: session.user.id,
        email: session.user.email || '',
        name: session.user.user_metadata?.name || session.user.email?.split('@')[0] || '用户',
        avatar: session.user.user_metadata?.avatar_url
      };
      callback(user);
    } else {
      callback(null);
    }
  });
  
  // 返回取消订阅函数
  return () => {
    subscription.unsubscribe();
  };
}

// 获取本地存储的用户信息
export function getLocalUser(): User | null {
  try {
    const userData = localStorage.getItem('user-data');
    if (userData) {
      return JSON.parse(userData);
    }
    return null;
  } catch (err) {
    return null;
  }
}

// 检查是否需要登录
export function requireAuth(): boolean {
  const user = getLocalUser();
  if (!user) {
    // 跳转到登录页面
    window.location.href = '/auth/login';
    return false;
  }
  return true;
}
