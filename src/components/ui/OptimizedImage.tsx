import React from 'react';

export type DecorativeImageKey =
  | 'hero-workspace'
  | 'studio-laptops'
  | 'writing-desk'
  | 'ops-desk';

interface OptimizedImageProps {
  imageKey: DecorativeImageKey;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
}

export const OptimizedImage: React.FC<OptimizedImageProps> = ({
  imageKey,
  alt,
  width,
  height,
  priority = false,
  className = '',
}) => {
  return (
    <picture className="block w-full h-full">
      <source srcSet={`/images/${imageKey}.avif`} type="image/avif" />
      <source srcSet={`/images/${imageKey}.webp`} type="image/webp" />
      <img
        src={`/images/${imageKey}.webp`}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        className={`rounded-[10px] object-cover ${className}`}
      />
    </picture>
  );
};
