import React from 'react';
import type { NewsArticle } from '../../types/news';
import { NewsCard } from '../NewsCard/NewsCard';
import { useImagePreloader } from '../../hooks/useImagePreloader';
import '../../styles/components/NewsGrid.css';

interface NewsGridProps {
  articles: NewsArticle[];
  loading?: boolean;
  onLoadMore?: () => void;
  hasMore?: boolean;
}

export const NewsGrid: React.FC<NewsGridProps> = ({
  articles,
  loading = false,
  onLoadMore,
  hasMore = false,
}) => {
  // Pré-carregar imagens das próximas notícias
  const imageUrls = articles
    .slice(0, 10) // Pré-carregar apenas as primeiras 10 imagens
    .map(article => article.urlToImage)
    .filter(Boolean) as string[];
  
  useImagePreloader(imageUrls);
  const renderArticles = () => {
    if (articles.length === 0) {
      return (
        <div className="news-grid__empty">
          <div className="empty-state">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/>
              <circle cx="12" cy="13" r="3"/>
            </svg>
            <h3>Nenhuma notícia encontrada</h3>
            <p>Tente ajustar sua busca ou verifique sua conexão com a internet.</p>
          </div>
        </div>
      );
    }

    return (
      <div className="news-grid__content">
        {articles.map((article, index) => {
          // Primeira notícia como destaque
          if (index === 0) {
            return (
              <NewsCard
                key={`${article.source.id || article.source.name}-${index}`}
                article={article}
                variant="featured"
              />
            );
          }
          
          // Notícias padrão para todas as outras
          return (
            <NewsCard
              key={`${article.source.id || article.source.name}-${index}`}
              article={article}
              variant="default"
            />
          );
        })}
      </div>
    );
  };

  return (
    <div className="news-grid">
      {renderArticles()}
      
      {loading && (
        <div className="news-grid__loading">
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Carregando mais notícias...</p>
          </div>
        </div>
      )}
      
      {hasMore && !loading && (
        <div className="news-grid__load-more">
          <button
            className="load-more-btn"
            onClick={onLoadMore}
            disabled={loading}
          >
            Carregar mais notícias
          </button>
        </div>
      )}
    </div>
  );
};
