import React from 'react';
import type { NewsArticle } from '../../types/news';
import { useImageCache } from '../../hooks/useImageCache';
import '../../styles/components/NewsCard.css';

interface NewsCardProps {
  article: NewsArticle;
  variant?: 'default' | 'featured';
}

export const NewsCard: React.FC<NewsCardProps> = ({ article, variant = 'default' }) => {
  const [isInView, setIsInView] = React.useState(false);
  const cardRef = React.useRef<HTMLElement>(null);
  
  // Usar o hook de cache de imagem
  const { isLoaded: imageLoaded, hasError: imageError, isLoading, clearImageCache } = useImageCache(
    isInView ? article.urlToImage : null
  );

  // Intersection Observer para lazy loading
  React.useEffect(() => {
    const currentCard = cardRef.current;
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '50px 0px', // Carrega 50px antes de entrar na viewport
        threshold: 0.1
      }
    );

    if (currentCard) {
      observer.observe(currentCard);
    }

    return () => {
      if (currentCard) {
        observer.unobserve(currentCard);
      }
    };
  }, []);

  // Validação de dados para evitar erros (após os hooks)
  if (!article || !article.title) {
    return null; // Não renderiza se não tiver dados válidos
  }

  const formatDate = (dateString: string | null | undefined) => {
    if (!dateString) return 'Data não disponível';
    
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return 'Data inválida';
      
      const now = new Date();
      const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
      
      if (diffInHours < 1) {
        return 'Agora mesmo';
      } else if (diffInHours < 24) {
        return `Há ${diffInHours} hora${diffInHours > 1 ? 's' : ''}`;
      } else {
        const diffInDays = Math.floor(diffInHours / 24);
        return `Há ${diffInDays} dia${diffInDays > 1 ? 's' : ''}`;
      }
    } catch {
      return 'Data não disponível';
    }
  };

  const truncateText = (text: string | null | undefined, maxLength: number) => {
    if (!text || typeof text !== 'string') return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + '...';
  };

  const handleCardClick = () => {
    window.open(article.url, '_blank', 'noopener,noreferrer');
  };
  
  return (
    <article 
      ref={cardRef}
      className={`news-card news-card--${variant} ${imageLoaded ? 'news-card--image-loaded' : ''}`}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCardClick();
        }
      }}
    >
      <div className="news-card__image-container">
        {article.urlToImage && isInView ? (
          <img
            src={article.urlToImage}
            alt={article.title}
            className={`news-card__image ${imageLoaded ? 'loaded' : ''}`}
            loading="lazy"
          />
        ) : null}
        <div className={`news-card__image-placeholder ${article.urlToImage && !imageError && imageLoaded ? 'hidden' : ''}`}>
          {article.urlToImage && isInView && isLoading ? (
            <div className="image-loading">
              <div className="loading-spinner"></div>
              <span className="placeholder-text">Carregando...</span>
            </div>
          ) : article.urlToImage && isInView && imageError ? (
            <div className="image-error">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <circle cx="12" cy="12" r="10"/>
                <line x1="15" y1="9" x2="9" y2="15"/>
                <line x1="9" y1="9" x2="15" y2="15"/>
              </svg>
              <span className="placeholder-text">
                {(() => {
                  if (!article.urlToImage) return 'Erro ao carregar';
                  
                  const blockedDomains = [
                    'techcrunch.com',
                    'cdn.',
                    'static.',
                    'images.',
                    'media.'
                  ];
                  const isBlocked = blockedDomains.some(domain => 
                    article.urlToImage!.includes(domain)
                  );
                  return isBlocked 
                    ? 'Imagem bloqueada pelo navegador' 
                    : 'Erro ao carregar';
                })()}
              </span>
              <button 
                className="retry-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  clearImageCache();
                }}
              >
                Tentar novamente
              </button>
            </div>
          ) : (
            <div className="image-placeholder">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <polyline points="21,15 16,10 5,21"/>
              </svg>
              <span className="placeholder-text">
                {article.urlToImage ? 'Aguardando...' : 'Sem imagem'}
              </span>
            </div>
          )}
        </div>
        <div className="news-card__overlay">
          <div className="news-card__source">
            {article.source.name}
          </div>
        </div>
      </div>

      <div className="news-card__content">
        <h3 className="news-card__title">
          {truncateText(article.title, 120)}
        </h3>
        
        {article.description && (
          <p className="news-card__description">
            {truncateText(article.description, 150)}
          </p>
        )}

        <div className="news-card__meta">
          <time className="news-card__date">
            {formatDate(article.publishedAt)}
          </time>
          {article.author && (
            <span className="news-card__author">
              • {truncateText(article.author, 30)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};
