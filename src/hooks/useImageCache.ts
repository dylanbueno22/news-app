import { useState, useEffect, useRef } from 'react';

interface ImageCache {
  [key: string]: {
    src: string;
    loaded: boolean;
    error: boolean;
    timestamp: number;
    trackingPrevention?: boolean;
  };
}

const imageCache: ImageCache = {};
const CACHE_EXPIRY = 5 * 60 * 1000; // 5 minutos

export const useImageCache = (imageUrl: string | null) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (!imageUrl) {
      setIsLoaded(false);
      setHasError(false);
      setIsLoading(false);
      return;
    }

    // Limpar timeout anterior se existir
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    // Verificar se a imagem já está em cache
    const cached = imageCache[imageUrl];
    const now = Date.now();

    if (cached && (now - cached.timestamp) < CACHE_EXPIRY) {
      if (cached.loaded) {
        setIsLoaded(true);
        setHasError(false);
        setIsLoading(false);
        return;
      } else if (cached.error) {
        setIsLoaded(false);
        setHasError(true);
        setIsLoading(false);
        return;
      }
    }

    // Se não está em cache ou expirou, carregar
    setIsLoading(true);
    setHasError(false);
    setIsLoaded(false);

    const img = new Image();
    
    // Timeout para evitar carregamento infinito
    timeoutRef.current = window.setTimeout(() => {
      setHasError(true);
      setIsLoading(false);
      imageCache[imageUrl] = {
        src: imageUrl,
        loaded: false,
        error: true,
        timestamp: now
      };
    }, 10000); // 10 segundos de timeout

    img.onload = () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      
      setIsLoaded(true);
      setHasError(false);
      setIsLoading(false);
      
      // Salvar no cache
      imageCache[imageUrl] = {
        src: imageUrl,
        loaded: true,
        error: false,
        timestamp: now
      };
    };

    img.onerror = () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      
      // Verificar se é erro de Tracking Prevention
      const blockedDomains = [
        'techcrunch.com',
        'external-domain',
        'cdn.',
        'static.',
        'images.',
        'media.'
      ];
      const isTrackingPrevention = blockedDomains.some(domain => 
        imageUrl.includes(domain)
      );
      
      setIsLoaded(false);
      setHasError(true);
      setIsLoading(false);
      
      // Salvar erro no cache com informação adicional
      imageCache[imageUrl] = {
        src: imageUrl,
        loaded: false,
        error: true,
        timestamp: now,
        trackingPrevention: isTrackingPrevention
      };
    };

    // Remover crossOrigin que estava causando problemas
    img.src = imageUrl;

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [imageUrl]);

  // Limpar cache antigo periodicamente
  useEffect(() => {
    const cleanup = () => {
      const now = Date.now();
      Object.keys(imageCache).forEach(key => {
        if ((now - imageCache[key].timestamp) > CACHE_EXPIRY) {
          delete imageCache[key];
        }
      });
    };

    const interval = setInterval(cleanup, 60000); // Limpar a cada minuto
    return () => clearInterval(interval);
  }, []);

  // Função para limpar cache de uma imagem específica
  const clearImageCache = () => {
    if (imageUrl && imageCache[imageUrl]) {
      delete imageCache[imageUrl];
    }
  };

  return { isLoaded, hasError, isLoading, clearImageCache };
};
