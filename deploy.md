# Deploy Guide - News App

## Pré-requisitos
- Node.js 18+ instalado
- Conta no serviço de deploy escolhido (Vercel, Netlify, GitHub Pages, etc.)

## Comandos de Build

### Build de Produção
```bash
npm run build:prod
```

### Preview Local
```bash
npm run preview:prod
```

### Limpeza
```bash
npm run clean
```

## Opções de Deploy

### 1. Vercel (Recomendado)
1. Instale o Vercel CLI: `npm i -g vercel`
2. Execute: `vercel --prod`
3. Siga as instruções no terminal

### 2. Netlify
1. Instale o Netlify CLI: `npm i -g netlify-cli`
2. Execute: `netlify deploy --prod --dir=dist`

### 3. GitHub Pages
1. Instale o gh-pages: `npm i -g gh-pages`
2. Execute: `gh-pages -d dist`

### 4. Deploy Manual
1. Execute: `npm run build:prod`
2. Faça upload da pasta `dist` para seu servidor

## Configurações de Produção

### Variáveis de Ambiente
Certifique-se de que a chave da API está configurada:
- `VITE_NEWS_API_KEY`: Sua chave da NewsAPI

### Otimizações Aplicadas
- ✅ Minificação com Terser
- ✅ Code splitting (vendor, utils)
- ✅ Remoção de console.log em produção
- ✅ Source maps desabilitados
- ✅ Chunks otimizados

## Estrutura de Deploy
```
dist/
├── index.html
├── assets/
│   ├── index-[hash].js
│   ├── index-[hash].css
│   ├── vendor-[hash].js
│   └── utils-[hash].js
└── vite.svg
```

## Troubleshooting

### Erro de Build
```bash
npm run type-check  # Verificar tipos TypeScript
npm run lint        # Verificar linting
```

### Problemas de API
- Verifique se a chave da API está correta
- Confirme se o domínio está autorizado na NewsAPI
- Verifique os limites de requisições (1000/dia na versão gratuita)
