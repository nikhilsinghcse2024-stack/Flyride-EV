import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { CALCULATOR_ASSUMPTIONS } from '../data/site';
import { trackEvent } from '../lib/analytics';

export function SavingsCalculator() {
  const [dailyKm, setDailyKm] = useState<number>(CALCULATOR_ASSUMPTIONS.defaults.dailyKm);
  const [petrolPrice, setPetrolPrice] = useState<number>(
    CALCULATOR_ASSUMPTIONS.defaults.petrolPricePerLitre
  );
  const [petrolMileage, setPetrolMileage] = useState<number>(
    CALCULATOR_ASSUMPTIONS.defaults.petrolMileageKmPerL
  );
  const [tariff, setTariff] = useState<number>(
    CALCULATOR_ASSUMPTIONS.defaults.electricityTariffPerUnit
  );
  const [showAssumptions, setShowAssumptions] = useState(false);

  const results = useMemo(() => {
    const safeDaily = Math.max(1, Math.min(200, Number.isFinite(dailyKm) ? dailyKm : 25));
    const safePetrolPrice = Math.max(
      1,
      Math.min(300, Number.isFinite(petrolPrice) ? petrolPrice : 95)
    );
    const safeMileage = Math.max(
      10,
      Math.min(120, Number.isFinite(petrolMileage) ? petrolMileage : 45)
    );
    const safeTariff = Math.max(0.5, Math.min(30, Number.isFinite(tariff) ? tariff : 7.5));

    const daysPerMonth = CALCULATOR_ASSUMPTIONS.defaults.workingDaysPerMonth;
    const monthlyKm = safeDaily * daysPerMonth;

    const petrolMonthly = (monthlyKm / safeMileage) * safePetrolPrice;
    const evMonthly = monthlyKm * CALCULATOR_ASSUMPTIONS.evKwhPerKm * safeTariff;
    const evPerKmPaise = Math.round(CALCULATOR_ASSUMPTIONS.evKwhPerKm * safeTariff * 100);

    const monthlySavings = Math.max(0, petrolMonthly - evMonthly);
    const yearlySavings = monthlySavings * 12;

    return {
      monthlyKm,
      petrolMonthly: Math.round(petrolMonthly),
      evMonthly: Math.round(evMonthly),
      evPerKmPaise,
      petrolYearly: Math.round(petrolMonthly * 12),
      evYearly: Math.round(evMonthly * 12),
      monthlySavings: Math.round(monthlySavings),
      yearlySavings: Math.round(yearlySavings),
    };
  }, [dailyKm, petrolPrice, petrolMileage, tariff]);

  const maxBar = Math.max(results.petrolMonthly, results.evMonthly, 1);
  const petrolPct = Math.round((results.petrolMonthly / maxBar) * 100);
  const evPct = Math.max(6, Math.round((results.evMonthly / maxBar) * 100));

  const logUse = (field: string, value: number) => {
    trackEvent('calculator_use', { tool: 'savings', field, value });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Inputs */}
      <div className="lg:col-span-6 space-y-5">
        <div>
          <div className="flex justify-between text-sm mb-2">
            <label htmlFor="sav-daily-km" className="text-[#F4F6F3] font-medium">
              Daily ride distance
            </label>
            <span className="font-mono text-[#C8F24A] tabular-nums">{dailyKm} km/day</span>
          </div>
          <input
            id="sav-daily-km"
            type="range"
            min={5}
            max={120}
            step={1}
            value={dailyKm}
            onChange={(e) => {
              const v = Number(e.target.value);
              setDailyKm(v);
              logUse('dailyKm', v);
            }}
            className="w-full accent-[#C8F24A] cursor-pointer"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor="sav-petrol-price"
              className="block text-xs text-[#8B94A0] mb-1.5"
            >
              Petrol price (₹/L)
            </label>
            <input
              id="sav-petrol-price"
              type="number"
              min={50}
              max={200}
              step={1}
              value={petrolPrice}
              onChange={(e) => {
                const v = Number(e.target.value);
                setPetrolPrice(v);
                logUse('petrolPrice', v);
              }}
              className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] font-mono text-base sm:text-sm tabular-nums"
            />
          </div>

          <div>
            <label
              htmlFor="sav-petrol-mileage"
              className="block text-xs text-[#8B94A0] mb-1.5"
            >
              Petrol mileage (km/L)
            </label>
            <input
              id="sav-petrol-mileage"
              type="number"
              min={15}
              max={90}
              step={1}
              value={petrolMileage}
              onChange={(e) => {
                const v = Number(e.target.value);
                setPetrolMileage(v);
                logUse('petrolMileage', v);
              }}
              className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] font-mono text-base sm:text-sm tabular-nums"
            />
          </div>

          <div>
            <label htmlFor="sav-tariff" className="block text-xs text-[#8B94A0] mb-1.5">
              Electricity (₹/unit)
            </label>
            <input
              id="sav-tariff"
              type="number"
              min={1}
              max={25}
              step={0.5}
              value={tariff}
              onChange={(e) => {
                const v = Number(e.target.value);
                setTariff(v);
                logUse('tariff', v);
              }}
              className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0C10] border border-white/10 text-[#F4F6F3] font-mono text-base sm:text-sm tabular-nums"
            />
          </div>
        </div>

        {/* How we calculate disclosure */}
        <div className="pt-2">
          <button
            type="button"
            onClick={() => setShowAssumptions((v) => !v)}
            aria-expanded={showAssumptions}
            className="inline-flex items-center gap-1.5 text-xs text-[#3E8CFF] hover:underline cursor-pointer"
          >
            <span>How we calculate</span>
            {showAssumptions ? (
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>

          {showAssumptions && (
            <div className="mt-3 p-4 rounded-2xl bg-[#0A0C10] border border-white/[0.08] text-xs text-[#8B94A0] space-y-1.5 leading-relaxed">
              <p>
                <strong className="text-[#F4F6F3]">Monthly distance:</strong> Daily km ×{' '}
                {CALCULATOR_ASSUMPTIONS.defaults.workingDaysPerMonth} riding days/month ={' '}
                <span className="font-mono text-[#F4F6F3]">{results.monthlyKm} km</span>.
              </p>
              <p>
                <strong className="text-[#F4F6F3]">Assumed EV wall-socket draw:</strong>{' '}
                <span className="font-mono text-[#F4F6F3]">
                  {CALCULATOR_ASSUMPTIONS.evKwhPerKm} kWh/km
                </span>{' '}
                (≈ {results.evPerKmPaise} paise/km at ₹{tariff}/unit; actual draw varies by
                battery chemistry, charger efficiency, and riding style).
              </p>
              <p>
                <strong className="text-[#F4F6F3]">Company stated note:</strong> Company
                lists 20 paise per km running cost under standard conditions.
              </p>
              <p>
                <strong className="text-[#F4F6F3]">Fuel vs electricity only:</strong> Excludes
                vehicle purchase price, insurance, tyres, or periodic servicing. Estimates only.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Outputs + Bar Chart */}
      <div className="lg:col-span-6 rounded-2xl bg-[#0A0C10] border border-white/[0.08] p-5 sm:p-6 flex flex-col justify-between gap-6">
        <div>
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-xs text-[#8B94A0]">Estimated yearly running-cost difference</span>
            <span className="text-[11px] text-[#8B94A0]">Estimates only</span>
          </div>
          <div className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#C8F24A] font-mono tabular-nums">
            ₹{results.yearlySavings.toLocaleString('en-IN')}
            <span className="text-sm font-sans font-normal text-[#8B94A0] ml-2">/ year</span>
          </div>
          <p className="mt-1 text-sm text-[#8B94A0] font-mono tabular-nums">
            ≈ ₹{results.monthlySavings.toLocaleString('en-IN')} / month indicative savings
          </p>

          <div className="mt-3 rounded-xl bg-[#12161C] border border-white/[0.06] px-3 py-2 text-xs text-[#8B94A0]">
            Company stated figure:{' '}
            <span className="font-mono text-[#F4F6F3]">
              {CALCULATOR_ASSUMPTIONS.companyStatedCostPerKmPaise} paise per km
            </span>{' '}
            (as stated by the company)
          </div>
        </div>

        {/* Visual Bar Chart */}
        <div className="space-y-4">
          <div>
            <div className="flex flex-wrap justify-between gap-1 text-xs mb-1.5">
              <span className="text-[#F4F6F3]">Petrol Scooter (monthly fuel)</span>
              <span className="font-mono text-[#F4F6F3] tabular-nums">
                ₹{results.petrolMonthly.toLocaleString('en-IN')} · ₹
                {results.petrolYearly.toLocaleString('en-IN')}/yr
              </span>
            </div>
            <div className="h-3.5 w-full rounded-full bg-[#1B2028] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#3E8CFF] transition-all duration-300"
                style={{ width: `${petrolPct}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex flex-wrap justify-between gap-1 text-xs mb-1.5">
              <span className="text-[#F4F6F3]">Electric Scooter (monthly electricity)</span>
              <span className="font-mono text-[#C8F24A] tabular-nums">
                ₹{results.evMonthly.toLocaleString('en-IN')} · ₹
                {results.evYearly.toLocaleString('en-IN')}/yr
              </span>
            </div>
            <div className="h-3.5 w-full rounded-full bg-[#1B2028] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#C8F24A] transition-all duration-300"
                style={{ width: `${evPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
