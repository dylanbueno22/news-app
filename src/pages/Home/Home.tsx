import React from 'react';
import { Header } from '../../components/Header/Header';
import { NewsGrid } from '../../components/NewsGrid/NewsGrid';
import { useNews } from '../../hooks/useNews';
import '../../styles/pages/Home.css';

export const Home: React.FC = () => {
  const {
    articles,
    loading,
    error,
    totalResults,
    currentSearch,
    fetchNews,
    searchNews,
    clearSearch,
    loadMoreNews,
  } = useNews();

  const handleSearch = (query: string) => {
    searchNews(query);
  };

  const handleClearSearch = () => {
    clearSearch();
  };

  const handleLoadMore = () => {
    loadMoreNews();
  };

  const hasMore = articles.length < totalResults;

  return (
    <div className="home">
      <Header 
        onSearch={handleSearch} 
        onClearSearch={handleClearSearch}
        isSearching={loading}
      />
      
      <main className="home-main">
        <div className="container">
          {error && (
            <div className="error-message">
              <div className="error-content">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="15" y1="9" x2="9" y2="15"/>
                  <line x1="9" y1="9" x2="15" y2="15"/>
                </svg>
                <h3>Erro ao carregar notícias</h3>
                <p>{error}</p>
                <button 
                  className="retry-btn"
                  onClick={() => currentSearch ? searchNews(currentSearch) : fetchNews()}
                >
                  Tentar novamente
                </button>
              </div>
            </div>
          )}

          {!error && (
            <>
              {loading && (
                <div className="loading-message">
                  <div className="loading-content">
                    <div className="loading-spinner"></div>
                    <h3>Carregando notícias...</h3>
                    <p>{currentSearch ? `Buscando por "${currentSearch}"` : 'Carregando principais notícias'}</p>
                  </div>
                </div>
              )}

              {!loading && (
                <>
                  <div className="home-header">
                    <h2 className="home-title">
                      {currentSearch ? `Resultados para "${currentSearch}"` : 'Principais Notícias'}
                    </h2>
                    <p className="home-subtitle">
                      {currentSearch ? (
                        <>
                          {totalResults > 0 ? (
                            <>
                              {totalResults} notícia{totalResults !== 1 ? 's' : ''} encontrada{totalResults !== 1 ? 's' : ''}
                            </>
                          ) : (
                            'Nenhuma notícia encontrada'
                          )}
                          <button 
                            className="clear-search-btn"
                            onClick={handleClearSearch}
                          >
                            Limpar busca
                          </button>
                        </>
                      ) : (
                        totalResults > 0 && `${totalResults} notícia${totalResults !== 1 ? 's' : ''} encontrada${totalResults !== 1 ? 's' : ''}`
                      )}
                    </p>
                  </div>

                  <NewsGrid
                    articles={articles}
                    loading={loading}
                    onLoadMore={handleLoadMore}
                    hasMore={hasMore}
                  />
                </>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
};
