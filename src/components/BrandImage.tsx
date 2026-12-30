import React, { useState } from 'react';
import { Coffee } from 'lucide-react';

interface BrandImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackVariant?: 'light' | 'dark' | 'emblem';
  loading?: 'eager' | 'lazy';
}

export const BrandImage: React.FC<BrandImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackVariant = 'light',
  loading = 'eager',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    if (fallbackVariant === 'emblem') {
      return (
        <span
          className={`inline-flex items-center gap-2 font-display text-title-lg tracking-tight ${
            className.includes('h-10') ? 'text-base' : 'text-lg'
          } text-light-on-surface`}
          aria-label={alt}
        >
          <Coffee className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap">Wayan Bean</span>
        </span>
      );
    }

    const isDark = fallbackVariant === 'dark';
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 p-4 text-center ${
          isDark
            ? 'bg-gradient-to-br from-dark-surface-container to-dark-surface text-dark-on-surface-variant'
            : 'bg-gradient-to-br from-light-surface-container-low to-light-surface-container-high text-light-on-surface-variant'
        } ${className}`}
      >
        <Coffee className="w-7 h-7 text-accent/80" aria-hidden="true" />
        {fallbackLabel && (
          <span className="font-body text-body-sm">{fallbackLabel}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
