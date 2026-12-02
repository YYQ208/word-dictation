/* 单词默写小助手 Service Worker —— 唯一职责：替百度 TTS 请求去掉 Referer。
   百度 gettts 校验 Referer（跨站 Referer 返回 0 字节假成功），而 <audio> 元素
   无法设置 no-referrer（Chrome/Safari 均不支持 media referrerPolicy 属性），
   在 SW 里以 no-referrer 重新发起并原样转发响应是唯一可行的途径。 */
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var u;
  try { u = new URL(e.request.url); } catch (err) { return; }
  if (u.hostname === 'fanyi.baidu.com' && u.pathname.indexOf('/gettts') === 0) {
    e.respondWith(fetch(e.request, { referrerPolicy: 'no-referrer' }));
  }
});
