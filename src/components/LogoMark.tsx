import React from 'react';
import { BRAND_ASSETS, SITE_CONFIG } from '../data/site';
import { ImageWithFallback } from './ui/ImageWithFallback';

interface LogoMarkProps {
  showWordmarkDesktop?: boolean;
  onClick?: () => void;
}

export function LogoMark({ showWordmarkDesktop = false, onClick }: LogoMarkProps) {
  return (
    <a
      href="#top"
      onClick={onClick}
      aria-label={`${SITE_CONFIG.brandName} home`}
      className="inline-flex items-center gap-2 sm:gap-3 whitespace-nowrap shrink-0 group"
    >
      {/* Pearl-coloured pill preserves contrast for the crimson/silver Flyrides shield */}
      <span className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#F4F6F3] border border-white/25 shadow-[0_2px_10px_rgba(0,0,0,0.28)] group-hover:border-[#C8F24A] transition-colors flex items-center justify-center overflow-hidden shrink-0 p-1.5">
        <ImageWithFallback
          image={BRAND_ASSETS.logoDarkBg}
          priority
          imgClassName="w-full h-full object-contain"
          renderFallback={() => (
            <svg
              viewBox="0 0 40 40"
              className="w-6 h-6"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="20"
                cy="20"
                r="16.5"
                stroke="#0A0C10"
                strokeWidth="2"
              />
              <path
                d="M22 10L13 21.5h6.5L18 30l9-11.5h-6.5L22 10z"
                fill="#0A0C10"
              />
            </svg>
          )}
        />
      </span>
      {showWordmarkDesktop && (
        <span className="inline-block font-display font-semibold text-xs sm:text-base tracking-wider uppercase text-[#F4F6F3] whitespace-nowrap shrink-0">
          FLYRIDES
        </span>
      )}
    </a>
  );
}
