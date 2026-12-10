import React from 'react';
import { MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { buildWhatsAppUrl, trackEvent } from '../lib/analytics';

export function WhatsAppFloat() {
  const waUrl = buildWhatsAppUrl(
    SITE_CONFIG.contact.whatsappDigits,
    'Hi Flyrides EV, I would like to book a test ride or enquire about electric scooters in Agra.'
  );

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Flyrides EV on WhatsApp"
      onClick={() => trackEvent('whatsapp_click', { source: 'floating_button' })}
      className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 h-12 px-4 rounded-full bg-[#12161C]/90 backdrop-blur-xl border border-[#C8F24A]/40 text-[#F4F6F3] hover:border-[#C8F24A] hover:bg-[#1B2028] shadow-[0_8px_28px_rgba(0,0,0,0.45)] transition-all duration-200 whitespace-nowrap"
    >
      <MessageCircle className="w-4 h-4 text-[#C8F24A]" aria-hidden="true" />
      <span className="text-sm font-medium">WhatsApp Us</span>
    </a>
  );
}
