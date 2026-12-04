// 설치용 최소 서비스 워커: 데이터는 항상 서버(구글 시트)에서 새로 받아요.
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => self.clients.claim());
self.addEventListener('fetch', () => {});
