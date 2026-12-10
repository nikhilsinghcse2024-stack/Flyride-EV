import React, { useMemo, useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { SCOOTER_MODELS } from '../data/site';
import { Button } from '../components/ui/Button';
import { ImageWithFallback } from '../components/ui/ImageWithFallback';
import { trackEvent } from '../lib/analytics';

interface FindMyScooterQuizProps {
  onBookModel: (modelId: string) => void;
  onReserveModel?: (modelId: string, colorId: string, variantId: string) => void;
}

type Answers = {
  loadNeed: 'standard' | 'heavy';
  roadType: 'smooth' | 'slopes';
  handling: 'compact' | 'tall';
  batteryPref: 'li-ion' | 'lead-acid';
};

export function FindMyScooterQuiz({
  onBookModel,
  onReserveModel,
}: FindMyScooterQuizProps) {
  const [answers, setAnswers] = useState<Answers>({
    loadNeed: 'heavy',
    roadType: 'slopes',
    handling: 'tall',
    batteryPref: 'li-ion',
  });

  const recommendation = useMemo(() => {
    const needsHeavyDuty =
      answers.loadNeed === 'heavy' ||
      answers.roadType === 'slopes' ||
      answers.handling === 'tall';

    // Only compare real published spec differences between Eric/Scout vs Stork/Myna
    const eric = SCOOTER_MODELS.find((m) => m.id === 'eric') ?? SCOOTER_MODELS[0];
    const scout = SCOOTER_MODELS.find((m) => m.id === 'scout') ?? SCOOTER_MODELS[1];
    const stork = SCOOTER_MODELS.find((m) => m.id === 'stork') ?? SCOOTER_MODELS[2];
    const myna = SCOOTER_MODELS.find((m) => m.id === 'myna') ?? SCOOTER_MODELS[3];

    let primary = eric;
    let runnerUp = scout;
    const reasons: string[] = [];

    if (needsHeavyDuty) {
      if (answers.handling === 'compact' && answers.loadNeed === 'heavy') {
        primary = scout;
        runnerUp = eric;
      } else {
        primary = eric;
        runnerUp = scout;
      }
      reasons.push(
        `Rated for ${primary.maxLoadDisplay} maximum load, ${primary.groundClearanceDisplay} ground clearance, and ${primary.gradeabilityDisplay} gradeability.`
      );
      reasons.push(
        `Both ${eric.name} and ${scout.name} share these higher clearance and climb ratings; test-ride both at Kamla Nagar to compare seating ergonomics.`
      );
    } else {
      if (answers.batteryPref === 'lead-acid') {
        primary = myna;
        runnerUp = stork;
      } else {
        primary = stork;
        runnerUp = myna;
      }
      reasons.push(
        `Compact frame (${primary.dimensionsDisplay}) with ${primary.groundClearanceDisplay} ground clearance, ${primary.gradeabilityDisplay} gradeability, and ${primary.maxLoadDisplay} max load.`
      );
      reasons.push(
        `Both ${stork.name} and ${myna.name} share the lighter compact geometry; ${myna.name} also lists 48V/60V (26Ah & 29Ah) battery options.`
      );
    }

    if (answers.batteryPref === 'li-ion') {
      reasons.push(
        'Lithium-Ion battery options charge in 3–4 hours and carry a listed 3 years / 30,000 km battery warranty.'
      );
    } else {
      reasons.push(
        'Lead-Acid battery options charge in 8–9 hours and carry a listed 1 year / 10,000 km battery warranty (confirm variant availability with the showroom).'
      );
    }

    const defaultVariant = primary.variants[1] ?? primary.variants[0];
    const defaultColor = primary.colors[0];

    return { primary, runnerUp, defaultVariant, defaultColor, reasons };
  }, [answers]);

  const updateAnswer = <K extends keyof Answers>(key: K, val: Answers[K]) => {
    setAnswers((prev) => ({ ...prev, [key]: val }));
    trackEvent('calculator_use', { tool: 'quiz', question: key, answer: val });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-7 space-y-5">
        {/* Q1: Load */}
        <div>
          <p className="text-xs font-medium text-[#8B94A0] mb-2">
            1. Typical rider + cargo load
          </p>
          <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-2">
            {[
              { id: 'standard', label: 'Solo or light loads (up to 150 kg)' },
              { id: 'heavy', label: 'Pillion / heavier luggage (up to 180 kg)' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => updateAnswer('loadNeed', opt.id as Answers['loadNeed'])}
                className={`min-h-[42px] px-3 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors cursor-pointer text-left ${
                  answers.loadNeed === opt.id
                    ? 'bg-[#C8F24A] text-[#0A0C10] border-[#C8F24A]'
                    : 'bg-[#0A0C10] text-[#F4F6F3] border-white/10 hover:border-white/30'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Q2: Road & Gradeability */}
        <div>
          <p className="text-xs font-medium text-[#8B94A0] mb-2">
            2. Daily road surface &amp; flyovers
          </p>
          <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-2">
            {[
              { id: 'smooth', label: 'Flat neighbourhood streets (175 mm / 15°)' },
              { id: 'slopes', label: 'Speed breakers & ramps (190 mm / 20°)' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => updateAnswer('roadType', opt.id as Answers['roadType'])}
                className={`min-h-[42px] px-3 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors cursor-pointer text-left ${
                  answers.roadType === opt.id
                    ? 'bg-[#C8F24A] text-[#0A0C10] border-[#C8F24A]'
                    : 'bg-[#0A0C10] text-[#F4F6F3] border-white/10 hover:border-white/30'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Q3: Handling height */}
        <div>
          <p className="text-xs font-medium text-[#8B94A0] mb-2">
            3. Stance &amp; scooter proportions
          </p>
          <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-2">
            {[
              { id: 'compact', label: 'Lower compact profile (1110 mm height)' },
              { id: 'tall', label: 'Higher clearance stance (190 mm clearance)' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => updateAnswer('handling', opt.id as Answers['handling'])}
                className={`min-h-[42px] px-3 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors cursor-pointer text-left ${
                  answers.handling === opt.id
                    ? 'bg-[#C8F24A] text-[#0A0C10] border-[#C8F24A]'
                    : 'bg-[#0A0C10] text-[#F4F6F3] border-white/10 hover:border-white/30'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Q4: Battery Chemistry */}
        <div>
          <p className="text-xs font-medium text-[#8B94A0] mb-2">
            4. Preferred battery charging speed &amp; pack
          </p>
          <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-2">
            {[
              { id: 'li-ion', label: 'Lithium-Ion (3–4 hrs fast charge)' },
              { id: 'lead-acid', label: 'Lead-Acid (8–9 hrs overnight)' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() =>
                  updateAnswer('batteryPref', opt.id as Answers['batteryPref'])
                }
                className={`min-h-[42px] px-3 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors cursor-pointer text-left ${
                  answers.batteryPref === opt.id
                    ? 'bg-[#C8F24A] text-[#0A0C10] border-[#C8F24A]'
                    : 'bg-[#0A0C10] text-[#F4F6F3] border-white/10 hover:border-white/30'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Recommendation Panel with real photo */}
      <div className="lg:col-span-5 rounded-2xl bg-[#0A0C10] border border-white/[0.08] p-5 sm:p-6 flex flex-col justify-between gap-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-[#8B94A0]">
              Suggested match · Also compare {recommendation.runnerUp.name}
            </span>
            <button
              type="button"
              onClick={() =>
                setAnswers({
                  loadNeed: 'heavy',
                  roadType: 'slopes',
                  handling: 'tall',
                  batteryPref: 'li-ion',
                })
              }
              className="inline-flex items-center gap-1 text-xs text-[#8B94A0] hover:text-[#F4F6F3] cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>

          <div className="mt-3 flex items-center gap-4">
            <div className="w-24 h-20 rounded-xl bg-white p-1.5 shrink-0 overflow-hidden">
              <ImageWithFallback
                image={recommendation.defaultColor.image}
                fallbackLabel={recommendation.primary.name}
                imgClassName="w-full h-full object-contain"
              />
            </div>
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#F4F6F3]">
                {recommendation.primary.name}
              </h3>
              <p className="text-xs text-[#8B94A0]">{recommendation.primary.tagline}</p>
              <p className="text-xs font-mono text-[#C8F24A] mt-1 tabular-nums">
                {recommendation.defaultVariant.shortLabel}:{' '}
                {recommendation.defaultVariant.priceDisplay}
              </p>
            </div>
          </div>

          <ul className="mt-4 space-y-2 text-xs text-[#8B94A0] leading-relaxed">
            {recommendation.reasons.map((r, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-[#C8F24A] mt-0.5" aria-hidden="true">
                  ·
                </span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <Button
            variant="primary"
            size="md"
            className="flex-1"
            onClick={() => {
              trackEvent('cta_click', {
                target: 'quiz_book_model',
                model: recommendation.primary.id,
              });
              onBookModel(recommendation.primary.id);
            }}
          >
            <span>Book a test ride</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
          {onReserveModel && (
            <Button
              variant="secondary"
              size="md"
              onClick={() =>
                onReserveModel(
                  recommendation.primary.id,
                  recommendation.defaultColor.id,
                  recommendation.defaultVariant.id
                )
              }
            >
              Reserve enquiry
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
