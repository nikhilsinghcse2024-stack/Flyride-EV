import React from 'react';
import { CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { buildWhatsAppUrl, trackEvent } from '../lib/analytics';

interface MobileBottomBarProps {
  onOpenTestRide: () => void;
}

export function MobileBottomBar({ onOpenTestRide }: MobileBottomBarProps) {
  const waUrl = buildWhatsAppUrl(
    SITE_CONFIG.contact.whatsappDigits,
    'Hi Flyrides EV, I am interested in an electric scooter at your Kamla Nagar, Agra showroom.'
  );

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#12161C]/95 backdrop-blur-xl border-t border-white/10 px-2 py-1 pb-[max(0.25rem,env(safe-area-inset-bottom))]">
      <div className="grid grid-cols-3 gap-1.5 max-w-md mx-auto">
        <a
          href={SITE_CONFIG.contact.phoneHref}
          onClick={() => trackEvent('cta_click', { target: 'bottom_bar_call' })}
          className="inline-flex items-center justify-center gap-1.5 min-h-[40px] rounded-full text-xs font-medium text-[#F4F6F3] active:bg-white/10 transition-colors whitespace-nowrap"
        >
          <Phone className="w-3.5 h-3.5 text-[#C8F24A]" aria-hidden="true" />
          <span>Call</span>
        </a>

        <button
          type="button"
          onClick={() => {
            trackEvent('cta_click', { target: 'bottom_bar_test_ride' });
            onOpenTestRide();
          }}
          className="inline-flex items-center justify-center gap-1.5 min-h-[40px] rounded-full bg-[#C8F24A] text-[#0A0C10] text-xs font-semibold transition-transform active:scale-[0.98] whitespace-nowrap cursor-pointer"
        >
          <CalendarCheck className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Test Ride</span>
        </button>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('whatsapp_click', { source: 'bottom_bar' })}
          className="inline-flex items-center justify-center gap-1.5 min-h-[40px] rounded-full text-xs font-medium text-[#F4F6F3] active:bg-white/10 transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-3.5 h-3.5 text-[#C8F24A]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
