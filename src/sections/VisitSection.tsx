import React from 'react';
import { Car, Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { trackEvent } from '../lib/analytics';

export function VisitSection() {
  return (
    <Section
      id="visit"
      number="11"
      eyebrow="Visit the Showroom"
      title="Kamla Nagar, Bye Pass Road, Agra."
      subtitle="Drop in for a test ride, inspect Eric, Scout, Stork, and Myna in person, or speak with our service desk Monday to Saturday."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Map Embed */}
        <div className="lg:col-span-7 rounded-2xl sm:rounded-3xl overflow-hidden bg-[#12161C] border border-[#1B2028] min-h-[260px] sm:min-h-[340px] flex flex-col">
          <iframe
            title="Flyrides Kamla Nagar Agra location map"
            src={SITE_CONFIG.address.mapsEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full min-h-[260px] sm:min-h-[340px] border-0 flex-1 grayscale contrast-110 opacity-90"
          />
          <div className="p-4 sm:p-5 bg-[#12161C] border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-[#8B94A0]">
              {SITE_CONFIG.address.fullGoogleListed}
            </span>
            <a
              href={SITE_CONFIG.address.mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('cta_click', { target: 'get_directions' })}
              className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-full bg-[#C8F24A] text-[#0A0C10] text-xs font-semibold hover:bg-[#d6f76e] transition-colors whitespace-nowrap"
            >
              <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>

        {/* Details & Hours Table */}
        <Card className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#C8F24A] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <h3 className="font-display text-base font-semibold text-[#F4F6F3]">
                  Showroom Address
                </h3>
                <p className="text-sm text-[#8B94A0] mt-1 leading-relaxed">
                  {SITE_CONFIG.address.display}
                </p>
                <p className="text-xs text-[#8B94A0]/80 mt-0.5 leading-relaxed">
                  Google Maps listing: {SITE_CONFIG.address.fullGoogleListed}
                </p>
                <p className="text-xs text-[#8B94A0]/80 mt-1">
                  Landmark: {SITE_CONFIG.address.landmarkConfirm}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#C8F24A] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <h3 className="font-display text-base font-semibold text-[#F4F6F3]">
                  Call Showroom
                </h3>
                <div className="mt-1 space-y-0.5 font-mono tabular-nums">
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    onClick={() => trackEvent('cta_click', { target: 'visit_call' })}
                    className="block text-base font-semibold text-[#C8F24A] hover:underline"
                  >
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                  <a
                    href={SITE_CONFIG.contact.secondaryPhoneHref}
                    onClick={() =>
                      trackEvent('cta_click', { target: 'visit_call_secondary' })
                    }
                    className="block text-sm text-[#F4F6F3] hover:text-[#C8F24A]"
                  >
                    {SITE_CONFIG.contact.secondaryPhoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#C8F24A] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <h3 className="font-display text-base font-semibold text-[#F4F6F3]">
                  Email
                </h3>
                <div className="mt-1 space-y-0.5 text-xs">
                  {SITE_CONFIG.contact.emails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="block text-[#3E8CFF] hover:underline"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Car className="w-4 h-4 text-[#C8F24A] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <h3 className="font-display text-base font-semibold text-[#F4F6F3]">
                  Parking
                </h3>
                <p className="text-xs text-[#8B94A0] mt-1">
                  {SITE_CONFIG.address.parkingConfirm}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-white/[0.08]">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#F4F6F3] mb-3">
              <Clock className="w-4 h-4 text-[#C8F24A]" aria-hidden="true" />
              <span>Opening Hours</span>
            </div>
            <dl className="space-y-1.5 text-xs">
              {SITE_CONFIG.hoursSchedule.map((row) => (
                <div
                  key={row.day}
                  className="flex justify-between py-1 border-b border-white/[0.04] last:border-0"
                >
                  <dt className="text-[#8B94A0]">{row.day}</dt>
                  <dd
                    className={`font-mono tabular-nums ${
                      row.openHour === null ? 'text-[#8B94A0]' : 'text-[#F4F6F3]'
                    }`}
                  >
                    {row.display}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Card>
      </div>
    </Section>
  );
}
