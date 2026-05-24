/**
 * Service Worker
 * 塔罗牌学习平台 - 离线缓存
 * 
 * @author Tarot Learning Platform
 * @date 2024-01-01
 */

const CACHE_NAME = 'tarot-critical-v1';
const IMAGE_CACHE_NAME = 'tarot-images-v1';

// 需要缓存的关键资源
const CRITICAL_RESOURCES = [
  '/',
  '/index.html',
  '/courses',
  '/cards',
  '/daily',
  '/quiz',
  '/journal',
  '/profile',
  '/auth/login',
  '/auth/register'
];

// 安装事件
self.addEventListener('install', (event) => {
  console.log('Service Worker 安装中...');
  
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('缓存关键资源...');
        return cache.addAll(CRITICAL_RESOURCES);
      })
      .then(() => {
        console.log('关键资源缓存完成');
        return self.skipWaiting();
      })
      .catch((err) => {
        console.error('缓存失败:', err);
      })
  );
});

// 激活事件
self.addEventListener('activate', (event) => {
  console.log('Service Worker 激活中...');
  
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames
            .filter((name) => name !== CACHE_NAME && name !== IMAGE_CACHE_NAME)
            .map((name) => {
              console.log('删除旧缓存:', name);
              return caches.delete(name);
            })
        );
      })
      .then(() => {
        console.log('Service Worker 激活完成');
        return self.clients.claim();
      })
  );
});

// 拦截请求
self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  
  // 只处理 GET 请求
  if (request.method !== 'GET') {
    return;
  }
  
  // 图片请求使用缓存优先策略
  if (request.destination === 'image' || url.pathname.startsWith('/assets/images/')) {
    event.respondWith(cacheFirst(request, IMAGE_CACHE_NAME));
    return;
  }
  
  // API 请求使用网络优先策略
  if (url.pathname.startsWith('/api/') || url.hostname.includes('supabase')) {
    event.respondWith(networkFirst(request));
    return;
  }
  
  // 页面请求使用网络优先策略
  if (request.destination === 'document') {
    event.respondWith(networkFirst(request));
    return;
  }
  
  // 其他资源使用缓存优先策略
  event.respondWith(cacheFirst(request, CACHE_NAME));
});

// 缓存优先策略
async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cachedResponse = await cache.match(request);
  
  if (cachedResponse) {
    return cachedResponse;
  }
  
  try {
    const networkResponse = await fetch(request);
    
    if (networkResponse.ok) {
      cache.put(request, networkResponse.clone());
    }
    
    return networkResponse;
  } catch (err) {
    console.error('网络请求失败:', err);
    
    // 返回离线页面
    if (request.destination === 'document') {
      return caches.match('/offline.html');
    }
    
    throw err;
  }
}

// 网络优先策略
async function networkFirst(request) {
  try {
    const networkResponse = await fetch(request);
    
    if (networkResponse.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, networkResponse.clone());
    }
    
    return networkResponse;
  } catch (err) {
    console.error('网络请求失败，尝试缓存:', err);
    
    const cachedResponse = await caches.match(request);
    
    if (cachedResponse) {
      return cachedResponse;
    }
    
    // 返回离线页面
    if (request.destination === 'document') {
      return caches.match('/offline.html');
    }
    
    throw err;
  }
}

// 后台同步
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-data') {
    console.log('后台同步数据...');
    event.waitUntil(syncData());
  }
});

// 同步数据
async function syncData() {
  try {
    // 通知客户端同步数据
    const clients = await self.clients.matchAll();
    
    clients.forEach((client) => {
      client.postMessage({
        type: 'SYNC_DATA',
        timestamp: Date.now()
      });
    });
  } catch (err) {
    console.error('同步失败:', err);
  }
}

// 推送通知
self.addEventListener('push', (event) => {
  if (!event.data) return;
  
  const data = event.data.json();
  
  const options = {
    body: data.body || '你有新的通知',
    icon: '/favicon.svg',
    badge: '/favicon.svg',
    vibrate: [100, 50, 100],
    data: {
      url: data.url || '/'
    }
  };
  
  event.waitUntil(
    self.registration.showNotification(data.title || '塔罗学习', options)
  );
});

// 通知点击
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  
  event.waitUntil(
    self.clients.openWindow(event.notification.data.url)
  );
});
