import React, { useState } from 'react';
import { Calculator, Compass, Fuel, HelpCircle } from 'lucide-react';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { SavingsCalculator } from '../tools/SavingsCalculator';
import { RangeEstimator } from '../tools/RangeEstimator';
import { EmiCalculator } from '../tools/EmiCalculator';
import { FindMyScooterQuiz } from '../tools/FindMyScooterQuiz';

interface ToolsSectionProps {
  onBookModel: (modelId: string) => void;
  onReserveModel?: (modelId: string, colorId: string, variantId: string) => void;
}

type ToolTab = 'savings' | 'range' | 'emi' | 'quiz';

const TABS: { id: ToolTab; label: string; icon: React.ComponentType<{ className?: string }> }[] =
  [
    { id: 'savings', label: 'Running-Cost Savings', icon: Fuel },
    { id: 'range', label: 'Real-World Range', icon: Compass },
    { id: 'emi', label: 'EMI Calculator', icon: Calculator },
    { id: 'quiz', label: 'Find My Scooter', icon: HelpCircle },
  ];

export function ToolsSection({ onBookModel, onReserveModel }: ToolsSectionProps) {
  const [activeTab, setActiveTab] = useState<ToolTab>('savings');

  return (
    <Section
      id="tools"
      number="03"
      eyebrow="Interactive Tools"
      title="Honest numbers before you visit."
      subtitle="Calculate running costs, test conservative real-world range bands, preview indicative EMIs from published retail prices, or match a Flyrides scooter to your ride."
    >
      {/* Segmented Tool Selector */}
      <div
        role="tablist"
        aria-label="EV planning tools"
        className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-6"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#C8F24A] text-[#0A0C10] border-[#C8F24A]'
                  : 'bg-[#12161C] text-[#8B94A0] border-white/10 hover:text-[#F4F6F3] hover:border-white/25'
              }`}
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      <Card>
        {activeTab === 'savings' && <SavingsCalculator />}
        {activeTab === 'range' && <RangeEstimator />}
        {activeTab === 'emi' && <EmiCalculator />}
        {activeTab === 'quiz' && (
          <FindMyScooterQuiz
            onBookModel={onBookModel}
            onReserveModel={onReserveModel}
          />
        )}
      </Card>
    </Section>
  );
}
