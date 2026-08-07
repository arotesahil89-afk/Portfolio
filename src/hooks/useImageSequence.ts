import { useState, useEffect } from 'react';

interface UseImageSequenceProps {
  basePath: string;
  prefix: string;
  extension: string;
  startIndex: number;
  endIndex: number;
  padLength?: number;
}

export function useImageSequence({
  basePath,
  prefix,
  extension,
  startIndex,
  endIndex,
  padLength = 3
}: UseImageSequenceProps) {
  const [frames, setFrames] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let isMounted = true;
    const totalFrames = endIndex - startIndex + 1;
    let loadedCount = 0;

    setIsLoaded(false);
    setProgress(0);
    setFrames([]);

    const loadSingleFrame = (index: number): Promise<HTMLImageElement> => {
      return new Promise((resolve) => {
        const paddedIndex = index.toString().padStart(padLength, '0');
        const src = `${basePath}${prefix}${paddedIndex}.${extension}`;
        const img = new Image();

        img.onload = () => {
          if (isMounted) {
            loadedCount++;
            setProgress((loadedCount / totalFrames) * 100);
          }
          resolve(img);
        };

        img.onerror = () => {
          console.warn(`Failed to load frame: ${src}`);
          if (isMounted) {
            loadedCount++;
            setProgress((loadedCount / totalFrames) * 100);
          }
          // Resolve with a transparent placeholder so sequence doesn't break
          const canvas = document.createElement('canvas');
          canvas.width = 1;
          canvas.height = 1;
          const placeholder = new Image();
          placeholder.src = canvas.toDataURL();
          placeholder.onload = () => resolve(placeholder);
        };

        img.src = src;
      });
    };

    const loadAll = async () => {
      const promises: Promise<HTMLImageElement>[] = [];
      for (let i = startIndex; i <= endIndex; i++) {
        promises.push(loadSingleFrame(i));
      }

      const loadedFrames = await Promise.all(promises);

      if (isMounted) {
        setFrames(loadedFrames);
        setIsLoaded(true);
      }
    };

    loadAll();

    return () => {
      isMounted = false;
    };
  }, [basePath, prefix, extension, startIndex, endIndex, padLength]);

  return { frames, isLoaded, progress };
}
