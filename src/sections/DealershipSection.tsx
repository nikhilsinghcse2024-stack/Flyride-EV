import React, { useRef, useState } from 'react';
import { Building2, CheckCircle2, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { buildWhatsAppUrl, trackEvent } from '../lib/analytics';

const BUSINESS_TYPES = [
  'Existing two-wheeler showroom',
  'Automotive spare parts / service centre',
  'Retail / distribution entrepreneur',
  'Other',
] as const;

export function DealershipSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [businessType, setBusinessType] = useState<string>(BUSINESS_TYPES[0]);
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [ack, setAck] = useState<{
    refId: string;
    summary: string;
    waUrl: string;
  } | null>(null);

  const lastSubmitRef = useRef(0);

  const validateTenDigit = (raw: string): string | null => {
    const digits = raw.replace(/\D/g, '');
    const ten = digits.startsWith('91') && digits.length === 12 ? digits.slice(2) : digits;
    return /^[6-9]\d{9}$/.test(ten) ? ten : null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (honeypot.trim() !== '') return;
    if (Date.now() - lastSubmitRef.current < 15000) {
      setError('Please wait a few seconds before submitting another enquiry.');
      return;
    }

    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }

    const cleanPhone = validateTenDigit(phone);
    if (!cleanPhone) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    if (city.trim().length < 2) {
      setError('Please enter your city.');
      return;
    }

    const refId = `FR-DL-${Math.floor(1000 + Math.random() * 9000)}`;
    lastSubmitRef.current = Date.now();
    setSubmitting(true);

    if (SITE_CONFIG.integrations.bookingWebhookUrl) {
      try {
        await fetch(SITE_CONFIG.integrations.bookingWebhookUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'dealership_enquiry',
            refId,
            name: name.trim(),
            phone: cleanPhone,
            city: city.trim(),
            businessType,
            message: message.trim(),
            createdAt: new Date().toISOString(),
          }),
        });
      } catch {
        // Webhook failure must never block confirmation UI
      }
    }

    setSubmitting(false);
    trackEvent('form_submit', { form: 'dealership_enquiry', city: city.trim() });

    const waUrl = buildWhatsAppUrl(
      SITE_CONFIG.contact.whatsappDigits,
      [
        `Hi Flyrides, I am submitting a Dealership Enquiry (${refId}).`,
        `Name: ${name.trim()}`,
        `Phone: +91 ${cleanPhone}`,
        `City: ${city.trim()}`,
        `Business Type: ${businessType}`,
        message.trim() ? `Message: ${message.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n')
    );

    setAck({
      refId,
      summary: `${city.trim()} · ${businessType}`,
      waUrl,
    });
  };

  return (
    <Section
      id="dealership"
      number="09"
      eyebrow="Dealership Enquiry"
      title="Interested in becoming a Flyrides dealer?"
      subtitle="Share your city and business background below to request dealer onboarding information directly from Flyrides Autotech Private Limited."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <Card className="lg:col-span-8">
          {ack ? (
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="w-6 h-6 text-[#C8F24A] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-mono text-[#C8F24A]">
                    Reference: {ack.refId}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-[#F4F6F3] mt-1">
                    Dealership enquiry logged
                  </h3>
                  <p className="text-sm text-[#8B94A0] mt-1">{ack.summary}</p>
                </div>
              </div>

              <p className="text-xs text-[#8B94A0] leading-relaxed">
                {SITE_CONFIG.contact.responsePromise} Terms are shared by the company
                after enquiry. You can also message our team on WhatsApp with reference{' '}
                {ack.refId}.
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href={ack.waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { source: 'dealership_ack' })}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#C8F24A] text-[#0A0C10] text-sm font-semibold hover:bg-[#d6f76e] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Send on WhatsApp</span>
                </a>
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => {
                    setAck(null);
                    setMessage('');
                  }}
                >
                  New enquiry
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <input
                type="text"
                tabIndex={-1}
                aria-hidden="true"
                className="hidden"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="dl-name" className="block text-xs text-[#8B94A0] mb-1.5">
                    Your name *
                  </label>
                  <input
                    id="dl-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] placeholder:text-[#8B94A0]/60 text-base sm:text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="dl-phone" className="block text-xs text-[#8B94A0] mb-1.5">
                    Mobile number (10 digits) *
                  </label>
                  <input
                    id="dl-phone"
                    type="tel"
                    inputMode="numeric"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="98765 43210"
                    className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] placeholder:text-[#8B94A0]/60 font-mono text-base sm:text-sm tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="dl-city" className="block text-xs text-[#8B94A0] mb-1.5">
                    City / District *
                  </label>
                  <input
                    id="dl-city"
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Agra, Mathura, Firozabad"
                    className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] placeholder:text-[#8B94A0]/60 text-base sm:text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="dl-type" className="block text-xs text-[#8B94A0] mb-1.5">
                    Business type
                  </label>
                  <select
                    id="dl-type"
                    value={businessType}
                    onChange={(e) => setBusinessType(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] text-base sm:text-sm"
                  >
                    {BUSINESS_TYPES.map((bt) => (
                      <option key={bt} value={bt}>
                        {bt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="dl-msg" className="block text-xs text-[#8B94A0] mb-1.5">
                  Message (optional)
                </label>
                <textarea
                  id="dl-msg"
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share showroom space availability or preferred region..."
                  className="w-full p-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] placeholder:text-[#8B94A0]/60 text-base sm:text-sm"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs text-amber-400 font-medium">
                  {error}
                </p>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={submitting}
                  className="w-full sm:w-auto"
                >
                  {submitting ? 'Submitting...' : 'Submit Dealer Enquiry'}
                </Button>
                <p className="text-xs text-[#8B94A0]">
                  {SITE_CONFIG.contact.responsePromise}
                </p>
              </div>
            </form>
          )}
        </Card>

        <Card className="lg:col-span-4 space-y-4">
          <div className="w-10 h-10 rounded-2xl bg-[#0A0C10] border border-white/10 flex items-center justify-center">
            <Building2 className="w-4 h-4 text-[#C8F24A]" aria-hidden="true" />
          </div>
          <h3 className="font-display text-lg font-semibold text-[#F4F6F3]">
            Dealer Information
          </h3>
          <p className="text-sm text-[#8B94A0] leading-relaxed">
            Terms are shared by the company after enquiry.
          </p>
          <div className="pt-4 border-t border-white/[0.08] space-y-2 text-xs text-[#8B94A0]">
            <p className="font-medium text-[#F4F6F3]">Direct Company Contacts</p>
            <div className="font-mono tabular-nums space-y-1">
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="block text-[#C8F24A] hover:underline"
              >
                {SITE_CONFIG.contact.phoneDisplay}
              </a>
              <a
                href={SITE_CONFIG.contact.secondaryPhoneHref}
                className="block hover:text-[#F4F6F3]"
              >
                {SITE_CONFIG.contact.secondaryPhoneDisplay}
              </a>
            </div>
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
        </Card>
      </div>
    </Section>
  );
}
