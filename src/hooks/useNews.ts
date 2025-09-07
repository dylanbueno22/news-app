import { useState, useEffect, useCallback } from 'react';
import type { NewsApiParams, NewsState } from '../types/news';
import { newsService } from '../services/newsApi';

// Cache para buscas recentes
const searchCache: { [key: string]: { data: NewsState; timestamp: number } } = {};
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutos

// Cache para notícias principais (mais longo para economizar requisições)
let topHeadlinesCache: { data: NewsState; timestamp: number } | null = null;
const TOP_HEADLINES_CACHE_DURATION = 2 * 60 * 60 * 1000; // 2 horas

export const useNews = () => {
  const [state, setState] = useState<NewsState>({
    articles: [],
    loading: false,
    error: null,
    totalResults: 0,
    currentPage: 1,
  });
  const [currentSearch, setCurrentSearch] = useState<string>('');

  const fetchNews = useCallback(async (params: NewsApiParams = {}) => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    
    // Verificar cache primeiro
    const now = Date.now();
    if (topHeadlinesCache && (now - topHeadlinesCache.timestamp) < TOP_HEADLINES_CACHE_DURATION) {
      setState(prev => ({
        ...prev,
        ...topHeadlinesCache!.data,
        loading: false,
      }));
      return;
    }
    
    // Lista de países para tentar em ordem de preferência
    const countries = ['us', 'gb', 'ca', 'au', 'de', 'fr'];
    
    for (const country of countries) {
      try {
        const response = await newsService.getTopHeadlines({
          country,
          pageSize: 20,
          ...params,
        });
        
        // Se encontrou notícias, usa este país
        if (response.articles.length > 0) {
          const newState = {
            articles: response.articles,
            totalResults: response.totalResults,
            loading: false,
            currentPage: 1,
            error: null,
          };
          
          // Salvar no cache
          topHeadlinesCache = {
            data: newState,
            timestamp: now,
          };
          
          setState(prev => ({
            ...prev,
            ...newState,
          }));
          return;
        }
      } catch (error) {
        // Se for erro 429, não tentar outros países
        if (error instanceof Error && error.message.includes('Limite de requisições')) {
          setState(prev => ({
            ...prev,
            error: error.message,
            loading: false,
          }));
          return;
        }
        continue;
      }
    }
    
    // Se nenhum país funcionou
    setState(prev => ({
      ...prev,
      error: 'Não foi possível carregar notícias no momento',
      loading: false,
    }));
  }, []);

  const searchNews = useCallback(async (query: string) => {
    const trimmedQuery = query.trim();
    
    if (!trimmedQuery) {
      setCurrentSearch('');
      await fetchNews();
      return;
    }

    // Limitar busca para respeitar limites da API
    if (trimmedQuery.length < 2) {
      setState(prev => ({
        ...prev,
        error: 'Digite pelo menos 2 caracteres para buscar',
        loading: false,
      }));
      return;
    }

    setCurrentSearch(trimmedQuery);
    setState(prev => ({ ...prev, loading: true, error: null }));
    
    // Verificar cache primeiro
    const cachedResult = searchCache[trimmedQuery];
    const now = Date.now();
    
    if (cachedResult && (now - cachedResult.timestamp) < CACHE_DURATION) {
      setState(prev => ({
        ...prev,
        ...cachedResult.data,
        loading: false,
      }));
      return;
    }
    
    try {
      // Busca otimizada com parâmetros limitados
      const response = await newsService.searchNews({
        q: trimmedQuery,
        sortBy: 'publishedAt',
        pageSize: 10, // Reduzido para economizar requisições
        language: 'en', // Busca em inglês para mais conteúdo
        from: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // Últimos 7 dias
      });
      
      // Verificar se há artigos na resposta
      if (!response.articles || response.articles.length === 0) {
        setState(prev => ({
          ...prev,
          articles: [],
          totalResults: 0,
          loading: false,
          error: `Nenhuma notícia encontrada para "${trimmedQuery}". Tente usar termos diferentes ou mais específicos.`,
        }));
        return;
      }
      
      // Limitar resultados para evitar sobrecarga
      const limitedArticles = response.articles.slice(0, 10);
      
      const newState = {
        articles: limitedArticles,
        totalResults: Math.min(response.totalResults, 10), // Limitar total também
        loading: false,
        currentPage: 1,
        error: null,
      };
      
      // Salvar no cache
      searchCache[trimmedQuery] = {
        data: newState,
        timestamp: now,
      };
      
      setState(prev => ({
        ...prev,
        ...newState,
      }));
    } catch (error) {
      setState(prev => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Erro desconhecido',
        loading: false,
      }));
    }
  }, [fetchNews]);

  const clearSearch = useCallback(async () => {
    setCurrentSearch('');
    await fetchNews();
  }, [fetchNews]);



  const loadMoreNews = useCallback(async () => {
    if (state.loading) return;

    setState(prev => ({ ...prev, loading: true }));
    
    try {
      const nextPage = state.currentPage + 1;
      const response = await newsService.getTopHeadlines({
        country: 'us',
        pageSize: 20,
        page: nextPage,
      });
      
      setState(prev => ({
        ...prev,
        articles: [...prev.articles, ...response.articles],
        currentPage: nextPage,
        loading: false,
      }));
    } catch (error) {
      setState(prev => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Erro desconhecido',
        loading: false,
      }));
    }
  }, [state.loading, state.currentPage]);

  useEffect(() => {
    fetchNews();
  }, [fetchNews]);

  return {
    ...state,
    currentSearch,
    fetchNews,
    searchNews,
    clearSearch,
    loadMoreNews,
  };
};
