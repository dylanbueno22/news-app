import { useEffect, useRef } from 'react';

export const useImagePreloader = (imageUrls: string[]) => {
  const preloadedImages = useRef<Set<string>>(new Set());

  useEffect(() => {
    if (!imageUrls.length) return;

    // Pré-carregar apenas imagens que ainda não foram carregadas
    imageUrls.forEach(url => {
      if (url && !preloadedImages.current.has(url)) {
        const img = new Image();
        
        img.onload = () => {
          preloadedImages.current.add(url);
        };
        
        img.onerror = () => {
          // Marcar como tentado mesmo se falhar
          preloadedImages.current.add(url);
        };
        
        img.src = url;
      }
    });
  }, [imageUrls]);
};
