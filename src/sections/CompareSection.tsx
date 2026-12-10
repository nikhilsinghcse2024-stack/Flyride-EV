import React, { useState } from 'react';
import { Check, Eye } from 'lucide-react';
import { RANGE_DISCLAIMER, SCOOTER_MODELS, SITE_CONFIG } from '../data/site';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { RangeDisclaimerTooltip } from '../components/ui/RangeDisclaimerTooltip';
import type { ScooterModel } from '../types';

interface CompareSectionProps {
  selectedIds: string[];
  onToggleId: (id: string) => void;
  onBookModel: (id: string) => void;
}

type SpecRow = {
  key: string;
  label: string;
  hasRangeTooltip?: boolean;
  getValue: (m: ScooterModel) => string;
};

const SPEC_ROWS: SpecRow[] = [
  {
    key: 'price-no-bat',
    label: 'Price (Without Battery)',
    getValue: (m) => m.variants[0]?.priceDisplay ?? '—',
  },
  {
    key: 'price-60-26',
    label: 'Price (60V / 26Ah Li-Ion)',
    getValue: (m) => m.variants[1]?.priceDisplay ?? '—',
  },
  {
    key: 'motor',
    label: 'Motor',
    getValue: (m) => m.motorDisplay,
  },
  {
    key: 'top-speed',
    label: 'Top Speed',
    getValue: (m) => m.topSpeedDisplay,
  },
  {
    key: 'speed-modes',
    label: 'Speed Modes',
    getValue: (m) => m.speedModesDisplay,
  },
  {
    key: 'range',
    label: 'Listed Range',
    hasRangeTooltip: true,
    getValue: (m) => `${m.rangeClaimedDisplay} (${m.rangeBandsDisplay})`,
  },
  {
    key: 'battery-options',
    label: 'Battery Options',
    getValue: (m) => m.batteryOptionsDisplay,
  },
  {
    key: 'battery-capacities',
    label: 'Battery Capacities',
    getValue: (m) => m.batteryCapacitiesDisplay,
  },
  {
    key: 'charging',
    label: 'Charging Time',
    getValue: (m) => m.chargingTimeDisplay,
  },
  {
    key: 'ground-clearance',
    label: 'Ground Clearance',
    getValue: (m) => m.groundClearanceDisplay,
  },
  {
    key: 'max-load',
    label: 'Max Load',
    getValue: (m) => m.maxLoadDisplay,
  },
  {
    key: 'gradeability',
    label: 'Gradeability',
    getValue: (m) => m.gradeabilityDisplay,
  },
  {
    key: 'front-suspension',
    label: 'Front Suspension',
    getValue: (m) => m.frontSuspensionDisplay,
  },
  {
    key: 'rear-suspension',
    label: 'Rear Suspension',
    getValue: (m) => m.rearSuspensionDisplay,
  },
  {
    key: 'brakes',
    label: 'Brakes',
    getValue: (m) => m.brakesDisplay,
  },
  {
    key: 'wheels',
    label: 'Wheels & Tyres',
    getValue: (m) => m.wheelsTyresDisplay,
  },
  {
    key: 'dimensions',
    label: 'Dimensions (L × W × H)',
    getValue: (m) => m.dimensionsDisplay,
  },
  {
    key: 'weight',
    label: 'Curb Weight',
    getValue: (m) => m.curbWeightDisplay,
  },
  {
    key: 'lighting',
    label: 'Lighting',
    getValue: (m) => m.lightingDisplay,
  },
  {
    key: 'display',
    label: 'Display & Console',
    getValue: (m) => m.displayConsole,
  },
  {
    key: 'safety',
    label: 'Safety & Features',
    getValue: (m) => m.safetyFeaturesDisplay,
  },
  {
    key: 'warranty',
    label: 'Warranty',
    getValue: (m) => m.warrantyDisplay,
  },
];

