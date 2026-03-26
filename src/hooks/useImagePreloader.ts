"use client";

import { useEffect, useState } from "react";

export function useImagePreloader(sources: string[]) {
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState(0);

  useEffect(() => {
    if (!sources.length) {
      setImages([]);
      setLoadedCount(0);
      return;
    }

    let isCancelled = false;
    setLoadedCount(0);

    const nextImages = sources.map((source) => {
      const image = new Image();
      image.decoding = "async";
      image.loading = "eager";
      image.src = source;
      return image;
    });

    const markLoaded = () => {
      if (isCancelled) {
        return;
      }

      setLoadedCount((count) => {
        const updated = count + 1;
        if (updated === nextImages.length) {
          setImages(nextImages);
        }
        return updated;
      });
    };

    nextImages.forEach((image) => {
      if (image.complete) {
        markLoaded();
        return;
      }

      image.onload = markLoaded;
      image.onerror = markLoaded;
    });

    return () => {
      isCancelled = true;
      nextImages.forEach((image) => {
        image.onload = null;
        image.onerror = null;
      });
    };
  }, [sources]);

  return {
    images,
    loadedCount,
    isReady: loadedCount === sources.length && sources.length > 0
  };
}
