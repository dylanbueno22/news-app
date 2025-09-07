# Configuração do News App

## 🔑 Configuração da API

### 1. Obter Chave da NewsAPI

1. Acesse [NewsAPI](https://newsapi.org/)
2. Clique em "Get API Key"
3. Faça o cadastro gratuito
4. Copie sua chave da API

### 2. Configurar a Chave

**Opção 1: Editar arquivo diretamente**
1. Abra `src/config/api.ts`
2. Substitua `YOUR_NEWS_API_KEY_HERE` pela sua chave:

```typescript
export const API_CONFIG = {
  NEWS_API_KEY: 'sua_chave_real_aqui',
  // ...
};
```

**Opção 2: Usar variáveis de ambiente (Recomendado)**
1. Crie um arquivo `.env` na raiz do projeto
2. Adicione sua chave:

```env
VITE_NEWS_API_KEY=sua_chave_real_aqui
```

3. Modifique `src/config/api.ts`:

```typescript
export const API_CONFIG = {
  NEWS_API_KEY: import.meta.env.VITE_NEWS_API_KEY || 'YOUR_NEWS_API_KEY_HERE',
  // ...
};
```

### 3. Testar a Configuração

```bash
npm run dev
```

Se tudo estiver configurado corretamente, você verá as notícias carregando na página inicial.

## 🚨 Solução de Problemas

### Erro: "Falha ao carregar notícias"
- Verifique se a chave da API está correta
- Confirme se você tem conexão com a internet
- Verifique se a chave não expirou

### Erro: "API key not found"
- Certifique-se de que a chave foi configurada corretamente
- Verifique se o arquivo `api.ts` foi salvo

### Erro: "Too many requests"
- A versão gratuita da NewsAPI tem limite de 1000 requisições por dia
- Aguarde 24 horas ou faça upgrade da conta

## 📊 Limites da API Gratuita

- **1000 requisições por dia**
- **Notícias apenas do Brasil** (country=br)
- **Sem acesso a algumas categorias premium**

## 🔒 Segurança

⚠️ **IMPORTANTE**: Nunca commite sua chave da API no Git!

- Use variáveis de ambiente (.env)
- Adicione `.env` ao `.gitignore`
- Use chaves diferentes para desenvolvimento e produção

## 🎯 Próximos Passos

Após configurar a API:

1. Execute `npm run dev`
2. Acesse `http://localhost:5173`
3. Teste a funcionalidade de busca
4. Verifique se as notícias estão carregando
5. Teste em diferentes dispositivos (responsividade)

---

Precisa de ajuda? Abra uma issue no repositório!
