import React, { useEffect, useRef, useState } from 'react';
import { CalendarCheck, CheckCircle2, MessageCircle, ShieldAlert } from 'lucide-react';
import { SCOOTER_MODELS, SITE_CONFIG } from '../data/site';
import { getTodayIsoDate, isSundayDateString } from '../lib/hours';
import { buildWhatsAppUrl, trackEvent } from '../lib/analytics';
import { Button } from './ui/Button';

export type BookingTabMode = 'test-ride' | 'reserve';

interface TestRideFormProps {
  initialMode?: BookingTabMode;
  initialModelId?: string;
  initialColorId?: string;
  initialVariantId?: string;
  compact?: boolean;
}

const RATE_LIMIT_MS = 20000;

export function TestRideForm({
  initialMode = 'test-ride',
  initialModelId,
  initialColorId,
  initialVariantId,
  compact = false,
}: TestRideFormProps) {
  const [mode, setMode] = useState<BookingTabMode>(initialMode);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [modelId, setModelId] = useState(
    initialModelId || SCOOTER_MODELS[0]?.id || 'eric'
  );
  const activeModel =
    SCOOTER_MODELS.find((m) => m.id === modelId) ?? SCOOTER_MODELS[0];

  const [colorId, setColorId] = useState(
    initialColorId || activeModel.colors[0]?.id || 'teal'
  );
  const [variantId, setVariantId] = useState(
    initialVariantId || activeModel.variants[1]?.id || activeModel.variants[0].id
  );
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState<string>(SITE_CONFIG.timeSlots[0]);
  const [hasLicence, setHasLicence] = useState(false);
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<{
    mode: BookingTabMode;
    refId: string;
    waUrl: string;
    summary: string;
  } | null>(null);

  const lastSubmitRef = useRef<number>(0);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    if (initialModelId) {
      setModelId(initialModelId);
    }
  }, [initialModelId]);

  // Sync valid colour and battery variant when model or incoming props change
  useEffect(() => {
    const model = SCOOTER_MODELS.find((m) => m.id === modelId) ?? SCOOTER_MODELS[0];
    if (initialColorId && model.colors.some((c) => c.id === initialColorId)) {
      setColorId(initialColorId);
    } else if (!model.colors.some((c) => c.id === colorId)) {
      setColorId(model.colors[0]?.id ?? '');
    }

    if (initialVariantId && model.variants.some((v) => v.id === initialVariantId)) {
      setVariantId(initialVariantId);
    } else if (!model.variants.some((v) => v.id === variantId)) {
      setVariantId(model.variants[1]?.id ?? model.variants[0].id);
    }
  }, [modelId, initialColorId, initialVariantId, colorId, variantId]);

  const todayIso = getTodayIsoDate();

  const validatePhone = (raw: string): string | null => {
    const digits = raw.replace(/\D/g, '');
    const tenDigit =
      digits.startsWith('91') && digits.length === 12 ? digits.slice(2) : digits;
    if (!/^[6-9]\d{9}$/.test(tenDigit)) {
      return null;
    }
    return tenDigit;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (honeypot.trim() !== '') {
      setConfirmation({
        mode,
        refId: mode === 'reserve' ? 'FR-RS-0000' : 'FR-TR-0000',
        waUrl: buildWhatsAppUrl(SITE_CONFIG.contact.whatsappDigits, 'Hello Flyrides'),
        summary: 'Submitted',
      });
      return;
    }

    const now = Date.now();
    if (now - lastSubmitRef.current < RATE_LIMIT_MS) {
      setError('Please wait a few seconds before submitting another request.');
      return;
    }

    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }

    const validPhone = validatePhone(phone);
    if (!validPhone) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    if (!date) {
      setError('Please select a preferred date.');
      return;
    }

    if (date < todayIso) {
      setError('Please select today or a future date.');
      return;
    }

    if (isSundayDateString(date)) {
      setError('The showroom is closed on Sundays. Please pick Monday to Saturday.');
      return;
    }

    if (mode === 'test-ride' && !hasLicence) {
      setError('Please confirm the driving licence acknowledgement checkbox.');
      return;
    }

    const chosenColor =
      activeModel.colors.find((c) => c.id === colorId) ?? activeModel.colors[0];
    const chosenVariant =
      activeModel.variants.find((v) => v.id === variantId) ?? activeModel.variants[0];

    const isReserve = mode === 'reserve';
    const refId = `${isReserve ? 'FR-RS' : 'FR-TR'}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    const waText = isReserve
      ? [
          `Hi Flyrides, I'd like to submit a Reserve Scooter enquiry (${refId}).`,
          `Enquiry only — no online payment.`,
          `Name: ${name.trim()}`,
          `Phone: +91 ${validPhone}`,
          `Model: ${activeModel.name}`,
          `Colour: ${chosenColor.name}`,
          `Battery Option: ${chosenVariant.label} (${chosenVariant.priceDisplay})`,
          `Preferred Date: ${date}`,
          message.trim() ? `Note: ${message.trim()}` : '',
        ]
          .filter(Boolean)
          .join('\n')
      : [
          `Hi Flyrides, I'd like to book a Test Ride (${refId}).`,
          `Name: ${name.trim()}`,
          `Phone: +91 ${validPhone}`,
          `Model: ${activeModel.name}`,
          `Date: ${date}`,
          `Slot: ${timeSlot}`,
          `Valid licence checked: Yes`,
          message.trim() ? `Note: ${message.trim()}` : '',
        ]
          .filter(Boolean)
          .join('\n');

    const waUrl = buildWhatsAppUrl(SITE_CONFIG.contact.whatsappDigits, waText);

    try {
      const a = document.createElement('a');
      a.href = waUrl;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.click();
    } catch {
      // Confirmation panel still exposes the WhatsApp link
    }

    setSubmitting(true);
    lastSubmitRef.current = now;

    if (SITE_CONFIG.integrations.bookingWebhookUrl) {
      try {
        await fetch(SITE_CONFIG.integrations.bookingWebhookUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: isReserve ? 'reserve_scooter' : 'test_ride',
            refId,
            name: name.trim(),
            phone: validPhone,
            model: activeModel.name,
            color: isReserve ? chosenColor.name : undefined,
            batteryVariant: isReserve ? chosenVariant.label : undefined,
            date,
            timeSlot: isReserve ? undefined : timeSlot,
            hasLicence: isReserve ? undefined : hasLicence,
            message: message.trim(),
            createdAt: new Date().toISOString(),
          }),
        });
      } catch {
        // Webhook failure must never block confirmation
      }
    }

    setSubmitting(false);
    trackEvent('form_submit', {
      form: isReserve ? 'reserve_scooter' : 'test_ride',
      model: activeModel.id,
    });
    setConfirmation({
      mode,
      refId,
      waUrl,
      summary: isReserve
        ? `${activeModel.name} · ${chosenColor.name} · ${chosenVariant.shortLabel} (${chosenVariant.priceDisplay}) · ${date}`
        : `${activeModel.name} · ${date} · ${timeSlot}`,
    });
  };

  if (confirmation) {
    return (
      <div className="rounded-2xl bg-[#0A0C10] border border-[#C8F24A]/40 p-6 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="w-6 h-6 text-[#C8F24A] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div>
            <p className="text-xs font-mono text-[#C8F24A]">
              Reference: {confirmation.refId}
            </p>
            <h4 className="font-display text-lg font-semibold text-[#F4F6F3] mt-1">
              {confirmation.mode === 'reserve'
                ? 'Scooter reservation enquiry recorded'
                : 'Test ride request recorded'}
            </h4>
            <p className="text-sm text-[#8B94A0] mt-1">{confirmation.summary}</p>
          </div>
        </div>

        <p className="text-xs text-[#8B94A0] leading-relaxed">
          {SITE_CONFIG.contact.responsePromise} If WhatsApp did not open automatically,
          tap below to send your reference directly to {SITE_CONFIG.contact.phoneDisplay}.{' '}
          {confirmation.mode === 'reserve'
            ? 'Enquiry only — no online payment or booking amount is collected.'
            : 'Please confirm licence requirements for your chosen variant with the showroom.'}
        </p>

        <div className="flex flex-wrap gap-3">
          <a
            href={confirmation.waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { source: `${confirmation.mode}_confirm` })}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#C8F24A] text-[#0A0C10] text-sm font-semibold hover:bg-[#d6f76e] transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Send on WhatsApp</span>
          </a>
          <Button
            variant="secondary"
            size="md"
            onClick={() => {
              setConfirmation(null);
              setMessage('');
            }}
          >
            New request
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* 2-Tab Mode Switcher */}
      <div
        role="tablist"
        aria-label="Booking or reservation type"
        className="inline-flex p-1 rounded-full bg-[#0A0C10] border border-white/10"
      >
        {[
          { id: 'test-ride', label: 'Book a Test Ride' },
          { id: 'reserve', label: 'Reserve a Scooter' },
        ].map((tabItem) => {
          const active = mode === tabItem.id;
          return (
            <button
              key={tabItem.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => {
                setMode(tabItem.id as BookingTabMode);
                setError('');
              }}
              className={`min-h-[38px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-[#C8F24A] text-[#0A0C10]'
                  : 'text-[#8B94A0] hover:text-[#F4F6F3]'
              }`}
            >
              {tabItem.label}
            </button>
          );
        })}
      </div>

      {mode === 'reserve' && (
        <div className="rounded-xl bg-[#0A0C10] border border-white/[0.08] p-3 text-xs text-[#8B94A0] flex items-start gap-2.5">
          <CalendarCheck className="w-4 h-4 text-[#C8F24A] shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            <strong className="text-[#F4F6F3]">Enquiry only</strong> — no online
            payment or booking amount is taken on this site. Our team confirms stock,
            battery option, and current price with you first.
          </span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Honeypot */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="tr-company">Company Website</label>
          <input
            id="tr-company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div className={`grid grid-cols-1 ${compact ? '' : 'sm:grid-cols-2'} gap-4`}>
          <div>
            <label htmlFor="tr-name" className="block text-xs text-[#8B94A0] mb-1.5">
              Full name *
            </label>
            <input
              id="tr-name"
              type="text"
              required
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] placeholder:text-[#8B94A0]/60 text-base sm:text-sm"
            />
          </div>

          <div>
            <label htmlFor="tr-phone" className="block text-xs text-[#8B94A0] mb-1.5">
              Mobile number (10 digits) *
            </label>
            <input
              id="tr-phone"
              type="tel"
              inputMode="numeric"
              required
              placeholder="98765 43210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] placeholder:text-[#8B94A0]/60 font-mono text-base sm:text-sm tabular-nums"
            />
          </div>
        </div>

        {mode === 'reserve' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="tr-model" className="block text-xs text-[#8B94A0] mb-1.5">
                Model *
              </label>
              <select
                id="tr-model"
                value={modelId}
                onChange={(e) => setModelId(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] text-base sm:text-sm"
              >
                {SCOOTER_MODELS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="tr-color" className="block text-xs text-[#8B94A0] mb-1.5">
                Preferred colour *
              </label>
              <select
                id="tr-color"
                value={colorId}
                onChange={(e) => setColorId(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] text-base sm:text-sm"
              >
                {activeModel.colors.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="tr-variant" className="block text-xs text-[#8B94A0] mb-1.5">
                Battery variant *
              </label>
              <select
                id="tr-variant"
                value={variantId}
                onChange={(e) => setVariantId(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] text-base sm:text-sm"
              >
                {activeModel.variants.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.label} — {v.priceDisplay}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="tr-date" className="block text-xs text-[#8B94A0] mb-1.5">
                Preferred date (Mon–Sat) *
              </label>
              <input
                id="tr-date"
                type="date"
                min={todayIso}
                required
                value={date}
                onChange={(e) => {
                  const val = e.target.value;
                  setDate(val);
                  if (isSundayDateString(val)) {
                    setError('Showroom is closed on Sundays. Please select Monday to Saturday.');
                  } else {
                    setError('');
                  }
                }}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] font-mono text-base sm:text-sm"
              />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="tr-model" className="block text-xs text-[#8B94A0] mb-1.5">
                Model *
              </label>
              <select
                id="tr-model"
                value={modelId}
                onChange={(e) => setModelId(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] text-base sm:text-sm"
              >
                {SCOOTER_MODELS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="tr-date" className="block text-xs text-[#8B94A0] mb-1.5">
                Preferred date (Mon–Sat) *
              </label>
              <input
                id="tr-date"
                type="date"
                min={todayIso}
                required
                value={date}
                onChange={(e) => {
                  const val = e.target.value;
                  setDate(val);
                  if (isSundayDateString(val)) {
                    setError('Showroom is closed on Sundays. Please select Monday to Saturday.');
                  } else {
                    setError('');
                  }
                }}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] font-mono text-base sm:text-sm"
              />
            </div>

            <div>
              <label htmlFor="tr-slot" className="block text-xs text-[#8B94A0] mb-1.5">
                Time slot (10 AM – 7 PM) *
              </label>
              <select
                id="tr-slot"
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] text-base sm:text-sm"
              >
                {SITE_CONFIG.timeSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        <div>
          <label htmlFor="tr-msg" className="block text-xs text-[#8B94A0] mb-1.5">
            Questions or notes (optional)
          </label>
          <textarea
            id="tr-msg"
            rows={2}
            placeholder={
              mode === 'reserve'
                ? 'Ask about Lead-Acid vs Li-Ion availability, colour stock, or showroom visit...'
                : 'Any specific colour, Lead-Acid vs Li-Ion question, or commute distance...'
            }
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full p-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] placeholder:text-[#8B94A0]/60 text-base sm:text-sm"
          />
        </div>

        {mode === 'test-ride' && (
          <label className="flex items-start gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={hasLicence}
              onChange={(e) => setHasLicence(e.target.checked)}
              className="mt-1 w-4 h-4 accent-[#C8F24A] rounded cursor-pointer shrink-0"
            />
            <span className="text-xs text-[#8B94A0] leading-relaxed">
              <strong className="text-[#F4F6F3] font-medium">
                I have a valid driving licence
              </strong>{' '}
              (please confirm current driving licence and registration rules for your
              chosen variant directly with the showroom).
            </span>
          </label>
        )}

        {error && (
          <p role="alert" className="text-xs text-amber-400 font-medium flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{error}</span>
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
            {submitting
              ? 'Submitting...'
              : mode === 'reserve'
                ? 'Submit Reserve Enquiry & Open WhatsApp'
                : 'Confirm Test Ride & Open WhatsApp'}
          </Button>
          <p className="text-xs text-[#8B94A0]">
            {SITE_CONFIG.contact.responsePromise}
          </p>
        </div>
      </form>
    </div>
  );
}
