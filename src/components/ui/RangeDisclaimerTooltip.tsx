import React, { useId, useState } from 'react';
import { Info } from 'lucide-react';
import { RANGE_DISCLAIMER } from '../../data/site';

interface RangeDisclaimerTooltipProps {
  className?: string;
  lightSurface?: boolean;
}

export function RangeDisclaimerTooltip({
  className = '',
  lightSurface = false,
}: RangeDisclaimerTooltipProps) {
  const [open, setOpen] = useState(false);
  const tooltipId = useId();

  return (
    <span className={`relative inline-flex items-center ${className}`}>
      <button
        type="button"
        aria-label="Range condition disclaimer"
        aria-describedby={open ? tooltipId : undefined}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        className={`inline-flex items-center justify-center w-6 h-6 rounded-full transition-colors cursor-pointer ${
          lightSurface
            ? 'text-[#0A0C10]/65 hover:text-[#0A0C10] hover:bg-black/5'
            : 'text-[#8B94A0] hover:text-[#C8F24A] hover:bg-white/5'
        }`}
      >
        <Info className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
      {open && (
        <span
          id={tooltipId}
          role="tooltip"
          className="fixed inset-x-4 bottom-16 sm:inset-auto sm:absolute sm:bottom-full sm:left-1/2 sm:-translate-x-1/2 sm:mb-2 sm:w-72 p-3.5 sm:p-3 rounded-2xl bg-[#1B2028] border border-white/15 text-[#F4F6F3] text-xs leading-relaxed shadow-2xl z-50 pointer-events-none"
        >
          {RANGE_DISCLAIMER}
        </span>
      )}
    </span>
  );
}
