import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import type { ImageAsset } from '../../types';
import { ImageWithFallback } from './ImageWithFallback';

interface ImagePlaceholderProps {
  image: ImageAsset;
  modelName: string;
  colorName: string;
  accentHex?: string;
  bodyHex?: string;
  enable360?: boolean;
  aspectClass?: string;
  priority?: boolean;
}

export function ImagePlaceholder({
  image,
  modelName,
  colorName,
  accentHex = '#C8F24A',
  bodyHex = '#F4F6F3',
  enable360 = false,
  aspectClass = 'aspect-[4/3]',
  priority = false,
}: ImagePlaceholderProps) {
  const [viewer360Active, setViewer360Active] = useState(false);
  const [angle, setAngle] = useState(32);
  const draggingRef = useRef(false);
  const lastXRef = useRef(0);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!viewer360Active) return;
    draggingRef.current = true;
    lastXRef.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!viewer360Active || !draggingRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    setAngle((prev) => (prev + dx * 0.9 + 360) % 360);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  const rad = (angle * Math.PI) / 180;
  const scaleX = Math.cos(rad);
  const tiltSkew = Math.sin(rad) * 4;

  return (
    <div
      className={`relative w-full ${aspectClass} rounded-2xl overflow-hidden border border-white/[0.08] select-none ${
        viewer360Active
          ? 'bg-gradient-to-b from-[#161B23] to-[#0A0C10]'
          : 'bg-white'
      }`}
    >
      {viewer360Active ? (
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          role="slider"
          aria-label={`Interactive 360 degree silhouette view for ${modelName}. Drag left or right to rotate.`}
          aria-valuemin={0}
          aria-valuemax={359}
          aria-valuenow={Math.round(angle)}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') setAngle((a) => (a + 18) % 360);
            if (e.key === 'ArrowLeft') setAngle((a) => (a - 18 + 360) % 360);
          }}
          className="relative w-full h-full flex flex-col items-center justify-center cursor-grab active:cursor-grabbing touch-pan-y"
        >
          <svg
            viewBox="0 0 360 220"
            className="w-4/5 max-w-[300px] drop-shadow-[0_18px_24px_rgba(0,0,0,0.65)] transition-transform duration-75"
            style={{
              transform: `scaleX(${Math.abs(scaleX) < 0.28 ? (scaleX >= 0 ? 0.28 : -0.28) : scaleX}) skewY(${tiltSkew}deg)`,
            }}
            aria-hidden="true"
          >
            <ellipse cx="180" cy="192" rx="115" ry="12" fill={accentHex} opacity="0.16" />
            <circle cx="95" cy="154" r="32" fill="#0E1117" stroke="#8B94A0" strokeWidth="5" />
            <circle cx="95" cy="154" r="14" fill="none" stroke={accentHex} strokeWidth="2.5" />
            <circle cx="268" cy="154" r="32" fill="#0E1117" stroke="#8B94A0" strokeWidth="5" />
            <circle cx="268" cy="154" r="14" fill="none" stroke={accentHex} strokeWidth="2.5" />
            <path
              d="M95 148 L152 148 L215 148 L244 82 L222 76 L202 128 L128 128 L92 106 Z"
              fill={bodyHex}
              stroke="#1B2028"
              strokeWidth="2"
            />
            <path
              d="M86 106 C108 98, 152 98, 166 112 L152 124 L92 122 Z"
              fill="#1B2028"
            />
            <path d="M236 52 L254 54 L264 132 L242 132 Z" fill={bodyHex} />
            <rect x="249" y="72" width="12" height="18" rx="4" fill={accentHex} />
            <path d="M224 46 L252 48 L244 58 L220 56 Z" fill="#8B94A0" />
            <line
              x1="250"
              y1="108"
              x2="268"
              y2="154"
              stroke="#CBD5E1"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </svg>

          <div className="mt-2 flex items-center gap-2 text-xs font-mono tabular-nums text-[#8B94A0]">
            <MoveHorizontal className="w-3.5 h-3.5 text-[#C8F24A]" aria-hidden="true" />
            <span>Interactive Rig · {Math.round(angle)}°</span>
          </div>
        </div>
      ) : (
        <div className="relative w-full h-full p-3 pb-10 flex items-center justify-center bg-gradient-to-b from-white via-[#FAFBF9] to-[#EFF2EC]">
          <ImageWithFallback
            image={image}
            priority={priority}
            fallbackLabel={modelName}
            imgClassName="w-full h-full object-contain object-center transition-transform duration-500"
          />
        </div>
      )}

      {/* Subtle architectural plinth rail at bottom */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0A0C10]/60 via-[#0A0C10]/15 to-transparent pointer-events-none"
      />

      {/* Selected colour label + optional 360 toggle */}
      <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-3 sm:left-3 sm:right-3 flex items-center justify-between gap-2 pointer-events-none">
        <div className="min-w-0 flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] text-[#F4F6F3] bg-[#0A0C10]/85 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/15">
          <span
            className="w-2.5 h-2.5 rounded-full border border-white/40 shrink-0"
            style={{ backgroundColor: bodyHex }}
            aria-hidden="true"
          />
          <span className="truncate">{colorName}</span>
        </div>

        {enable360 && (
          <button
            type="button"
            onClick={() => setViewer360Active((v) => !v)}
            className="pointer-events-auto min-h-[32px] px-2.5 sm:px-3 py-1 rounded-full text-[11px] font-medium bg-[#0A0C10]/85 text-[#F4F6F3] border border-white/15 hover:border-[#C8F24A] hover:text-[#C8F24A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {viewer360Active ? 'Studio Photo' : '360° Rig'}
          </button>
        )}
      </div>
    </div>
  );
}
