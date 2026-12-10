import React from 'react';
import { SITE_CONFIG, WHY_FLYRIDES_CARDS } from '../data/site';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';

export function WhySection() {
  return (
    <Section
      id="why-flyrides"
      number="08"
      eyebrow="Why Flyrides"
      title="Practical guidance, genuine scooters, local service."
      subtitle="Built around the real themes Agra riders mention when visiting our Kamla Nagar showroom."
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {WHY_FLYRIDES_CARDS.map((card, index) => {
          const colSpan =
            index === 0 || index === 3 ? 'md:col-span-7' : 'md:col-span-5';
          return (
            <Card key={card.id} className={`${colSpan} flex flex-col justify-between gap-6`}>
              <div>
                <p className="text-xs font-mono text-[#C8F24A]">{card.tag}</p>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F4F6F3] mt-2">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#8B94A0] leading-relaxed">
                  {card.description}
                </p>
              </div>
              {index === 0 && (
                <div className="pt-4 border-t border-white/[0.06] text-xs text-[#8B94A0]">
                  Showroom team note: {SITE_CONFIG.team[0].name} · {SITE_CONFIG.team[0].role}
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
