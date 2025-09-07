import axios from 'axios';
import type { NewsResponse, NewsApiParams } from '../types/news';
import { API_CONFIG } from '../config/api';

const newsApi = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const newsService = {
  async getTopHeadlines(params: NewsApiParams = {}): Promise<NewsResponse> {
    try {
      const response = await newsApi.get('/top-headlines', {
        params: {
          ...params,
          apiKey: API_CONFIG.NEWS_API_KEY,
        },
      });
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 429) {
          throw new Error('Limite de requisições excedido. A versão gratuita da NewsAPI permite apenas 1000 requisições por dia. Tente novamente amanhã ou faça upgrade da sua conta.');
        } else if (error.response?.status === 401) {
          throw new Error('Erro de autenticação. Verifique a chave da API.');
        } else if (error.response?.status === 500) {
          throw new Error('Erro interno do servidor. Tente novamente mais tarde.');
        } else {
          throw new Error(`Erro ao carregar notícias: ${error.response?.status || 'Desconhecido'}`);
        }
      }
      
      throw new Error('Falha ao carregar notícias. Verifique sua conexão com a internet.');
    }
  },

  async searchNews(params: NewsApiParams): Promise<NewsResponse> {
    try {
      // Validações para respeitar limites da API
      if (params.q && params.q.length < 2) {
        throw new Error('Termo de busca deve ter pelo menos 2 caracteres');
      }

      if (params.pageSize && params.pageSize > 20) {
        params.pageSize = 20; // Limitar a 20 por requisição
      }

      const response = await newsApi.get('/everything', {
        params: {
          ...params,
          apiKey: API_CONFIG.NEWS_API_KEY,
        },
      });
      
      // Verificar se a resposta tem dados válidos
      if (!response.data || !response.data.articles) {
        throw new Error('Resposta inválida da API');
      }
      
      // Limitar resultados para economizar recursos
      const limitedResponse = {
        ...response.data,
        articles: response.data.articles.slice(0, 10),
        totalResults: Math.min(response.data.totalResults, 10)
      };
      
      return limitedResponse;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 429) {
          throw new Error('Limite de requisições excedido. A versão gratuita da NewsAPI permite apenas 1000 requisições por dia. Tente novamente amanhã ou faça upgrade da sua conta.');
        } else if (error.response?.status === 400) {
          throw new Error('Termo de busca inválido. Tente usar palavras diferentes.');
        } else if (error.response?.status === 401) {
          throw new Error('Erro de autenticação. Verifique a chave da API.');
        } else if (error.response?.status === 500) {
          throw new Error('Erro interno do servidor. Tente novamente mais tarde.');
        } else {
          throw new Error(`Erro na busca: ${error.response?.status || 'Desconhecido'}`);
        }
      }
      
      throw new Error('Falha ao buscar notícias. Verifique sua conexão com a internet.');
    }
  },


};

export default newsService;
