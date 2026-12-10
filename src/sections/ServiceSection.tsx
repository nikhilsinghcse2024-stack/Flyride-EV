import React, { useRef, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  MessageCircle,
  Package,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import {
  SCOOTER_MODELS,
  SERVICE_ISSUES,
  SITE_CONFIG,
  WARRANTY_TEXT,
} from '../data/site';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { buildWhatsAppUrl, trackEvent } from '../lib/analytics';

type ServiceTab = 'service' | 'parts' | 'warranty';

interface AckState {
  refId: string;
  title: string;
  summary: string;
  waUrl: string;
}

export function ServiceSection() {
  const [tab, setTab] = useState<ServiceTab>('service');
  const [ack, setAck] = useState<AckState | null>(null);
  const [error, setError] = useState('');
  const lastSubmitRef = useRef(0);

  // Service booking state
  const [svcName, setSvcName] = useState('');
  const [svcPhone, setSvcPhone] = useState('');
  const [svcModel, setSvcModel] = useState(SCOOTER_MODELS[0]?.name ?? 'Eric');
  const [svcIssue, setSvcIssue] = useState<string>(SERVICE_ISSUES[0]);
  const [svcNotes, setSvcNotes] = useState('');
  const [svcHoney, setSvcHoney] = useState('');

  // Spare parts state
  const [partOwnerName, setPartOwnerName] = useState('');
  const [partPhone, setPartPhone] = useState('');
  const [partName, setPartName] = useState('');
  const [partModel, setPartModel] = useState(SCOOTER_MODELS[0]?.name ?? 'Eric');
  const [partFileName, setPartFileName] = useState('');
  const [partHoney, setPartHoney] = useState('');

  const validateTenDigit = (raw: string): string | null => {
    const digits = raw.replace(/\D/g, '');
    const ten = digits.startsWith('91') && digits.length === 12 ? digits.slice(2) : digits;
    return /^[6-9]\d{9}$/.test(ten) ? ten : null;
  };

  const submitService = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (svcHoney.trim() !== '') return;
    if (Date.now() - lastSubmitRef.current < 15000) {
      setError('Please wait a few seconds before submitting again.');
      return;
    }
    if (svcName.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    const cleanPhone = validateTenDigit(svcPhone);
    if (!cleanPhone) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    const refId = `FR-SV-${Math.floor(1000 + Math.random() * 9000)}`;
    lastSubmitRef.current = Date.now();

    if (SITE_CONFIG.integrations.serviceWebhookUrl) {
      try {
        await fetch(SITE_CONFIG.integrations.serviceWebhookUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'service_booking',
            refId,
            name: svcName.trim(),
            phone: cleanPhone,
            model: svcModel,
            issue: svcIssue,
            notes: svcNotes.trim(),
          }),
        });
      } catch {
        // Never fail UI on offline/webhook error
      }
    }

    trackEvent('form_submit', { form: 'service_booking', issue: svcIssue });
    const waUrl = buildWhatsAppUrl(
      SITE_CONFIG.contact.whatsappDigits,
      `Hi Flyrides Service Desk (${refId}),\nName: ${svcName.trim()}\nPhone: +91 ${cleanPhone}\nModel: ${svcModel}\nIssue: ${svcIssue}${svcNotes.trim() ? `\nDetails: ${svcNotes.trim()}` : ''}`
    );

    setAck({
      refId,
      title: 'Service request logged',
      summary: `${svcModel} · Issue: ${svcIssue}`,
      waUrl,
    });
  };

  const submitParts = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (partHoney.trim() !== '') return;
    if (Date.now() - lastSubmitRef.current < 15000) {
      setError('Please wait a few seconds before submitting again.');
      return;
    }
    if (partOwnerName.trim().length < 2 || partName.trim().length < 2) {
      setError('Please enter your name and the spare part name.');
      return;
    }
    const cleanPhone = validateTenDigit(partPhone);
    if (!cleanPhone) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    const refId = `FR-SP-${Math.floor(1000 + Math.random() * 9000)}`;
    lastSubmitRef.current = Date.now();

    if (SITE_CONFIG.integrations.serviceWebhookUrl) {
      try {
        await fetch(SITE_CONFIG.integrations.serviceWebhookUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'spare_parts_enquiry',
            refId,
            name: partOwnerName.trim(),
            phone: cleanPhone,
            partName: partName.trim(),
            model: partModel,
            photoNote: partFileName || 'None',
          }),
        });
      } catch {
        // Safe fallback
      }
    }

    trackEvent('form_submit', { form: 'spare_parts' });
    const waUrl = buildWhatsAppUrl(
      SITE_CONFIG.contact.whatsappDigits,
      `Hi Flyrides Spare Parts Desk (${refId}),\nName: ${partOwnerName.trim()}\nPhone: +91 ${cleanPhone}\nModel: ${partModel}\nPart requested: ${partName.trim()}`
    );

    setAck({
      refId,
      title: 'Spare parts enquiry logged',
      summary: `${partName.trim()} for ${partModel}`,
      waUrl,
    });
  };

  return (
    <Section
      id="service"
      number="06"
      eyebrow="Service and Support"
      title="After-sales service & spare parts."
      subtitle="Book a periodic check-up, report an electrical or battery concern, or enquire about genuine spare parts at our Kamla Nagar service desk."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-5">
          {/* Tab Switcher */}
          <div
            role="tablist"
            aria-label="Service and support options"
            className="flex flex-wrap gap-2"
          >
            {[
              { id: 'service', label: 'Book a Service', Icon: Wrench },
              { id: 'parts', label: 'Spare Parts Enquiry', Icon: Package },
              { id: 'warranty', label: 'Warranty Info', Icon: ShieldCheck },
            ].map((item) => {
              const Icon = item.Icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => {
                    setTab(item.id as ServiceTab);
                    setAck(null);
                    setError('');
                  }}
                  className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#C8F24A] text-[#0A0C10] border-[#C8F24A]'
                      : 'bg-[#12161C] text-[#8B94A0] border-white/10 hover:text-[#F4F6F3]'
                  }`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <Card>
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
                      {ack.title}
                    </h3>
                    <p className="text-sm text-[#8B94A0] mt-1">{ack.summary}</p>
                  </div>
                </div>

                {/* Plain What Happens Next statement */}
                <div className="rounded-2xl bg-[#0A0C10] border border-white/[0.08] p-4 space-y-2">
                  <p className="text-xs font-semibold text-[#F4F6F3]">
                    What happens next:
                  </p>
                  <ol className="text-xs text-[#8B94A0] space-y-1.5 list-decimal list-inside leading-relaxed">
                    <li>Keep reference number {ack.refId} handy.</li>
                    <li>
                      Our service desk reviews enquiries during Mon–Sat, 10:00 AM – 7:00
                      PM.
                    </li>
                    <li>
                      Share your reference via WhatsApp or call{' '}
                      {SITE_CONFIG.contact.phoneDisplay} /{' '}
                      {SITE_CONFIG.contact.secondaryPhoneDisplay} to confirm your slot
                      or part availability (no repair or delivery times are promised
                      online).
                    </li>
                  </ol>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={ack.waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('whatsapp_click', { source: 'service_ack' })
                    }
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#C8F24A] text-[#0A0C10] text-sm font-semibold hover:bg-[#d6f76e] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Share Ref on WhatsApp</span>
                  </a>
                  <Button variant="secondary" size="md" onClick={() => setAck(null)}>
                    New request
                  </Button>
                </div>
              </div>
            ) : tab === 'service' ? (
              <form onSubmit={submitService} noValidate className="space-y-4">
                <input
                  type="text"
                  tabIndex={-1}
                  aria-hidden="true"
                  className="hidden"
                  value={svcHoney}
                  onChange={(e) => setSvcHoney(e.target.value)}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="svc-name"
                      className="block text-xs text-[#8B94A0] mb-1.5"
                    >
                      Owner name *
                    </label>
                    <input
                      id="svc-name"
                      type="text"
                      required
                      value={svcName}
                      onChange={(e) => setSvcName(e.target.value)}
                      placeholder="Your name"
                      className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] text-base sm:text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="svc-phone"
                      className="block text-xs text-[#8B94A0] mb-1.5"
                    >
                      Mobile number (10 digits) *
                    </label>
                    <input
                      id="svc-phone"
                      type="tel"
                      inputMode="numeric"
                      required
                      value={svcPhone}
                      onChange={(e) => setSvcPhone(e.target.value)}
                      placeholder="98765 43210"
                      className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] font-mono text-base sm:text-sm tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="svc-model"
                      className="block text-xs text-[#8B94A0] mb-1.5"
                    >
                      Scooter model
                    </label>
                    <select
                      id="svc-model"
                      value={svcModel}
                      onChange={(e) => setSvcModel(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] text-base sm:text-sm"
                    >
                      {SCOOTER_MODELS.map((m) => (
                        <option key={m.id} value={m.name}>
                          {m.name}
                        </option>
                      ))}
                      <option value="Other EV Scooter">Other electric scooter</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="svc-issue"
                      className="block text-xs text-[#8B94A0] mb-1.5"
                    >
                      Issue category *
                    </label>
                    <select
                      id="svc-issue"
                      value={svcIssue}
                      onChange={(e) => setSvcIssue(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] text-base sm:text-sm"
                    >
                      {SERVICE_ISSUES.map((issue) => (
                        <option key={issue} value={issue}>
                          {issue}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="svc-notes"
                    className="block text-xs text-[#8B94A0] mb-1.5"
                  >
                    Describe the issue or periodic service request
                  </label>
                  <textarea
                    id="svc-notes"
                    rows={3}
                    value={svcNotes}
                    onChange={(e) => setSvcNotes(e.target.value)}
                    placeholder="Symptoms, indicator light, or routine service km..."
                    className="w-full p-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] text-base sm:text-sm"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs text-amber-400 font-medium">
                    {error}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <Button type="submit" variant="primary" size="md">
                    Submit Service Request
                  </Button>
                  <p className="text-xs text-[#8B94A0]">
                    {SITE_CONFIG.contact.responsePromise}
                  </p>
                </div>
              </form>
            ) : tab === 'parts' ? (
              <form onSubmit={submitParts} noValidate className="space-y-4">
                <input
                  type="text"
                  tabIndex={-1}
                  aria-hidden="true"
                  className="hidden"
                  value={partHoney}
                  onChange={(e) => setPartHoney(e.target.value)}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="part-owner"
                      className="block text-xs text-[#8B94A0] mb-1.5"
                    >
                      Your name *
                    </label>
                    <input
                      id="part-owner"
                      type="text"
                      required
                      value={partOwnerName}
                      onChange={(e) => setPartOwnerName(e.target.value)}
                      placeholder="Your name"
                      className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] text-base sm:text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="part-phone"
                      className="block text-xs text-[#8B94A0] mb-1.5"
                    >
                      Mobile number (10 digits) *
                    </label>
                    <input
                      id="part-phone"
                      type="tel"
                      inputMode="numeric"
                      required
                      value={partPhone}
                      onChange={(e) => setPartPhone(e.target.value)}
                      placeholder="98765 43210"
                      className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] font-mono text-base sm:text-sm tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="part-name"
                      className="block text-xs text-[#8B94A0] mb-1.5"
                    >
                      Part name / description *
                    </label>
                    <input
                      id="part-name"
                      type="text"
                      required
                      value={partName}
                      onChange={(e) => setPartName(e.target.value)}
                      placeholder="e.g. Brake pads, 16S/6A charger, side mirror"
                      className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] text-base sm:text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="part-model"
                      className="block text-xs text-[#8B94A0] mb-1.5"
                    >
                      Scooter model
                    </label>
                    <select
                      id="part-model"
                      value={partModel}
                      onChange={(e) => setPartModel(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] text-base sm:text-sm"
                    >
                      {SCOOTER_MODELS.map((m) => (
                        <option key={m.id} value={m.name}>
                          {m.name}
                        </option>
                      ))}
                      <option value="Other EV Scooter">Other electric scooter</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="part-photo"
                    className="block text-xs text-[#8B94A0] mb-1.5"
                  >
                    Part photo (optional — share photo directly on WhatsApp after submit)
                  </label>
                  <input
                    id="part-photo"
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      setPartFileName(e.target.files?.[0]?.name ?? '')
                    }
                    className="block w-full text-xs text-[#8B94A0] file:mr-3 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-medium file:bg-[#1B2028] file:text-[#F4F6F3] hover:file:bg-[#232933] cursor-pointer"
                  />
                  {partFileName && (
                    <p className="mt-1 text-[11px] text-[#C8F24A]">
                      Selected locally: {partFileName}
                    </p>
                  )}
                </div>

                {error && (
                  <p role="alert" className="text-xs text-amber-400 font-medium">
                    {error}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <Button type="submit" variant="primary" size="md">
                    Submit Spare Parts Enquiry
                  </Button>
                  <p className="text-xs text-[#8B94A0]">
                    {SITE_CONFIG.contact.responsePromise}
                  </p>
                </div>
              </form>
            ) : (
              <div className="space-y-4">
                <h3 className="font-display text-lg font-semibold text-[#F4F6F3]">
                  Company Listed Warranty Terms
                </h3>
                <p className="text-sm text-[#F4F6F3]/90 leading-relaxed">
                  {WARRANTY_TEXT}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {[
                    {
                      label: 'Battery - Lead-Acid',
                      value: '1 year / 10,000 km, whichever is earlier',
                    },
                    {
                      label: 'Battery - Lithium-Ion',
                      value: '3 years / 30,000 km, whichever is earlier',
                    },
                    {
                      label: 'Motor',
                      value: '1 year',
                    },
                    {
                      label: 'Charger & Controller',
                      value: 'Charger: 1 year · Controller: 1 year',
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl bg-[#0A0C10] border border-white/[0.08] p-4"
                    >
                      <p className="text-xs font-medium text-[#F4F6F3]">{item.label}</p>
                      <p className="text-xs text-[#8B94A0] mt-1">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Card>
        </div>

        {/* Service Desk Hours Card */}
        <Card className="lg:col-span-4 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#0A0C10] border border-white/10 flex items-center justify-center">
              <Clock className="w-4 h-4 text-[#C8F24A]" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-base font-semibold text-[#F4F6F3]">
                Service Desk Hours
              </h3>
              <p className="text-xs text-[#8B94A0]">Kamla Nagar, Bye Pass Road, Agra</p>
            </div>
          </div>

          <div className="text-sm space-y-2 border-t border-white/[0.08] pt-4">
            <div className="flex justify-between">
              <span className="text-[#8B94A0]">Monday – Saturday</span>
              <span className="font-mono text-[#F4F6F3] tabular-nums">
                10:00 AM – 7:00 PM
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#8B94A0]">Sunday</span>
              <span className="font-mono text-[#8B94A0]">Closed</span>
            </div>
          </div>

          <div className="border-t border-white/[0.08] pt-4 space-y-1.5">
            <p className="text-xs text-[#8B94A0]">
              Direct Service Desk Call / WhatsApp
            </p>
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="block font-mono text-base font-semibold text-[#C8F24A] hover:underline tabular-nums"
            >
              {SITE_CONFIG.contact.phoneDisplay}
            </a>
            <a
              href={SITE_CONFIG.contact.secondaryPhoneHref}
              className="block font-mono text-sm text-[#F4F6F3] hover:text-[#C8F24A] tabular-nums"
            >
              {SITE_CONFIG.contact.secondaryPhoneDisplay}
            </a>
          </div>
        </Card>
      </div>
    </Section>
  );
}
