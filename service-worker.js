const CACHE_NAME = 'maybike-v18-pdv-cache-v16';
const APP_SHELL = [
  './','./index.html','./style.css',
  './app.js?v=1817','./pwa.js?v=1817','./hotfix-v155.js?v=1817','./hotfix-modulos-v155.js?v=1817',
  './v156-estavel.js?v=1817','./v156-movimentacoes-caixa.js?v=1817','./v160-venda.js?v=1817','./v161-recibo.js?v=1823',
  './v161-os-separadas.js?v=1817','./v170-gestao.js?v=1817','./v170-fix-mao-duplicada.js?v=1817','./v1702-os-itens-separados.js?v=1817',
  './v1703-impressao-profissional.js?v=1817','./v1704-faturamento-os.js?v=1817','./v180-creditos-recibos.js?v=1817','./v180-recibos.js?v=1817','./v180-crm.js?v=1817','./v1801-bike-venda.js?v=1817','./v1802-sync.js?v=1819','./v1803-recovery.js?v=1817','./v1804-cloudfix.js?v=1817','./v1810-montagens.js?v=1817','./v1816-recovery-bikes.js?v=1817','./v1817-persistencia.js?v=1817', './v1820-vendas-fix.js?v=1822',
  './manifest.json','./icons/icon-192.png','./icons/icon-512.png','./icons/maybike-logo.png','./icons/maybike-logo-horizontal.png','./icons/maybike-logo-print.png'
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(APP_SHELL)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.map(k=>k!==CACHE_NAME?caches.delete(k):null))));self.clients.claim();});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{const copy=r.clone();caches.open(CACHE_NAME).then(c=>c.put(e.request,copy)).catch(()=>{});return r;}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));});