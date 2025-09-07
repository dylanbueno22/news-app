import React, { useState, useRef, useEffect } from 'react';
import '../../styles/components/Header.css';

interface HeaderProps {
  onSearch: (query: string) => void;
  onClearSearch: () => void;
  isSearching?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onSearch, onClearSearch, isSearching = false }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchTimeoutRef = useRef<number | null>(null);

  // Carregar histórico do localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('newsSearchHistory');
    if (savedHistory) {
      try {
        setSearchHistory(JSON.parse(savedHistory));
      } catch {
        setSearchHistory([]);
      }
    }
  }, []);

  // Cleanup timeout quando componente for desmontado
  useEffect(() => {
    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, []);

  // Salvar histórico no localStorage
  const saveSearchHistory = (query: string) => {
    const trimmedQuery = query.trim();
    if (!trimmedQuery) return;

    const newHistory = [trimmedQuery, ...searchHistory.filter(item => item !== trimmedQuery)].slice(0, 5);
    setSearchHistory(newHistory);
    localStorage.setItem('newsSearchHistory', JSON.stringify(newHistory));
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedQuery = searchQuery.trim();
    if (trimmedQuery) {
      saveSearchHistory(trimmedQuery);
      onSearch(trimmedQuery);
      setIsSearchOpen(false);
      setShowHistory(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    
    // Limpar timeout anterior se existir
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }
    
    const trimmedValue = value.trim();
    if (trimmedValue.length >= 2) {
      setIsTyping(true);
      // Debounce para evitar muitas requisições
      searchTimeoutRef.current = window.setTimeout(() => {
        onSearch(trimmedValue);
        setIsTyping(false);
      }, 500);
    } else if (trimmedValue.length === 0) {
      setIsTyping(false);
      // Se o campo estiver vazio, limpar a busca
      onClearSearch();
    } else {
      setIsTyping(false);
    }
  };

  const handleSearchToggle = () => {
    setIsSearchOpen(!isSearchOpen);
    if (isSearchOpen) {
      setSearchQuery('');
      setShowHistory(false);
    } else {
      setTimeout(() => searchInputRef.current?.focus(), 100);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    onClearSearch();
    setShowHistory(false);
  };

  const handleHistoryItemClick = (query: string) => {
    setSearchQuery(query);
    saveSearchHistory(query);
    onSearch(query);
    setIsSearchOpen(false);
    setShowHistory(false);
  };

  const handleInputFocus = () => {
    if (searchHistory.length > 0) {
      setShowHistory(true);
    }
  };

  const handleInputBlur = () => {
    // Delay para permitir cliques no histórico
    setTimeout(() => setShowHistory(false), 200);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          {/* Menu Button */}
          <button className="header-menu-btn" aria-label="Menu">
            <span className="menu-icon">
              <span></span>
              <span></span>
              <span></span>
            </span>
            <span className="menu-text">MENU</span>
          </button>

          {/* Logo */}
          <div className="header-logo">
            <h1 className="logo-text">
              <span className="logo-main">news</span>
              <span className="logo-separator">|</span>
              <span className="logo-subtitle">PORTFÓLIO</span>
            </h1>
          </div>

          {/* Search */}
          <div className="header-search">
            {isSearchOpen ? (
              <div className="search-container">
                <form className="search-form" onSubmit={handleSearchSubmit}>
                                     <input
                     ref={searchInputRef}
                     type="text"
                     className="search-input"
                     placeholder="Digite para buscar notícias..."
                     value={searchQuery}
                     onChange={handleInputChange}
                     onFocus={handleInputFocus}
                     onBlur={handleInputBlur}
                     autoFocus
                   />
                  {searchQuery && (
                    <button 
                      type="button" 
                      className="search-clear" 
                      onClick={handleClearSearch}
                      aria-label="Limpar busca"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10"/>
                        <line x1="15" y1="9" x2="9" y2="15"/>
                        <line x1="9" y1="9" x2="15" y2="15"/>
                      </svg>
                    </button>
                  )}
                                     <button type="submit" className="search-submit" aria-label="Buscar" disabled={isSearching || isTyping}>
                     {isSearching || isTyping ? (
                       <div className="search-spinner"></div>
                     ) : (
                       <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                         <circle cx="11" cy="11" r="8"/>
                         <path d="m21 21-4.35-4.35"/>
                       </svg>
                     )}
                   </button>
                  <button
                    type="button"
                    className="search-close"
                    onClick={handleSearchToggle}
                    aria-label="Fechar busca"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="18" y1="6" x2="6" y2="18"/>
                      <line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                  </button>
                </form>
                
                {/* Histórico de busca */}
                {showHistory && searchHistory.length > 0 && (
                  <div className="search-history">
                    <div className="search-history-header">
                      <span>Buscas recentes</span>
                      <button 
                        type="button" 
                        className="clear-history-btn"
                        onClick={() => {
                          setSearchHistory([]);
                          localStorage.removeItem('newsSearchHistory');
                        }}
                      >
                        Limpar
                      </button>
                    </div>
                    <ul className="search-history-list">
                      {searchHistory.map((query, index) => (
                        <li key={index}>
                          <button
                            type="button"
                            className="history-item"
                            onClick={() => handleHistoryItemClick(query)}
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <circle cx="11" cy="11" r="8"/>
                              <path d="m21 21-4.35-4.35"/>
                            </svg>
                            <span>{query}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <button className="search-toggle" onClick={handleSearchToggle} aria-label="Abrir busca">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8"/>
                  <path d="m21 21-4.35-4.35"/>
                </svg>
                <span className="search-text">BUSCAR</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
