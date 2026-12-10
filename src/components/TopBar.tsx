import React, { useEffect, useState } from 'react';
import { Clock, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { getShowroomStatus } from '../lib/hours';
import { trackEvent } from '../lib/analytics';

export function TopBar() {
  const [status, setStatus] = useState(() => getShowroomStatus());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStatus(getShowroomStatus());
    }, 60000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div
      id="top"
      className="relative z-30 w-full bg-[#0A0C10] border-b border-white/[0.06] text-xs text-[#8B94A0]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={SITE_CONFIG.contact.phoneHref}
            onClick={() => trackEvent('cta_click', { target: 'topbar_call' })}
            className="inline-flex items-center gap-1.5 text-[#F4F6F3] hover:text-[#C8F24A] transition-colors whitespace-nowrap shrink-0 tabular-nums"
          >
            <Phone className="w-3.5 h-3.5 text-[#C8F24A]" aria-hidden="true" />
            <span>{SITE_CONFIG.contact.phoneDisplay}</span>
          </a>
          <span className="hidden md:inline text-white/20" aria-hidden="true">
            /
          </span>
          <a
            href={SITE_CONFIG.contact.secondaryPhoneHref}
            onClick={() => trackEvent('cta_click', { target: 'topbar_call_secondary' })}
            className="hidden md:inline-flex items-center text-[#8B94A0] hover:text-[#C8F24A] transition-colors whitespace-nowrap shrink-0 tabular-nums"
          >
            {SITE_CONFIG.contact.secondaryPhoneDisplay}
          </a>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 truncate">
          <span className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap">
            <Clock className="w-3.5 h-3.5 text-[#8B94A0]" aria-hidden="true" />
            <span>{status.todayHours}</span>
          </span>
          <span className="hidden sm:inline text-white/20" aria-hidden="true">
            ·
          </span>
          <span
            className={`font-medium whitespace-nowrap ${
              status.isOpen ? 'text-[#C8F24A]' : 'text-[#F4F6F3]'
            }`}
          >
            {status.label}
          </span>
        </div>
      </div>
    </div>
  );
}
