import React from 'react';

interface SectionProps {
  id: string;
  number?: string;
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  surface?: 'dark' | 'light';
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function Section({
  id,
  number,
  eyebrow,
  title,
  subtitle,
  surface = 'dark',
  action,
  children,
  className = '',
}: SectionProps) {
  const isLight = surface === 'light';

  return (
    <section
      id={id}
      className={`relative py-14 sm:py-24 px-4 sm:px-6 lg:px-8 border-t ${
        isLight
          ? 'bg-[#F4F6F3] text-[#0A0C10] border-black/10'
          : 'bg-[#0A0C10] text-[#F4F6F3] border-white/[0.06]'
      } ${className}`}
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-14">
          <div className="max-w-2xl">
            <div
              className={`flex items-center gap-2.5 text-xs sm:text-sm font-medium tracking-wide mb-2.5 sm:mb-3 ${
                isLight ? 'text-[#0A0C10]/65' : 'text-[#8B94A0]'
              }`}
            >
              {number && (
                <span
                  className={`font-mono tabular-nums ${
                    isLight ? 'text-[#0A0C10]' : 'text-[#C8F24A]'
                  }`}
                >
                  {number}
                </span>
              )}
              {number && <span aria-hidden="true">·</span>}
              <span>{eyebrow}</span>
            </div>
            <h2
              className="font-display font-semibold tracking-tight text-2xl sm:text-4xl lg:text-[2.75rem] leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              {title}
            </h2>
            {subtitle && (
              <p
                className={`mt-3 sm:mt-4 text-sm sm:text-base leading-relaxed ${
                  isLight ? 'text-[#0A0C10]/75' : 'text-[#8B94A0]'
                }`}
              >
                {subtitle}
              </p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
        {children}
      </div>
    </section>
  );
}
