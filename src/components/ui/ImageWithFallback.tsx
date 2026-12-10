import React, { useEffect, useState } from 'react';
import { Zap } from 'lucide-react';
import type { ImageAsset } from '../../types';

interface ImageWithFallbackProps {
  image: ImageAsset;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  fallbackLabel?: string;
  renderFallback?: () => React.ReactNode;
}

/**
 * Loads `image.local` first, then falls back to `image.remote` on error,
 * and finally renders a clean shimmer/SVG fallback if both fail.
 */
export function ImageWithFallback({
  image,
  className = '',
  imgClassName = 'w-full h-full object-contain',
  priority = false,
  fallbackLabel,
  renderFallback,
}: ImageWithFallbackProps) {
  const [stage, setStage] = useState<'local' | 'remote' | 'failed'>('local');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setStage('local');
    setLoaded(false);
  }, [image.local, image.remote]);

  const activeSrc = stage === 'local' ? image.local : image.remote;

  if (stage === 'failed') {
    if (renderFallback) {
      return <>{renderFallback()}</>;
    }
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center gap-2.5 p-4 text-center bg-[#12161C] ${className}`}
      >
        <div className="w-11 h-11 rounded-full bg-[#1B2028] border border-white/10 flex items-center justify-center">
          <Zap className="w-5 h-5 text-[#C8F24A]" aria-hidden="true" />
        </div>
        {fallbackLabel && (
          <p className="font-display font-medium text-xs text-[#F4F6F3]">
            {fallbackLabel}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full ${className}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden pointer-events-none"
        >
          <div className="studio-shimmer w-1/2 h-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        </div>
      )}
      <img
        src={activeSrc}
        alt={image.alt}
        loading={priority ? 'eager' : 'lazy'}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (stage === 'local' && image.remote) {
            setStage('remote');
          } else {
            setStage('failed');
          }
        }}
        className={`${imgClassName} transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
