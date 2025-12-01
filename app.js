// Variáveis globais
let entries = [];
let deferredPrompt;

// Elementos DOM
const entryForm = document.getElementById('entryForm');
const entriesList = document.getElementById('entriesList');
const installBtn = document.getElementById('installBtn');
const onlineStatus = document.getElementById('onlineStatus');

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    loadEntries();
    renderEntries();
    setupFormDate();
    updateOnlineStatus();
    
    // Event Listeners
    entryForm.addEventListener('submit', handleFormSubmit);
    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);
});

// Configurar data padrão no formulário (hoje)
function setupFormDate() {
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;
}

// Carregar entradas do localStorage
function loadEntries() {
    const storedEntries = localStorage.getItem('diarioBordoEntries');
    if (storedEntries) {
        try {
            entries = JSON.parse(storedEntries);
        } catch (e) {
            console.error('Erro ao carregar entradas:', e);
            entries = [];
        }
    }
}

// Salvar entradas no localStorage
function saveEntries() {
    try {
        localStorage.setItem('diarioBordoEntries', JSON.stringify(entries));
    } catch (e) {
        console.error('Erro ao salvar entradas:', e);
        alert('Erro ao salvar dados. Verifique o espaço disponível.');
    }
}

// Manipular submissão do formulário
function handleFormSubmit(e) {
    e.preventDefault();
    
    const title = document.getElementById('title').value.trim();
    const description = document.getElementById('description').value.trim();
    const date = document.getElementById('date').value;
    
    if (!title || !description || !date) {
        alert('Por favor, preencha todos os campos.');
        return;
    }
    
    const newEntry = {
        id: Date.now(),
        title,
        description,
        date,
        createdAt: new Date().toISOString()
    };
    
    entries.unshift(newEntry); // Adiciona no início
    saveEntries();
    renderEntries();
    
    // Limpar formulário
    entryForm.reset();
    setupFormDate();
    
    // Feedback visual
    showNotification('Entrada adicionada com sucesso! ✓');
}

// Remover entrada
function removeEntry(id) {
    if (confirm('Tem certeza que deseja remover esta entrada?')) {
        entries = entries.filter(entry => entry.id !== id);
        saveEntries();
        renderEntries();
        showNotification('Entrada removida com sucesso! ✓');
    }
}

// Renderizar lista de entradas
function renderEntries() {
    if (entries.length === 0) {
        entriesList.innerHTML = `
            <div class="empty-state">
                <p>📝 Nenhuma entrada ainda</p>
                <p style="font-size: 0.9rem;">Comece registrando sua primeira atividade!</p>
            </div>
        `;
        return;
    }
    
    // Ordenar por data (mais recente primeiro)
    const sortedEntries = [...entries].sort((a, b) => {
        return new Date(b.date) - new Date(a.date);
    });
    
    entriesList.innerHTML = sortedEntries.map(entry => `
        <div class="entry-card">
            <div class="entry-header">
                <h3 class="entry-title">${escapeHtml(entry.title)}</h3>
                <span class="entry-date">${formatDate(entry.date)}</span>
            </div>
            <p class="entry-description">${escapeHtml(entry.description)}</p>
            <div class="entry-actions">
                <button class="btn btn-danger" onclick="removeEntry(${entry.id})">
                    🗑️ Remover
                </button>
            </div>
        </div>
    `).join('');
}

// Formatar data (DD/MM/YYYY)
function formatDate(dateString) {
    const date = new Date(dateString + 'T00:00:00');
    return date.toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
}

// Escapar HTML para prevenir XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Mostrar notificação temporária
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #4caf50;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 1000;
        font-weight: 600;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2500);
}

// Atualizar status de conexão
function updateOnlineStatus() {
    const isOnline = navigator.onLine;
    onlineStatus.textContent = isOnline ? '● Online' : '● Offline';
    onlineStatus.className = isOnline ? 'status-online' : 'status-offline';
}

// ===== PWA: Instalação =====

// Capturar evento beforeinstallprompt
window.addEventListener('beforeinstallprompt', (e) => {
    console.log('PWA: beforeinstallprompt event fired');
    e.preventDefault();
    deferredPrompt = e;
    installBtn.style.display = 'block';
});

// Manipular clique no botão de instalação
installBtn.addEventListener('click', async () => {
    if (!deferredPrompt) {
        console.log('PWA: Prompt de instalação não disponível');
        return;
    }
    
    installBtn.style.display = 'none';
    deferredPrompt.prompt();
    
    const { outcome } = await deferredPrompt.userChoice;
    console.log(`PWA: Instalação ${outcome}`);
    
    if (outcome === 'accepted') {
        showNotification('App instalado com sucesso! 🎉');
    }
    
    deferredPrompt = null;
});

// Detectar quando o app foi instalado
window.addEventListener('appinstalled', () => {
    console.log('PWA: App instalado');
    showNotification('Diário de Bordo instalado! 🎉');
    deferredPrompt = null;
});

// ===== Service Worker Registration =====

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/service-worker.js')
            .then(registration => {
                console.log('Service Worker registrado com sucesso:', registration.scope);
            })
            .catch(error => {
                console.log('Falha ao registrar Service Worker:', error);
            });
    });
}

// Adicionar animações CSS dinamicamente
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
