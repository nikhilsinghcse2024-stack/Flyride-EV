import React, { useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  magnetic?: boolean;
  children: React.ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  magnetic = false,
  className = '',
  children,
  onMouseMove,
  onMouseLeave,
  ...rest
}: ButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const { prefersReducedMotion, isLowPowerOrMobile } = useReducedMotion();

  const enableMagnetic = magnetic && !prefersReducedMotion && !isLowPowerOrMobile;

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (enableMagnetic && ref.current) {
      const rect = ref.current.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.14;
      setOffset({ x: dx, y: dy });
    }
    onMouseMove?.(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (enableMagnetic) {
      setOffset({ x: 0, y: 0 });
    }
    onMouseLeave?.(e);
  };

  const base =
    'inline-flex items-center justify-center gap-2 font-medium rounded-full transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none';

  const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
    primary:
      'bg-[#C8F24A] text-[#0A0C10] hover:bg-[#d6f76e] active:scale-[0.98] shadow-[0_0_24px_rgba(200,242,74,0.18)]',
    secondary:
      'bg-[#1B2028] text-[#F4F6F3] border border-white/10 hover:bg-[#232933] hover:border-white/20 active:scale-[0.98]',
    outline:
      'bg-transparent text-[#F4F6F3] border border-white/20 hover:border-[#C8F24A]/60 hover:text-[#C8F24A] active:scale-[0.98]',
    ghost: 'bg-transparent text-[#8B94A0] hover:text-[#F4F6F3] hover:bg-white/5',
    dark: 'bg-[#0A0C10] text-[#F4F6F3] hover:bg-[#1B2028] active:scale-[0.98]',
  };

  const sizes: Record<NonNullable<ButtonProps['size']>, string> = {
    sm: 'min-h-[40px] px-4 py-2 text-xs sm:text-sm',
    md: 'min-h-[44px] px-5 py-2.5 text-sm',
    lg: 'min-h-[48px] px-7 py-3 text-base',
  };

  return (
    <button
      ref={ref}
      type={rest.type ?? 'button'}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        enableMagnetic
          ? { transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }
          : undefined
      }
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
