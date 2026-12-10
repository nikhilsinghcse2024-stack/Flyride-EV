import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, FileText, Scale } from 'lucide-react';
import { RANGE_DISCLAIMER, SCOOTER_MODELS, SITE_CONFIG } from '../data/site';
import type { ScooterModel } from '../types';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ImagePlaceholder } from '../components/ui/ImagePlaceholder';
import { RangeDisclaimerTooltip } from '../components/ui/RangeDisclaimerTooltip';
import { trackEvent } from '../lib/analytics';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface ModelsSectionProps {
  selectedCompareIds: string[];
  onToggleCompare: (modelId: string) => void;
  onBookModel: (modelId: string, colorId?: string, variantId?: string) => void;
  onReserveModel: (modelId: string, colorId: string, variantId: string) => void;
  onOpenPriceList: () => void;
}

export function ModelsSection({
  selectedCompareIds,
  onToggleCompare,
  onBookModel,
  onReserveModel,
  onOpenPriceList,
}: ModelsSectionProps) {
  const { prefersReducedMotion } = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);

  const [selectedColorByModel, setSelectedColorByModel] = useState<Record<string, string>>(
    () =>
      Object.fromEntries(
        SCOOTER_MODELS.map((m) => [m.id, m.colors[0]?.id ?? 'default'])
      )
  );

  // Default each card to its 60V/26Ah Li-Ion variant so riders see a ready-to-ride price first
  const [selectedVariantByModel, setSelectedVariantByModel] = useState<
    Record<string, string>
  >(() =>
    Object.fromEntries(
      SCOOTER_MODELS.map((m) => [m.id, m.variants[1]?.id ?? m.variants[0].id])
    )
  );

  const scrollTrack = (direction: 'prev' | 'next') => {
    if (!trackRef.current) return;
    const width = trackRef.current.clientWidth;
    trackRef.current.scrollBy({
      left: direction === 'next' ? width * 0.85 : -width * 0.85,
      behavior: 'smooth',
    });
  };

  return (
    <Section
      id="models"
      number="01"
      eyebrow="Models"
      title={
        <>
          Four BLDC scooters.{' '}
          <span className="text-[#8B94A0] font-normal">
            Eric, Scout, Stork &amp; Myna.
          </span>
        </>
      }
      subtitle="Select a body colour and battery pack on any model to preview the published retail price, or open the full price list."
      action={
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              trackEvent('cta_click', { target: 'open_price_list' });
              onOpenPriceList();
            }}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-[#12161C] border border-white/15 hover:border-[#C8F24A]/60 text-xs sm:text-sm font-medium text-[#F4F6F3] hover:text-[#C8F24A] transition-colors cursor-pointer whitespace-nowrap"
          >
            <FileText className="w-4 h-4 text-[#C8F24A]" aria-hidden="true" />
            <span>Price list</span>
          </button>

          <button
            type="button"
            aria-label="Scroll models left"
            onClick={() => scrollTrack('prev')}
            className="w-11 h-11 rounded-full bg-[#12161C] border border-white/10 hover:border-[#C8F24A]/60 text-[#F4F6F3] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Scroll models right"
            onClick={() => scrollTrack('next')}
            className="w-11 h-11 rounded-full bg-[#12161C] border border-white/10 hover:border-[#C8F24A]/60 text-[#F4F6F3] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      }
    >
      {/* Horizontal scroll-snap showcase */}
      <div
        ref={trackRef}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-4 -mx-4 px-4 sm:mx-0 sm:px-0"
      >
        {SCOOTER_MODELS.map((model: ScooterModel) => {
          const activeColorId = selectedColorByModel[model.id];
          const activeColor =
            model.colors.find((c) => c.id === activeColorId) ?? model.colors[0];

          const activeVariantId = selectedVariantByModel[model.id];
          const activeVariant =
            model.variants.find((v) => v.id === activeVariantId) ?? model.variants[0];

          const isCompared = selectedCompareIds.includes(model.id);

          return (
            <Card
              key={model.id}
              className="snap-start shrink-0 w-[86vw] max-w-[360px] sm:max-w-none sm:w-[440px] lg:w-[420px] flex flex-col justify-between gap-5"
            >
              <div>
                <ImagePlaceholder
                  image={activeColor.image}
                  modelName={model.name}
                  colorName={activeColor.name}
                  bodyHex={activeColor.hex}
                  accentHex={activeColor.accentHex}
                  enable360
                />

                <div className="mt-5 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-[#8B94A0]">{model.tagline}</p>
                    <h3 className="font-display text-2xl font-semibold text-[#F4F6F3] mt-0.5">
                      {model.name}
                    </h3>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-[11px] text-[#8B94A0]">
                      {activeVariant.shortLabel}
                    </p>
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={`${model.id}-${activeVariant.id}`}
                        initial={
                          prefersReducedMotion ? false : { opacity: 0, y: 4 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                        transition={{ duration: 0.16 }}
                        className="font-mono text-base sm:text-lg font-semibold text-[#C8F24A] tabular-nums"
                      >
                        {activeVariant.priceDisplay}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Battery Variant Selector */}
                <div className="mt-4">
                  <p className="text-[11px] text-[#8B94A0] mb-1.5">
                    Battery pack option
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {model.variants.map((variant) => {
                      const active = variant.id === activeVariant.id;
                      return (
                        <button
                          key={variant.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            trackEvent('model_view', {
                              model: model.id,
                              variant: variant.id,
                            });
                            setSelectedVariantByModel((prev) => ({
                              ...prev,
                              [model.id]: variant.id,
                            }));
                          }}
                          className={`min-h-[36px] px-2.5 py-1 rounded-xl text-[11px] font-medium border transition-colors text-left flex items-center justify-between gap-1 cursor-pointer ${
                            active
                              ? 'bg-[#C8F24A]/15 border-[#C8F24A] text-[#C8F24A]'
                              : 'bg-[#0A0C10] border-white/10 text-[#8B94A0] hover:text-[#F4F6F3] hover:border-white/25'
                          }`}
                        >
                          <span className="truncate">{variant.shortLabel}</span>
                          <span className="font-mono tabular-nums shrink-0">
                            {variant.priceDisplay}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Colour Switcher */}
                <div className="mt-4 pt-3.5 border-t border-white/[0.06] flex items-center justify-between gap-2">
                  <span className="text-xs text-[#8B94A0] truncate">
                    {activeColor.name} ({model.colors.length} colours)
                  </span>
                  <div className="flex flex-wrap items-center justify-end gap-1.5 max-w-[60%]">
                    {model.colors.map((color) => {
                      const selected = color.id === activeColor.id;
                      return (
                        <button
                          key={color.id}
                          type="button"
                          aria-label={`Select ${color.name} for ${model.name}`}
                          aria-pressed={selected}
                          onClick={() => {
                            trackEvent('model_view', {
                              model: model.id,
                              color: color.id,
                            });
                            setSelectedColorByModel((prev) => ({
                              ...prev,
                              [model.id]: color.id,
                            }));
                          }}
                          className={`w-6 h-6 rounded-full border-2 transition-transform cursor-pointer ${
                            selected
                              ? 'border-[#C8F24A] scale-110'
                              : 'border-white/25 hover:border-white/60'
                          }`}
                          style={{ backgroundColor: color.hex }}
                        />
                      );
                    })}
                  </div>
                </div>

                {/* Key Specs Grid */}
                <dl className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
                  <div className="rounded-2xl bg-[#0A0C10] border border-white/[0.06] p-3">
                    <dt className="flex items-center gap-1 text-[11px] text-[#8B94A0]">
                      <span>Listed Range</span>
                      <RangeDisclaimerTooltip />
                    </dt>
                    <dd className="mt-1 font-mono text-xs sm:text-sm font-medium text-[#F4F6F3] tabular-nums">
                      {model.rangeClaimedDisplay}
                    </dd>
                  </div>

                  <div className="rounded-2xl bg-[#0A0C10] border border-white/[0.06] p-3">
                    <dt className="text-[11px] text-[#8B94A0]">Motor · Speed</dt>
                    <dd className="mt-1 font-mono text-xs sm:text-sm font-medium text-[#F4F6F3] tabular-nums">
                      {model.motorDisplay.replace(' (peak)', '')} · {model.topSpeedDisplay}
                    </dd>
                  </div>

                  <div className="rounded-2xl bg-[#0A0C10] border border-white/[0.06] p-3">
                    <dt className="text-[11px] text-[#8B94A0]">Ground Clearance</dt>
                    <dd className="mt-1 font-mono text-xs sm:text-sm font-medium text-[#F4F6F3] tabular-nums">
                      {model.groundClearanceDisplay} · {model.gradeabilityDisplay}
                    </dd>
                  </div>

                  <div className="rounded-2xl bg-[#0A0C10] border border-white/[0.06] p-3">
                    <dt className="text-[11px] text-[#8B94A0]">Max Load</dt>
                    <dd className="mt-1 font-mono text-xs sm:text-sm font-medium text-[#F4F6F3] tabular-nums">
                      {model.maxLoadDisplay}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="pt-1 space-y-2.5">
                <div className="flex items-center gap-2">
                  <Button
                    variant="primary"
                    size="md"
                    className="flex-1 !px-3.5"
                    onClick={() => {
                      trackEvent('cta_click', {
                        target: 'model_book_test_ride',
                        model: model.id,
                      });
                      onBookModel(model.id, activeColor.id, activeVariant.id);
                    }}
                  >
                    Book Test Ride
                  </Button>
                  <Button
                    variant="secondary"
                    size="md"
                    className="!px-3.5"
                    onClick={() => {
                      trackEvent('cta_click', {
                        target: 'model_reserve',
                        model: model.id,
                      });
                      onReserveModel(model.id, activeColor.id, activeVariant.id);
                    }}
                  >
                    Reserve
                  </Button>
                  <Button
                    variant={isCompared ? 'secondary' : 'outline'}
                    size="md"
                    className="!px-3"
                    onClick={() => {
                      trackEvent('compare_toggle', {
                        model: model.id,
                        active: !isCompared,
                      });
                      onToggleCompare(model.id);
                    }}
                    aria-pressed={isCompared}
                    aria-label={
                      isCompared
                        ? `Remove ${model.name} from compare`
                        : `Add ${model.name} to compare`
                    }
                  >
                    {isCompared ? (
                      <Check className="w-4 h-4 text-[#C8F24A]" aria-hidden="true" />
                    ) : (
                      <Scale className="w-4 h-4" aria-hidden="true" />
                    )}
                  </Button>
                </div>
                <p className="text-[11px] text-[#8B94A0] leading-snug">
                  Charging: {model.chargingTimeDisplay}
                </p>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Explicit range & pricing transparency footnote */}
      <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#8B94A0] border-t border-white/[0.06] pt-5">
        <p>{RANGE_DISCLAIMER}</p>
        <p className="shrink-0 text-[#F4F6F3]/80">{SITE_CONFIG.priceDisclaimer}</p>
      </div>
    </Section>
  );
}
