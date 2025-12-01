# 📔 Diário de Bordo - PWA

Aplicativo Web Progressivo (PWA) para registro de atividades diárias com suporte offline.

## ✨ Funcionalidades

- ✅ **Criar entradas** com título, descrição e data
- ✅ **Listar entradas** registradas
- ✅ **Remover entradas** individualmente
- ✅ **Funciona offline** com Service Worker
- ✅ **Instalável** na tela inicial (PWA)
- ✅ **Persistência local** com localStorage
- ✅ **Interface responsiva** para mobile e desktop
- ✅ **Indicador de status** online/offline

## 🚀 Como Usar

### Método 1: Servidor Local com Python

1. Abra o terminal na pasta do projeto
2. Execute um servidor HTTP:

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

3. Acesse: `http://localhost:8000`

### Método 2: Servidor Local com Node.js

```bash
# Instalar http-server globalmente
npm install -g http-server

# Executar na pasta do projeto
http-server -p 8000
```

### Método 3: Live Server (VS Code)

1. Instale a extensão "Live Server" no VS Code
2. Clique com botão direito no `index.html`
3. Selecione "Open with Live Server"

## 📱 Instalando como PWA

### No Desktop (Chrome/Edge):

1. Abra a aplicação no navegador
2. Clique no botão "Instalar App" no cabeçalho, OU
3. Clique no ícone de instalação na barra de endereços
4. Confirme a instalação

### No Mobile (Android):

1. Abra a aplicação no Chrome
2. Toque nos três pontos (menu)
3. Selecione "Adicionar à tela inicial"
4. Confirme a instalação

### No iOS (Safari):

1. Abra a aplicação no Safari
2. Toque no botão de compartilhar
3. Selecione "Adicionar à Tela de Início"

## 🧪 Testando com Lighthouse

1. Abra o Chrome DevTools (F12)
2. Vá para a aba "Lighthouse"
3. Selecione "Progressive Web App"
4. Clique em "Generate report"
5. Verifique se todos os critérios PWA foram atendidos

**Nota:** Para o Lighthouse funcionar corretamente, o app deve estar rodando em `localhost` ou HTTPS.

## 📂 Estrutura do Projeto

```
DiarioBordo/
│
├── index.html          # Estrutura HTML principal
├── styles.css          # Estilos responsivos
├── app.js              # Lógica da aplicação e PWA
├── manifest.json       # Configuração PWA
├── service-worker.js   # Cache e funcionalidade offline
│
├── icons/
│   ├── icon-192x192.png    # Ícone 192x192 (para mobile)
│   ├── icon-512x512.png    # Ícone 512x512 (para desktop)
│   ├── icon-192x192.svg    # Ícone SVG 192x192
│   ├── icon-512x512.svg    # Ícone SVG 512x512
│   └── gerar-icons.html    # Gerador de ícones PNG
│
└── README.md           # Este arquivo
```

## 🔧 Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Estilização e responsividade
- **JavaScript (ES6+)** - Lógica da aplicação
- **Service Worker API** - Funcionamento offline
- **localStorage** - Persistência de dados
- **Web App Manifest** - Configuração PWA

## 💾 Persistência de Dados

Os dados são salvos automaticamente no **localStorage** do navegador. Isso significa que:

- ✅ Os dados permanecem mesmo após fechar o navegador
- ✅ Funciona completamente offline
- ⚠️ Os dados são específicos para cada navegador/dispositivo
- ⚠️ Limpar dados do navegador apagará as entradas

## 🎨 Sobre os Ícones

Os ícones foram criados em formato SVG. Para gerar versões PNG reais:

1. Abra o arquivo `icons/gerar-icons.html` no navegador
2. Clique nos botões para baixar os PNGs
3. Substitua os arquivos `.png` na pasta `icons/`

**Nota:** Os arquivos `.png` atuais são SVGs renomeados que funcionam na maioria dos navegadores modernos.

## 🌐 Funcionalidades Offline

O Service Worker armazena em cache:

- Todos os arquivos HTML, CSS e JS
- Ícones da aplicação
- Manifest.json

**Estratégia de Cache:** Cache First, depois Network
- Prioriza conteúdo em cache para velocidade
- Busca na rede apenas se não estiver em cache
- Atualiza cache com novos recursos

## 📋 Requisitos Atendidos

### ✅ Funcionalidades da Aplicação

- [x] Criar entradas com título, descrição e data
- [x] Listar entradas registradas
- [x] Remover entradas

### ✅ Transformação em PWA

- [x] manifest.json configurado com todos os campos
- [x] Ícones 192x192 e 512x512
- [x] Service Worker funcional
- [x] Funcionamento offline completo
- [x] Evento beforeinstallprompt implementado

### ✅ Persistência de Dados

- [x] localStorage para salvar dados

### ✅ Responsividade

- [x] Interface adaptável para mobile e desktop

## 🐛 Solução de Problemas

### O botão "Instalar App" não aparece?

- Verifique se está usando HTTPS ou localhost
- Confirme que o Service Worker está registrado
- Teste em modo anônimo (sem extensões)

### Service Worker não está funcionando?

- Abra DevTools > Application > Service Workers
- Clique em "Unregister" e recarregue a página
- Verifique o console para erros

### Dados não estão salvando?

- Verifique se o localStorage está habilitado
- Confirme que não está em modo anônimo
- Verifique se há espaço disponível (limite ~5-10MB)

## 📄 Licença

Este projeto foi criado para fins educacionais.

## 👨‍💻 Autor

Desenvolvido como projeto de estudo de PWAs - 2025

---

**Dica:** Para uma experiência completa, instale o app e teste a funcionalidade offline desconectando sua internet!
