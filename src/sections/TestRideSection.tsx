import React from 'react';
import { Calendar, Clock, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { TestRideForm, type BookingTabMode } from '../components/TestRideForm';

interface TestRideSectionProps {
  selectedMode?: BookingTabMode;
  selectedModelId?: string;
  selectedColorId?: string;
  selectedVariantId?: string;
}

export function TestRideSection({
  selectedMode = 'test-ride',
  selectedModelId,
  selectedColorId,
  selectedVariantId,
}: TestRideSectionProps) {
  return (
    <Section
      id="test-ride"
      number="05"
      eyebrow="Test Ride & Reserve"
      title={
        <>
          Feel the throttle on{' '}
          <span className="text-[#C8F24A]">Agra streets.</span>
        </>
      }
      subtitle="Book a Monday-to-Saturday test ride (10:00 AM – 7:00 PM) or submit a zero-payment Reserve enquiry for your chosen colour and battery pack."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <Card className="lg:col-span-8">
          <TestRideForm
            initialMode={selectedMode}
            initialModelId={selectedModelId}
            initialColorId={selectedColorId}
            initialVariantId={selectedVariantId}
          />
        </Card>

        <Card className="lg:col-span-4 space-y-6">
          <div>
            <h3 className="font-display text-lg font-semibold text-[#F4F6F3]">
              Showroom Visit Notes
            </h3>
            <p className="mt-1 text-xs text-[#8B94A0] leading-relaxed">
              Test rides start from our Kamla Nagar showroom. Our team will walk you
              through controls, Lead-Acid vs Li-Ion charging, and realistic range
              expectations.
            </p>
            <p className="mt-2.5 text-xs font-medium text-[#C8F24A]">
              {SITE_CONFIG.contact.responsePromise}
            </p>
          </div>

          <div className="space-y-4 text-sm border-t border-white/[0.08] pt-5">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#C8F24A] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <p className="font-medium text-[#F4F6F3]">Address</p>
                <p className="text-xs text-[#8B94A0] mt-0.5 leading-relaxed">
                  {SITE_CONFIG.address.display}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-[#C8F24A] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <p className="font-medium text-[#F4F6F3]">Showroom Hours</p>
                <p className="text-xs text-[#8B94A0] mt-0.5">
                  {SITE_CONFIG.hoursSummary}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#C8F24A] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <p className="font-medium text-[#F4F6F3]">Showroom Phones</p>
                <div className="text-xs font-mono tabular-nums mt-0.5 space-y-0.5">
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="block text-[#C8F24A] hover:underline"
                  >
                    {SITE_CONFIG.contact.phoneDisplay} (Call / WhatsApp)
                  </a>
                  <a
                    href={SITE_CONFIG.contact.secondaryPhoneHref}
                    className="block text-[#8B94A0] hover:text-[#F4F6F3]"
                  >
                    {SITE_CONFIG.contact.secondaryPhoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar className="w-4 h-4 text-[#C8F24A] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <p className="font-medium text-[#F4F6F3]">What to carry</p>
                <p className="text-xs text-[#8B94A0] mt-0.5 leading-relaxed">
                  Valid driving licence &amp; helmet (confirm model-specific rules with
                  the showroom).
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </Section>
  );
}
