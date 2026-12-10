import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import {
  CALCULATOR_ASSUMPTIONS,
  RANGE_DISCLAIMER,
  SCOOTER_MODELS,
} from '../data/site';
import { RangeDisclaimerTooltip } from '../components/ui/RangeDisclaimerTooltip';
import { trackEvent } from '../lib/analytics';

type WeightKey = keyof typeof CALCULATOR_ASSUMPTIONS.rangeFactors.weight;
type SpeedKey = keyof typeof CALCULATOR_ASSUMPTIONS.rangeFactors.speed;
type RoadKey = keyof typeof CALCULATOR_ASSUMPTIONS.rangeFactors.road;
type BatteryKey = keyof typeof CALCULATOR_ASSUMPTIONS.rangeFactors.batteryHealth;

export function RangeEstimator() {
  const [modelId, setModelId] = useState(SCOOTER_MODELS[0].id);
  const [bandId, setBandId] = useState<string>(
    CALCULATOR_ASSUMPTIONS.rangeClaimBands[0].id
  );
  const [weight, setWeight] = useState<WeightKey>('medium');
  const [speed, setSpeed] = useState<SpeedKey>('mixed');
  const [road, setRoad] = useState<RoadKey>('mixed');
  const [battery, setBattery] = useState<BatteryKey>('new');
  const [showMethod, setShowMethod] = useState(false);

  const selectedModel =
    SCOOTER_MODELS.find((m) => m.id === modelId) ?? SCOOTER_MODELS[0];
  const selectedBand =
    CALCULATOR_ASSUMPTIONS.rangeClaimBands.find((b) => b.id === bandId) ??
    CALCULATOR_ASSUMPTIONS.rangeClaimBands[0];

  const estimate = useMemo(() => {
    const f = CALCULATOR_ASSUMPTIONS.rangeFactors;
    const combinedFactor =
      f.weight[weight].factor *
      f.speed[speed].factor *
      f.road[road].factor *
      f.batteryHealth[battery].factor;

    const baselineMid = (selectedBand.lowKm + selectedBand.highKm) / 2;
    const mid = baselineMid * combinedFactor;
    const low = Math.max(20, Math.round(mid * (1 - f.bandSpreadPercent)));
    const high = Math.max(low + 5, Math.round(mid * (1 + f.bandSpreadPercent)));

    return {
      baselineMid,
      low,
      high,
      factorPercent: Math.round(combinedFactor * 100),
    };
  }, [selectedBand, weight, speed, road, battery]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="rng-model" className="block text-xs text-[#8B94A0] mb-1.5">
            Scooter Model
          </label>
          <select
            id="rng-model"
            value={modelId}
            onChange={(e) => {
              setModelId(e.target.value);
              trackEvent('calculator_use', { tool: 'range', model: e.target.value });
            }}
            className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] text-base sm:text-sm"
          >
            {SCOOTER_MODELS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name} ({m.groundClearanceDisplay} clearance)
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="rng-band" className="block text-xs text-[#8B94A0] mb-1.5">
            Company-listed range band
          </label>
          <select
            id="rng-band"
            value={bandId}
            onChange={(e) => {
              setBandId(e.target.value);
              trackEvent('calculator_use', { tool: 'range', band: e.target.value });
            }}
            className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] text-base sm:text-sm"
          >
            {CALCULATOR_ASSUMPTIONS.rangeClaimBands.map((band) => (
              <option key={band.id} value={band.id}>
                {band.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="rng-weight" className="block text-xs text-[#8B94A0] mb-1.5">
            Rider + pillion load
          </label>
          <select
            id="rng-weight"
            value={weight}
            onChange={(e) => {
              setWeight(e.target.value as WeightKey);
              trackEvent('calculator_use', { tool: 'range', field: 'weight' });
            }}
            className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] text-base sm:text-sm"
          >
            {Object.entries(CALCULATOR_ASSUMPTIONS.rangeFactors.weight).map(
              ([key, item]) => (
                <option key={key} value={key}>
                  {item.label}
                </option>
              )
            )}
          </select>
        </div>

        <div>
          <label htmlFor="rng-speed" className="block text-xs text-[#8B94A0] mb-1.5">
            Speed mode &amp; pace
          </label>
          <select
            id="rng-speed"
            value={speed}
            onChange={(e) => {
              setSpeed(e.target.value as SpeedKey);
              trackEvent('calculator_use', { tool: 'range', field: 'speed' });
            }}
            className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] text-base sm:text-sm"
          >
            {Object.entries(CALCULATOR_ASSUMPTIONS.rangeFactors.speed).map(
              ([key, item]) => (
                <option key={key} value={key}>
                  {item.label}
                </option>
              )
            )}
          </select>
        </div>

        <div>
          <label htmlFor="rng-road" className="block text-xs text-[#8B94A0] mb-1.5">
            Road conditions
          </label>
          <select
            id="rng-road"
            value={road}
            onChange={(e) => {
              setRoad(e.target.value as RoadKey);
              trackEvent('calculator_use', { tool: 'range', field: 'road' });
            }}
            className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] text-base sm:text-sm"
          >
            {Object.entries(CALCULATOR_ASSUMPTIONS.rangeFactors.road).map(
              ([key, item]) => (
                <option key={key} value={key}>
                  {item.label}
                </option>
              )
            )}
          </select>
        </div>

        <div>
          <label htmlFor="rng-battery" className="block text-xs text-[#8B94A0] mb-1.5">
            Battery health band
          </label>
          <select
            id="rng-battery"
            value={battery}
            onChange={(e) => {
              setBattery(e.target.value as BatteryKey);
              trackEvent('calculator_use', { tool: 'range', field: 'battery' });
            }}
            className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] text-base sm:text-sm"
          >
            {Object.entries(CALCULATOR_ASSUMPTIONS.rangeFactors.batteryHealth).map(
              ([key, item]) => (
                <option key={key} value={key}>
                  {item.label}
                </option>
              )
            )}
          </select>
        </div>

        <div className="sm:col-span-2 pt-1">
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
              We apply conservative real-world multipliers for load, speed mode,
              road conditions, and battery health (combined {estimate.factorPercent}%)
              to the selected company-listed band ({selectedBand.lowKm}–{selectedBand.highKm}{' '}
              km midpoint {estimate.baselineMid} km), and display an honest ±
              {CALCULATOR_ASSUMPTIONS.rangeFactors.bandSpreadPercent * 100}% street band.
            </p>
          )}
        </div>
      </div>

      {/* Output Card */}
      <div className="lg:col-span-5 rounded-2xl bg-[#0A0C10] border border-white/[0.08] p-5 sm:p-6 flex flex-col justify-between gap-5">
        <div>
          <span className="text-xs text-[#8B94A0]">
            Conservative real-world range band (illustrative)
          </span>
          <div className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#C8F24A] font-mono tabular-nums">
            {estimate.low} – {estimate.high} km
          </div>
          <p className="mt-2 text-xs text-[#8B94A0] leading-relaxed">
            Heavier loads, top speed mode, frequent stops, extreme temperatures, and older
            packs reduce street range.
          </p>
        </div>

        <div className="pt-4 border-t border-white/[0.08] space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1 text-[#8B94A0]">
              <span>Company listed ({selectedModel.name})</span>
              <RangeDisclaimerTooltip />
            </span>
            <span className="font-mono text-[#F4F6F3] tabular-nums">
              {selectedBand.lowKm}–{selectedBand.highKm} km
            </span>
          </div>
          <p className="text-[11px] text-[#8B94A0] leading-relaxed">
            {RANGE_DISCLAIMER}
          </p>
        </div>
      </div>
    </div>
  );
}
