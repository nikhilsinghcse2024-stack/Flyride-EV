import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  surface?: 'dark' | 'light' | 'glass';
}

export function Card({
  children,
  className = '',
  surface = 'dark',
}: CardProps) {
  const styles: Record<NonNullable<CardProps['surface']>, string> = {
    dark: 'bg-[#12161C] border border-[#1B2028] text-[#F4F6F3]',
    glass:
      'bg-[#12161C]/75 backdrop-blur-xl border border-white/10 text-[#F4F6F3]',
    light: 'bg-white border border-black/10 text-[#0A0C10]',
  };

  return (
    <div className={`rounded-2xl sm:rounded-3xl p-4 sm:p-8 ${styles[surface]} ${className}`}>
      {children}
    </div>
  );
}
