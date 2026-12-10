import React, { useState } from 'react';
import { OWNERSHIP_GUIDES } from '../data/site';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';

export function GuideSection() {
  const [activeTabId, setActiveTabId] = useState(OWNERSHIP_GUIDES[0].id);
  const currentTab =
    OWNERSHIP_GUIDES.find((t) => t.id === activeTabId) ?? OWNERSHIP_GUIDES[0];

  return (
    <Section
      id="guide"
      number="07"
      eyebrow="Charging and Ownership Guide"
      title={
        <>
          Simple habits for{' '}
          <span className="text-[#C8F24A]">longer battery life.</span>
        </>
      }
      subtitle="General electric two-wheeler charging and riding care. Always follow the specific owner’s manual provided with your scooter."
    >
      {/* Tabs matching Tools & Service theme */}
      <div
        role="tablist"
        aria-label="Ownership guide topics"
        className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-6"
      >
        {OWNERSHIP_GUIDES.map((tab) => {
          const active = tab.id === currentTab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setActiveTabId(tab.id)}
              className={`min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#C8F24A] text-[#0A0C10] border-[#C8F24A]'
                  : 'bg-[#12161C] text-[#8B94A0] border-white/10 hover:text-[#F4F6F3] hover:border-white/25'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <Card>
        <div className="mb-6 pb-4 border-b border-white/[0.08]">
          <h3 className="font-display text-xl font-semibold text-[#F4F6F3]">
            {currentTab.label}
          </h3>
          <p className="text-sm text-[#8B94A0] mt-1">{currentTab.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {currentTab.points.map((pt, idx) => (
            <div
              key={pt.title}
              className="rounded-2xl bg-[#0A0C10] border border-white/[0.08] p-5"
            >
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs text-[#C8F24A] tabular-nums shrink-0">
                  0{idx + 1}
                </span>
                <h4 className="font-display text-base font-semibold text-[#F4F6F3]">
                  {pt.title}
                </h4>
              </div>
              <p className="mt-2 text-sm text-[#8B94A0] leading-relaxed">
                {pt.detail}
              </p>
            </div>
          ))}
        </div>
      </Card>
    </Section>
  );
}
