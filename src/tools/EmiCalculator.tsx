import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { CALCULATOR_ASSUMPTIONS, SCOOTER_MODELS, SITE_CONFIG } from '../data/site';
import { trackEvent } from '../lib/analytics';

export function EmiCalculator() {
  const defaultModel = SCOOTER_MODELS[0];
  const defaultVariant = defaultModel.variants[1] ?? defaultModel.variants[0];

  const [selectedModelId, setSelectedModelId] = useState<string>(defaultModel.id);
  const [selectedVariantId, setSelectedVariantId] = useState<string>(defaultVariant.id);
  const [price, setPrice] = useState<number>(defaultVariant.priceInr);
  const [downPayment, setDownPayment] = useState<number>(
    CALCULATOR_ASSUMPTIONS.emiDefaults.downPaymentInr
  );
  const [rate, setRate] = useState<number>(
    CALCULATOR_ASSUMPTIONS.emiDefaults.interestRatePercent
  );
  const [tenure, setTenure] = useState<number>(
    CALCULATOR_ASSUMPTIONS.emiDefaults.tenureMonths
  );
  const [showMethod, setShowMethod] = useState(false);

  const activeModel =
    SCOOTER_MODELS.find((m) => m.id === selectedModelId) ?? defaultModel;

  const applyPreset = (modelId: string, variantId: string) => {
    const model = SCOOTER_MODELS.find((m) => m.id === modelId) ?? defaultModel;
    const variant =
      model.variants.find((v) => v.id === variantId) ?? model.variants[1] ?? model.variants[0];
    setSelectedModelId(model.id);
    setSelectedVariantId(variant.id);
    setPrice(variant.priceInr);
    setDownPayment(Math.min(Math.round(variant.priceInr * 0.25), variant.priceInr - 5000));
    trackEvent('calculator_use', {
      tool: 'emi',
      preset: `${model.id}_${variant.id}`,
    });
  };

  const emi = useMemo(() => {
    const safePrice = Math.max(25000, Math.min(500000, Number.isFinite(price) ? price : 69050));
    const safeDown = Math.max(
      0,
      Math.min(safePrice - 5000, Number.isFinite(downPayment) ? downPayment : 15000)
    );
    const principal = Math.max(0, safePrice - safeDown);
    const months = Math.max(6, Math.min(60, Number.isFinite(tenure) ? tenure : 24));
    const annualRate = Math.max(0, Math.min(30, Number.isFinite(rate) ? rate : 10.5));
    const monthlyRate = annualRate / 12 / 100;

    let monthlyEmi = 0;
    if (monthlyRate === 0) {
      monthlyEmi = principal / months;
    } else {
      const factor = Math.pow(1 + monthlyRate, months);
      monthlyEmi = (principal * monthlyRate * factor) / (factor - 1);
    }

    const totalPayable = monthlyEmi * months;
    const totalInterest = Math.max(0, totalPayable - principal);

    return {
      principal: Math.round(principal),
      monthlyEmi: Math.round(monthlyEmi),
      totalInterest: Math.round(totalInterest),
      totalPayable: Math.round(totalPayable),
    };
  }, [price, downPayment, rate, tenure]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-7 space-y-5">
        {/* Model & Variant Presets */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-[#8B94A0] mr-1">Model preset:</span>
            {SCOOTER_MODELS.map((m) => {
              const active = m.id === selectedModelId;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => applyPreset(m.id, selectedVariantId)}
                  className={`px-3 py-1.5 rounded-full text-xs border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#C8F24A]/15 border-[#C8F24A] text-[#C8F24A]'
                      : 'bg-[#0A0C10] border-white/10 hover:border-[#C8F24A]/60 text-[#F4F6F3]'
                  }`}
                >
                  {m.name}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-[#8B94A0] mr-1">Battery pack:</span>
            {activeModel.variants.map((v) => {
              const active = v.id === selectedVariantId;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => applyPreset(activeModel.id, v.id)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-mono border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#3E8CFF]/20 border-[#3E8CFF] text-[#F4F6F3]'
                      : 'bg-[#0A0C10] border-white/10 text-[#8B94A0] hover:text-[#F4F6F3]'
                  }`}
                >
                  {v.shortLabel} ({v.priceDisplay})
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="emi-price" className="block text-xs text-[#8B94A0] mb-1.5">
              Retail scooter price (₹)
            </label>
            <input
              id="emi-price"
              type="number"
              min={25000}
              max={500000}
              step={500}
              value={price}
              onChange={(e) => {
                setPrice(Number(e.target.value));
                trackEvent('calculator_use', { tool: 'emi', field: 'price' });
              }}
              className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] font-mono text-base sm:text-sm tabular-nums"
            />
          </div>

          <div>
            <label htmlFor="emi-down" className="block text-xs text-[#8B94A0] mb-1.5">
              Down payment (₹)
            </label>
            <input
              id="emi-down"
              type="number"
              min={0}
              max={Math.max(0, price - 5000)}
              step={1000}
              value={downPayment}
              onChange={(e) => {
                setDownPayment(Number(e.target.value));
                trackEvent('calculator_use', { tool: 'emi', field: 'downPayment' });
              }}
              className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] font-mono text-base sm:text-sm tabular-nums"
            />
          </div>

          <div>
            <label htmlFor="emi-rate" className="block text-xs text-[#8B94A0] mb-1.5">
              Interest rate (% p.a.)
            </label>
            <input
              id="emi-rate"
              type="number"
              min={0}
              max={30}
              step={0.25}
              value={rate}
              onChange={(e) => {
                setRate(Number(e.target.value));
                trackEvent('calculator_use', { tool: 'emi', field: 'rate' });
              }}
              className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] font-mono text-base sm:text-sm tabular-nums"
            />
          </div>

          <div>
            <label htmlFor="emi-tenure" className="block text-xs text-[#8B94A0] mb-1.5">
              Tenure (months)
            </label>
            <select
              id="emi-tenure"
              value={tenure}
              onChange={(e) => {
                setTenure(Number(e.target.value));
                trackEvent('calculator_use', { tool: 'emi', field: 'tenure' });
              }}
              className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] font-mono text-base sm:text-sm tabular-nums"
            >
              {[12, 18, 24, 36, 48].map((m) => (
                <option key={m} value={m}>
                  {m} months
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <button
            type="button"
            onClick={() => setShowMethod((v) => !v)}
            aria-expanded={showMethod}
            className="inline-flex items-center gap-1.5 text-xs text-[#3E8CFF] hover:underline cursor-pointer"
          >
            <span>How we calculate</span>
            {showMethod ? (
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
          {showMethod && (
            <p className="mt-2.5 p-4 rounded-2xl bg-[#0A0C10] border border-white/[0.08] text-xs text-[#8B94A0] leading-relaxed">
              Standard reducing-balance EMI formula: P × r × (1 + r)^n / ((1 + r)^n − 1),
              where P = retail price minus down payment. Excludes processing fees,
              documentation, or insurance charges. {SITE_CONFIG.priceDisclaimer}
            </p>
          )}
        </div>
      </div>

      <div className="lg:col-span-5 rounded-2xl bg-[#0A0C10] border border-white/[0.08] p-5 sm:p-6 flex flex-col justify-between gap-5">
        <div>
          <span className="text-xs text-[#8B94A0]">Indicative monthly EMI</span>
          <div className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#C8F24A] font-mono tabular-nums">
            ₹{emi.monthlyEmi.toLocaleString('en-IN')}
            <span className="text-sm font-sans font-normal text-[#8B94A0] ml-2">/ mo</span>
          </div>
          <p className="mt-2 text-xs text-[#8B94A0]">
            Indicative only. Final finance availability and terms depend on the lender and showroom pricing.
          </p>
        </div>

        <dl className="pt-4 border-t border-white/[0.08] space-y-2.5 text-xs">
          <div className="flex justify-between">
            <dt className="text-[#8B94A0]">Loan principal</dt>
            <dd className="font-mono text-[#F4F6F3] tabular-nums">
              ₹{emi.principal.toLocaleString('en-IN')}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-[#8B94A0]">Total interest</dt>
            <dd className="font-mono text-[#F4F6F3] tabular-nums">
              ₹{emi.totalInterest.toLocaleString('en-IN')}
            </dd>
          </div>
          <div className="flex justify-between pt-2 border-t border-white/[0.06]">
            <dt className="text-[#F4F6F3] font-medium">Total loan repayment</dt>
            <dd className="font-mono text-[#C8F24A] font-medium tabular-nums">
              ₹{emi.totalPayable.toLocaleString('en-IN')}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
