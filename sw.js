/**
 * 快乐音乐盒 - Service Worker
 * 实现离线缓存功能，确保无网络也能使用
 */

const CACHE_NAME = 'music-box-v1';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png'
];

// CDN 资源缓存（使用 stale-while-revalidate 策略）
const CDN_RESOURCES = [
  'https://cdnjs.cloudflare.com/ajax/libs/tone/14.8.49/Tone.js'
];

// 安装阶段：缓存静态资源
self.addEventListener('install', (event) => {
  console.log('[SW] 正在安装 Service Worker...');
  
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[SW] 缓存静态资源中...');
        return cache.addAll(STATIC_ASSETS);
      })
      .then(() => {
        console.log('[SW] 静态资源缓存完成');
        return self.skipWaiting();
      })
      .catch((err) => {
        console.error('[SW] 缓存失败:', err);
      })
  );
});

// 激活阶段：清理旧缓存
self.addEventListener('activate', (event) => {
  console.log('[SW] Service Worker 已激活');
  
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames
            .filter((name) => name !== CACHE_NAME)
            .map((name) => {
              console.log('[SW] 删除旧缓存:', name);
              return caches.delete(name);
            })
        );
      })
      .then(() => self.clients.claim())
  );
});

// 拦截请求：优先从缓存读取
self.addEventListener('fetch', (event) => {
  const { request } = event;
  
  // 跳过非 GET 请求
  if (request.method !== 'GET') {
    return;
  }
  
  // CDN 资源使用 Stale-While-Revalidate 策略
  if (CDN_RESOURCES.some(url => request.url.includes(url))) {
    event.respondWith(staleWhileRevalidate(request));
    return;
  }
  
  // 静态资源使用 Cache First 策略
  event.respondWith(cacheFirst(request));
});

// Cache First 策略：优先使用缓存，无缓存则网络请求并缓存
async function cacheFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  
  if (cached) {
    // 后台更新缓存
    fetch(request)
      .then((response) => {
        if (response.ok) {
          cache.put(request, response.clone());
        }
      })
      .catch(() => {});
    return cached;
  }
  
  try {
    const response = await fetch(request);
    if (response.ok) {
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    console.error('[SW] 网络请求失败:', error);
    // 返回离线页面或错误响应
    return new Response('离线模式 - 无法加载资源', {
      status: 503,
      statusText: 'Service Unavailable',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' }
    });
  }
}

// Stale-While-Revalidate 策略：立即返回缓存，后台更新
async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  
  const fetchPromise = fetch(request)
    .then((response) => {
      if (response.ok) {
        cache.put(request, response.clone());
      }
      return response;
    })
    .catch(() => cached);
  
  return cached || fetchPromise;
}

// 后台同步（用于保存用户数据）
self.addEventListener('sync', (event) => {
  if (event.tag === 'save-data') {
    console.log('[SW] 执行后台同步: save-data');
    // 这里可以处理数据同步逻辑
  }
});

// 推送通知（可选，用于休息提醒）
self.addEventListener('push', (event) => {
  if (event.data) {
    const data = event.data.json();
    event.waitUntil(
      self.registration.showNotification(data.title, {
        body: data.body,
        icon: '/icons/icon-192x192.png',
        badge: '/icons/icon-192x192.png',
        tag: data.tag || 'default',
        requireInteraction: true
      })
    );
  }
});

// 通知点击事件
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.openWindow('/')
  );
});
