# News App - Portfólio

Um aplicativo de notícias elegante inspirado no design do G1, construído com React, TypeScript e Vite.

## 🚀 Características

- **Design Elegante**: Interface inspirada no G1 com cores e tipografia profissionais
- **TypeScript**: Código totalmente tipado com boas práticas
- **Arquitetura Modular**: Estrutura organizada em pastas separadas
- **CSS Modular**: Estilos organizados por componente
- **Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- **API Integration**: Integração com a NewsAPI
- **Performance**: Lazy loading de imagens e otimizações

## 🛠️ Tecnologias

- React 19
- TypeScript
- Vite
- Axios
- CSS3 (Custom Properties, Grid, Flexbox)

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── Header/         # Cabeçalho com navegação e busca
│   ├── NewsCard/       # Card de notícia individual
│   └── NewsGrid/       # Grid responsivo de notícias
├── pages/              # Páginas da aplicação
│   └── Home/           # Página principal
├── services/           # Serviços e APIs
│   └── newsApi.ts      # Serviço da NewsAPI
├── hooks/              # Hooks personalizados
│   └── useNews.ts      # Hook para gerenciar notícias
├── types/              # Definições de tipos TypeScript
│   └── news.ts         # Tipos para notícias
├── styles/             # Estilos CSS organizados
│   ├── components/     # Estilos dos componentes
│   ├── pages/          # Estilos das páginas
│   └── utils/          # Utilitários CSS
└── config/             # Configurações
    └── api.ts          # Configuração da API
```

## 🚀 Como Usar

### 1. Instalação

```bash
npm install
```

### 2. Configuração da API

1. Obtenha uma chave gratuita em [NewsAPI](https://newsapi.org/)
2. Abra o arquivo `src/config/api.ts`
3. Substitua `YOUR_NEWS_API_KEY_HERE` pela sua chave:

```typescript
export const API_CONFIG = {
  NEWS_API_KEY: 'sua_chave_aqui',
  // ...
};
```

### 3. Executar o Projeto

```bash
npm run dev
```

O aplicativo estará disponível em `http://localhost:5173`

## 🎨 Design System

### Cores
- **Primária**: `#c4170c` (Vermelho G1)
- **Secundária**: `#1e1e1e` (Preto)
- **Texto**: `#1e1e1e` (Primário), `#666666` (Secundário)
- **Fundo**: `#ffffff` (Branco), `#f5f5f5` (Cinza claro)

### Tipografia
- **Família**: Roboto (Regular, Medium, Bold)
- **Títulos**: Roboto Condensed (Bold)
- **Tamanhos**: Sistema escalável (xs, sm, base, lg, xl, 2xl, 3xl, 4xl)

### Espaçamentos
- Sistema de espaçamento consistente (xs, sm, md, lg, xl, 2xl)
- Grid responsivo com gap adaptativo

## 📱 Funcionalidades

### Header
- Logo personalizado
- Menu hambúrguer (preparado para expansão)
- Busca integrada com toggle

### Grid de Notícias
- Layout responsivo com CSS Grid
- Primeira notícia em destaque (span 2 colunas)

- Loading states e empty states
- Botão "Carregar mais" com paginação

### Cards de Notícia
- Imagens com lazy loading
- Fallback para imagens quebradas
- Hover effects elegantes
- Formatação de data relativa
- Truncamento inteligente de texto

## 🔧 Scripts Disponíveis

```bash
npm run dev          # Desenvolvimento
npm run build        # Build para produção
npm run preview      # Preview do build
npm run lint         # Linting do código
```

## 📊 Performance

- **Lazy Loading**: Imagens carregadas sob demanda
- **CSS Otimizado**: Variáveis CSS e utilitários reutilizáveis
- **TypeScript**: Compilação otimizada
- **Vite**: Build rápido e HMR eficiente

## 🎯 Próximas Funcionalidades

- [ ] Menu lateral com categorias
- [ ] Filtros por categoria
- [ ] Modo escuro
- [ ] Favoritos
- [ ] Compartilhamento
- [ ] PWA (Progressive Web App)

## 📝 Licença

Este projeto é para fins de portfólio. A NewsAPI tem seus próprios termos de uso.

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

---

Desenvolvido com ❤️ para portfólio
