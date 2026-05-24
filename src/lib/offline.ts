/**
 * 离线支持管理器
 * 塔罗牌学习平台 - 离线功能
 * 
 * @author Tarot Learning Platform
 * @date 2024-01-01
 */

// 离线状态
export interface OfflineState {
  isOnline: boolean;
  isServiceWorkerRegistered: boolean;
  isCached: boolean;
  lastCacheTime: number | null;
}

// 获取离线状态
export function getOfflineState(): OfflineState {
  return {
    isOnline: navigator.onLine,
    isServiceWorkerRegistered: 'serviceWorker' in navigator,
    isCached: !!localStorage.getItem('is-cached'),
    lastCacheTime: localStorage.getItem('last-cache-time') ? parseInt(localStorage.getItem('last-cache-time')!) : null
  };
}

// 注册 Service Worker
export async function registerServiceWorker(): Promise<boolean> {
  if (!('serviceWorker' in navigator)) {
    console.warn('浏览器不支持 Service Worker');
    return false;
  }
  
  try {
    const registration = await navigator.serviceWorker.register('/sw.js', {
      scope: '/'
    });
    
    console.log('Service Worker 注册成功:', registration.scope);
    
    // 监听更新
    registration.addEventListener('updatefound', () => {
      const newWorker = registration.installing;
      if (newWorker) {
        newWorker.addEventListener('statechange', () => {
          if (newWorker.state === 'activated') {
            console.log('Service Worker 已更新');
            showUpdateNotification();
          }
        });
      }
    });
    
    return true;
  } catch (err) {
    console.error('Service Worker 注册失败:', err);
    return false;
  }
}

// 显示更新通知
function showUpdateNotification(): void {
  const container = document.getElementById('toast-container');
  if (!container) return;
  
  const toast = document.createElement('div');
  toast.className = 'toast toast-info';
  toast.innerHTML = `
    <div class="toast-content">
      <span class="toast-icon">🔄</span>
      <span class="toast-message">应用已更新，刷新页面获取最新版本</span>
    </div>
    <button class="toast-action" onclick="window.location.reload()">刷新</button>
  `;
  
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.remove();
  }, 10000);
}

// 缓存关键资源
export async function cacheCriticalResources(): Promise<void> {
  if (!('caches' in window)) return;
  
  try {
    const cache = await caches.open('tarot-critical-v1');
    
    const criticalResources = [
      '/',
      '/index.html',
      '/courses',
      '/cards',
      '/daily',
      '/quiz',
      '/journal',
      '/profile',
      '/assets/images/tarot_cards/card_back.jpg'
    ];
    
    await cache.addAll(criticalResources);
    
    localStorage.setItem('is-cached', 'true');
    localStorage.setItem('last-cache-time', Date.now().toString());
    
    console.log('关键资源缓存成功');
  } catch (err) {
    console.error('缓存失败:', err);
  }
}

// 清除旧缓存
export async function clearOldCaches(): Promise<void> {
  if (!('caches' in window)) return;
  
  try {
    const cacheNames = await caches.keys();
    const currentCaches = ['tarot-critical-v1', 'tarot-images-v1'];
    
    for (const cacheName of cacheNames) {
      if (!currentCaches.includes(cacheName)) {
        await caches.delete(cacheName);
        console.log('已删除旧缓存:', cacheName);
      }
    }
  } catch (err) {
    console.error('清除缓存失败:', err);
  }
}

// 检查是否在线
export function isOnline(): boolean {
  return navigator.onLine;
}

// 监听网络状态变化
export function onNetworkStatusChange(callback: (isOnline: boolean) => void): () => void {
  const handleOnline = () => callback(true);
  const handleOffline = () => callback(false);
  
  window.addEventListener('online', handleOnline);
  window.addEventListener('offline', handleOffline);
  
  return () => {
    window.removeEventListener('online', handleOnline);
    window.removeEventListener('offline', handleOffline);
  };
}

// 显示离线提示
export function showOfflineNotification(): void {
  const container = document.getElementById('toast-container');
  if (!container) return;
  
  const toast = document.createElement('div');
  toast.className = 'toast toast-warning';
  toast.innerHTML = `
    <div class="toast-content">
      <span class="toast-icon">📡</span>
      <span class="toast-message">网络已断开，进入离线模式</span>
    </div>
  `;
  
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.remove();
  }, 5000);
}

// 显示在线提示
export function showOnlineNotification(): void {
  const container = document.getElementById('toast-container');
  if (!container) return;
  
  const toast = document.createElement('div');
  toast.className = 'toast toast-success';
  toast.innerHTML = `
    <div class="toast-content">
      <span class="toast-icon">✅</span>
      <span class="toast-message">网络已连接</span>
    </div>
  `;
  
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// 初始化离线支持
export async function initOfflineSupport(): Promise<void> {
  // 注册 Service Worker
  await registerServiceWorker();
  
  // 缓存关键资源
  await cacheCriticalResources();
  
  // 清除旧缓存
  await clearOldCaches();
  
  // 监听网络状态变化
  onNetworkStatusChange((isOnline) => {
    if (isOnline) {
      showOnlineNotification();
    } else {
      showOfflineNotification();
    }
  });
  
  // 如果当前是离线状态，显示提示
  if (!isOnline()) {
    showOfflineNotification();
  }
}

// 获取缓存大小
export async function getCacheSize(): Promise<number> {
  if (!('caches' in window)) return 0;
  
  try {
    const cacheNames = await caches.keys();
    let totalSize = 0;
    
    for (const cacheName of cacheNames) {
      const cache = await caches.open(cacheName);
      const requests = await cache.keys();
      
      for (const request of requests) {
        const response = await cache.match(request);
        if (response) {
          const blob = await response.blob();
          totalSize += blob.size;
        }
      }
    }
    
    return totalSize;
  } catch (err) {
    console.error('获取缓存大小失败:', err);
    return 0;
  }
}

// 格式化缓存大小
export function formatCacheSize(bytes: number): string {
  if (bytes === 0) return '0 B';
  
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// 清除所有缓存
export async function clearAllCaches(): Promise<void> {
  if (!('caches' in window)) return;
  
  try {
    const cacheNames = await caches.keys();
    
    for (const cacheName of cacheNames) {
      await caches.delete(cacheName);
    }
    
    localStorage.removeItem('is-cached');
    localStorage.removeItem('last-cache-time');
    
    console.log('所有缓存已清除');
  } catch (err) {
    console.error('清除缓存失败:', err);
  }
}
