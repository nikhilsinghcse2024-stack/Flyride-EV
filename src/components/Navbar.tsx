import React, { useEffect, useState } from 'react';
import { Menu, X, Phone, MessageCircle, MapPin } from 'lucide-react';
import { LogoMark } from './LogoMark';
import { Button } from './ui/Button';
import { SITE_CONFIG } from '../data/site';
import { buildWhatsAppUrl, trackEvent } from '../lib/analytics';

interface NavbarProps {
  onOpenTestRide: () => void;
}

const NAV_LINKS = [
  { label: 'Models', href: '#models' },
  { label: 'Tools', href: '#tools' },
  { label: 'Play', href: '#play' },
  { label: 'Service', href: '#service' },
  { label: 'Visit', href: '#visit' },
];

export function Navbar({ onOpenTestRide }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="sticky top-2 sm:top-3 z-40 px-3 sm:px-6 lg:px-8 pointer-events-none">
        <div className="max-w-[1200px] mx-auto pointer-events-auto">
          <div className="h-14 sm:h-16 px-2.5 sm:px-5 rounded-full bg-[#12161C]/80 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)] flex items-center justify-between gap-2 sm:gap-8">
            {/* Zone 1: Brand mark (44px Pearl pill on mobile; pill + Flyrides on desktop) */}
            <LogoMark showWordmarkDesktop />

            {/* Zone 2: Desktop single-line nav links */}
            <nav
              aria-label="Primary"
              className="hidden md:flex items-center gap-7 text-sm font-medium text-[#8B94A0]"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-[#F4F6F3] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#C8F24A]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Zone 3: Single Primary Action (+ mobile menu trigger) */}
            <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
              <Button
                variant="primary"
                size="sm"
                magnetic
                onClick={() => {
                  trackEvent('cta_click', { target: 'navbar_test_ride' });
                  onOpenTestRide();
                }}
                className="!px-3.5 sm:!px-5 !text-xs sm:!text-sm"
              >
                Book Test Ride
              </Button>

              <button
                type="button"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#1B2028]/90 border border-white/10 text-[#F4F6F3] hover:border-[#C8F24A]/50 transition-colors shrink-0 cursor-pointer"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Menu className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-screen mobile navigation overlay */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 bg-[#0A0C10]/95 backdrop-blur-2xl flex flex-col justify-between p-6 md:hidden"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <LogoMark onClick={() => setMobileMenuOpen(false)} />
              <span className="font-display font-semibold text-base text-[#F4F6F3]">
                {SITE_CONFIG.brandName}
              </span>
            </div>
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#1B2028] border border-white/10 text-[#F4F6F3] cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile links" className="flex flex-col gap-3 my-auto py-8">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="flex items-baseline justify-between py-3 border-b border-white/[0.08] font-display text-2xl font-semibold text-[#F4F6F3] hover:text-[#C8F24A] transition-colors"
              >
                <span>{link.label}</span>
                <span className="font-mono text-xs text-[#8B94A0] tabular-nums">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="space-y-4">
            <div className="text-xs text-[#8B94A0] flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#C8F24A] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{SITE_CONFIG.address.display}</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={SITE_CONFIG.contact.phoneHref}
                onClick={() => trackEvent('cta_click', { target: 'mobile_menu_call' })}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] rounded-full bg-[#1B2028] border border-white/10 text-sm font-medium text-[#F4F6F3]"
              >
                <Phone className="w-4 h-4 text-[#C8F24A]" aria-hidden="true" />
                <span>Call</span>
              </a>
              <a
                href={buildWhatsAppUrl(
                  SITE_CONFIG.contact.whatsappDigits,
                  'Hi Flyrides, I would like to know more about electric scooters at your Kamla Nagar, Agra showroom.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { source: 'mobile_menu' })}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] rounded-full bg-[#C8F24A] text-sm font-medium text-[#0A0C10]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
