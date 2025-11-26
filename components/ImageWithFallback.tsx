import React, { useState, useEffect } from 'react';

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string | undefined;
  alt: string;
  className?: string;
}

export default function ImageWithFallback({ src, alt, className, ...props }: ImageWithFallbackProps) {
  const [imgSrc, setImgSrc] = useState<string>('');
  const [attemptIndex, setAttemptIndex] = useState(0);
  const [hasError, setHasError] = useState(false);

  // If no src is provided, show placeholder immediately
  useEffect(() => {
    if (!src) {
      setImgSrc("https://placehold.co/600x400?text=No+Image");
      return;
    }

    // Clean the filename just in case
    const cleanFilename = src.trim().replace(/^\/+/, '').replace(/^images\//, '');

    // Define retry strategies
    // 1. Relative path (safest for sub-directory deployments)
    // 2. Root absolute path
    // 3. Explicit public folder path (sometimes needed in specific servers)
    const strategies = [
      `images/${cleanFilename}`,       // Try relative first: images/file.jpg
      `/images/${cleanFilename}`,      // Try absolute root: /images/file.jpg
      `public/images/${cleanFilename}`, // Try explicit public relative
      `/public/images/${cleanFilename}` // Try explicit public absolute
    ];

    setImgSrc(strategies[0]);
    setAttemptIndex(0);
    setHasError(false);
    console.log(`[ImageDebug] Initial load for ${src}, trying: ${strategies[0]}`);
  }, [src]);

  const handleError = () => {
    if (!src) return;
    
    const cleanFilename = src.trim().replace(/^\/+/, '').replace(/^images\//, '');
    const strategies = [
      `images/${cleanFilename}`,
      `/images/${cleanFilename}`,
      `public/images/${cleanFilename}`,
      `/public/images/${cleanFilename}`
    ];

    const nextIndex = attemptIndex + 1;

    if (nextIndex < strategies.length) {
      // Try the next path strategy
      console.log(`[ImageDebug] Retrying image ${src}: ${strategies[nextIndex]}`);
      setImgSrc(strategies[nextIndex]);
      setAttemptIndex(nextIndex);
    } else if (!hasError) {
      // All local attempts failed, switch to placeholder
      console.error(`[ImageDebug] Failed to load image ${src} after all attempts. Paths tried: ${strategies.join(', ')}`);
      setImgSrc(`https://placehold.co/600x400?text=${encodeURIComponent(alt || 'Not Found')}`);
      setHasError(true);
    }
  };

  return (
    <img
      {...props}
      src={imgSrc}
      alt={alt}
      className={className}
      onError={handleError}
    />
  );
}