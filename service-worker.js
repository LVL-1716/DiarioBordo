const CACHE_NAME = 'diario-bordo-v1';
const urlsToCache = [
    '/',
    '/index.html',
    '/styles.css',
    '/app.js',
    '/manifest.json',
    '/icons/icon-192x192.png',
    '/icons/icon-512x512.png'
];

// Instalação do Service Worker
self.addEventListener('install', (event) => {
    console.log('Service Worker: Instalando...');
    
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('Service Worker: Cache aberto');
                return cache.addAll(urlsToCache);
            })
            .catch((error) => {
                console.error('Service Worker: Erro ao adicionar arquivos ao cache:', error);
            })
    );
    
    // Força o Service Worker a se ativar imediatamente
    self.skipWaiting();
});

// Ativação do Service Worker
self.addEventListener('activate', (event) => {
    console.log('Service Worker: Ativando...');
    
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    // Remove caches antigos
                    if (cacheName !== CACHE_NAME) {
                        console.log('Service Worker: Removendo cache antigo:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
    
    // Assume o controle de todas as páginas imediatamente
    return self.clients.claim();
});

// Interceptar requisições (Estratégia: Cache First, depois Network)
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request)
            .then((response) => {
                // Retorna do cache se disponível
                if (response) {
                    console.log('Service Worker: Servindo do cache:', event.request.url);
                    return response;
                }
                
                // Caso contrário, busca na rede
                console.log('Service Worker: Buscando na rede:', event.request.url);
                return fetch(event.request)
                    .then((response) => {
                        // Verifica se a resposta é válida
                        if (!response || response.status !== 200 || response.type !== 'basic') {
                            return response;
                        }
                        
                        // Clona a resposta porque ela só pode ser consumida uma vez
                        const responseToCache = response.clone();
                        
                        // Adiciona ao cache para uso futuro
                        caches.open(CACHE_NAME)
                            .then((cache) => {
                                cache.put(event.request, responseToCache);
                            });
                        
                        return response;
                    })
                    .catch((error) => {
                        console.error('Service Worker: Erro ao buscar na rede:', error);
                        
                        // Retorna uma resposta offline personalizada se disponível
                        if (event.request.destination === 'document') {
                            return caches.match('/index.html');
                        }
                    });
            })
    );
});

// Sincronização em background (opcional, para funcionalidades futuras)
self.addEventListener('sync', (event) => {
    console.log('Service Worker: Sincronização em background');
    if (event.tag === 'sync-entries') {
        event.waitUntil(syncEntries());
    }
});

// Função de sincronização (placeholder para futuras implementações)
async function syncEntries() {
    console.log('Service Worker: Sincronizando entradas...');
    // Aqui você pode implementar lógica para sincronizar com um servidor
    return Promise.resolve();
}

// Mensagens do cliente (app.js)
self.addEventListener('message', (event) => {
    console.log('Service Worker: Mensagem recebida:', event.data);
    
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
    
    if (event.data && event.data.type === 'CACHE_URLS') {
        event.waitUntil(
            caches.open(CACHE_NAME)
                .then((cache) => cache.addAll(event.data.urls))
        );
    }
});