export function CompareSection({
  selectedIds,
  onToggleId,
  onBookModel,
}: CompareSectionProps) {
  const [highlightDiffs, setHighlightDiffs] = useState(true);

  const selectedModels = SCOOTER_MODELS.filter((m) => selectedIds.includes(m.id)).slice(
    0,
    3
  );

  return (
    <Section
      id="compare"
      number="02"
      eyebrow="Compare Models"
      title="Side-by-side specifications."
      subtitle="Select up to 3 models across Eric, Scout, Stork, and Myna to inspect where chassis clearance, load rating, battery options, and retail pricing differ."
      action={
        <button
          type="button"
          onClick={() => setHighlightDiffs((v) => !v)}
          aria-pressed={highlightDiffs}
          className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full border text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
            highlightDiffs
              ? 'bg-[#C8F24A]/15 border-[#C8F24A]/50 text-[#C8F24A]'
              : 'bg-[#12161C] border-white/10 text-[#8B94A0] hover:text-[#F4F6F3]'
          }`}
        >
          <Eye className="w-4 h-4" aria-hidden="true" />
          <span>{highlightDiffs ? 'Differences highlighted' : 'Highlight differences'}</span>
        </button>
      }
    >
      {/* Model Selector Bar */}
      <div className="flex flex-wrap items-center gap-2.5 mb-6">
        <span className="text-xs text-[#8B94A0] mr-2">Select up to 3:</span>
        {SCOOTER_MODELS.map((model) => {
          const active = selectedModels.some((m) => m.id === model.id);
          return (
            <button
              key={model.id}
              type="button"
              onClick={() => onToggleId(model.id)}
              aria-pressed={active}
              className={`inline-flex items-center gap-2 min-h-[40px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-[#C8F24A] text-[#0A0C10] border-[#C8F24A]'
                  : 'bg-[#12161C] text-[#F4F6F3] border-white/10 hover:border-white/30'
              }`}
            >
              {active && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
              <span>{model.name}</span>
            </button>
          );
        })}
      </div>

      {selectedModels.length === 0 ? (
        <Card className="text-center py-12">
          <p className="text-[#8B94A0] text-sm">
            Select at least one model above to view the comparison table.
          </p>
        </Card>
      ) : (
        <div className="rounded-2xl sm:rounded-3xl bg-[#12161C] border border-[#1B2028] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-[#151A22]">
                  <th className="sticky left-0 z-10 bg-[#151A22] p-3 sm:p-5 text-xs font-medium text-[#8B94A0] w-[150px] sm:w-[220px] border-r border-white/[0.06]">
                    Specification
                  </th>
                  {selectedModels.map((model) => (
                    <th key={model.id} className="p-3 sm:p-5 min-w-[145px]">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <div className="font-display text-sm sm:text-lg font-semibold text-[#F4F6F3]">
                            {model.name}
                          </div>
                          <div className="text-[11px] sm:text-xs font-mono text-[#C8F24A] tabular-nums mt-0.5">
                            From {model.variants[0]?.priceDisplay}
                          </div>
                        </div>
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => onBookModel(model.id)}
                          className="!min-h-[36px] !px-3 self-start sm:self-auto"
                        >
                          Ride
                        </Button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-xs sm:text-sm">
                {SPEC_ROWS.map((row) => {
                  const values = selectedModels.map((m) => row.getValue(m));
                  const hasDifference =
                    selectedModels.length > 1 && new Set(values).size > 1;
                  const rowHighlight = highlightDiffs && hasDifference;

                  return (
                    <tr
                      key={row.key}
                      className={
                        rowHighlight ? 'bg-[#C8F24A]/[0.04]' : 'hover:bg-white/[0.02]'
                      }
                    >
                      <th
                        scope="row"
                        className="sticky left-0 z-10 bg-[#12161C] p-3 sm:p-5 font-medium text-xs sm:text-sm text-[#8B94A0] align-top border-r border-white/[0.06]"
                      >
                        <div className="flex flex-wrap items-center gap-1">
                          <span>{row.label}</span>
                          {row.hasRangeTooltip && <RangeDisclaimerTooltip />}
                          {rowHighlight && (
                            <span className="text-[10px] font-mono text-[#C8F24A]">
                              · differs
                            </span>
                          )}
                        </div>
                      </th>
                      {selectedModels.map((model) => (
                        <td
                          key={`${row.key}-${model.id}`}
                          className={`p-3 sm:p-5 align-top font-mono text-xs sm:text-sm tabular-nums ${
                            rowHighlight ? 'text-[#F4F6F3]' : 'text-[#F4F6F3]/85'
                          }`}
                        >
                          {row.getValue(model)}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="px-4 sm:px-5 py-3.5 sm:py-4 border-t border-white/[0.06] space-y-1 text-xs text-[#8B94A0]">
            <p>{RANGE_DISCLAIMER}</p>
            <p>{SITE_CONFIG.priceDisclaimer}</p>
          </div>
        </div>
      )}
    </Section>
  );
}
