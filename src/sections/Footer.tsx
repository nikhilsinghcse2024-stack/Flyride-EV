import React from 'react';
import { ExternalLink, Facebook, Instagram, Mail, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { buildWhatsAppUrl, trackEvent } from '../lib/analytics';

export function Footer() {
  const waUrl = buildWhatsAppUrl(
    SITE_CONFIG.contact.whatsappDigits,
    'Hi Flyrides, I have an enquiry from your website.'
  );

  return (
    <footer className="bg-[#0A0C10] border-t border-white/[0.08] pt-16 pb-24 md:pb-12 px-4 sm:px-6 lg:px-8 text-sm text-[#8B94A0]">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.08]">
          {/* Brand & Legal */}
          <div className="md:col-span-5 space-y-3">
            <div className="font-display text-2xl font-semibold text-[#F4F6F3] tracking-tight">
              {SITE_CONFIG.brandName}
            </div>
            <p className="text-xs text-[#8B94A0]">
              Legal entity: <span className="text-[#F4F6F3]">{SITE_CONFIG.legalName}</span>
            </p>
            <p className="text-xs leading-relaxed max-w-sm">
              {SITE_CONFIG.address.display}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Flyrides on WhatsApp"
                onClick={() => trackEvent('whatsapp_click', { source: 'footer' })}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#12161C] border border-white/10 hover:border-[#C8F24A]/60 text-[#F4F6F3] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#C8F24A]" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Flyrides Instagram"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#12161C] border border-white/10 hover:border-[#C8F24A]/60 text-[#F4F6F3] transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Flyrides Facebook"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#12161C] border border-white/10 hover:border-[#C8F24A]/60 text-[#F4F6F3] transition-colors"
              >
                <Facebook className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
            <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono tabular-nums">
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="inline-flex items-center gap-1.5 text-[#F4F6F3] hover:text-[#C8F24A]"
              >
                <Phone className="w-3.5 h-3.5 text-[#C8F24A]" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.phoneDisplay}</span>
              </a>
              <a
                href={SITE_CONFIG.contact.secondaryPhoneHref}
                className="inline-flex items-center gap-1.5 text-[#8B94A0] hover:text-[#F4F6F3]"
              >
                <Phone className="w-3.5 h-3.5 text-[#8B94A0]" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.secondaryPhoneDisplay}</span>
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
              {SITE_CONFIG.contact.emails.map((email) => (
                <a
                  key={email}
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-1.5 text-[#8B94A0] hover:text-[#C8F24A]"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{email}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-2.5">
            <h3 className="text-xs font-semibold text-[#F4F6F3] mb-3">Quick Links</h3>
            <ul className="space-y-2 text-xs">
              {[
                { label: 'About Flyrides', href: '#about' },
                { label: 'Models (Eric, Scout, Stork, Myna)', href: '#models' },
                { label: 'Compare Models', href: '#compare' },
                { label: 'Savings & Range Tools', href: '#tools' },
                { label: 'Play Zone', href: '#play' },
                { label: 'Test Ride & Reserve', href: '#test-ride' },
                { label: 'Service & Spares', href: '#service' },
                { label: 'Dealership Enquiry', href: '#dealership' },
                { label: 'Visit Showroom', href: '#visit' },
                { label: 'FAQ', href: '#faq' },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-[#F4F6F3] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours & Google Reviews */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold text-[#F4F6F3]">Showroom &amp; Service Hours</h3>
            <p className="text-xs">{SITE_CONFIG.hoursSummary}</p>
            <div className="pt-2">
              <a
                href={SITE_CONFIG.googleReviews.urlPlaceholder}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#8B94A0] hover:text-[#F4F6F3] transition-colors"
              >
                <span>
                  Reviews on Google ({SITE_CONFIG.googleReviews.rating} ·{' '}
                  {SITE_CONFIG.googleReviews.count} reviews)
                </span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#8B94A0]">
          <p>{SITE_CONFIG.priceDisclaimer}</p>
          <p className="shrink-0">
            © {new Date().getFullYear()} {SITE_CONFIG.legalName}
          </p>
        </div>
      </div>
    </footer>
  );
}
