import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/site';
import { Section } from '../components/ui/Section';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <Section
      id="faq"
      number="12"
      eyebrow="Frequently Asked Questions"
      title="Straight answers before you ride."
      subtitle="Model specifications, warranty terms, charging durations, and dealership details — confirm current prices and regional registration rules directly with our Agra showroom."
    >
      <div className="max-w-3xl divide-y divide-white/[0.08] border-y border-white/[0.08]">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
              >
                <span className="font-display text-base sm:text-lg font-medium text-[#F4F6F3] group-hover:text-[#C8F24A] transition-colors">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#8B94A0] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#C8F24A]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div className="pb-5 pr-8 text-sm text-[#8B94A0] leading-relaxed">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Section>
  );
}
