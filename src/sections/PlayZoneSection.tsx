import React, { useState } from 'react';
import { Gamepad2, Grid2x2 } from 'lucide-react';
import { Section } from '../components/ui/Section';
import { Card } from '../components/ui/Card';
import { VoltDashGame } from '../games/VoltDashGame';
import { EvMatchGame } from '../games/EvMatchGame';

export function PlayZoneSection() {
  const [activeGame, setActiveGame] = useState<'volt-dash' | 'ev-match'>('volt-dash');

  return (
    <Section
      id="play"
      number="04"
      eyebrow="Play Zone"
      title={
        <>
          Charge up.{' '}
          <span className="text-[#C8F24A]">Two mini EV games.</span>
        </>
      }
      subtitle="Built with pure HTML Canvas and SVG—works cleanly with touch on mobile or keyboard on desktop, pauses automatically when you switch tabs or scroll away."
      action={
        <div
          role="tablist"
          aria-label="Choose a mini game"
          className="inline-flex items-center gap-1.5 p-1 rounded-full bg-[#12161C] border border-white/10"
        >
          <button
            role="tab"
            type="button"
            aria-selected={activeGame === 'volt-dash'}
            onClick={() => setActiveGame('volt-dash')}
            className={`inline-flex items-center gap-2 min-h-[40px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
              activeGame === 'volt-dash'
                ? 'bg-[#C8F24A] text-[#0A0C10]'
                : 'text-[#8B94A0] hover:text-[#F4F6F3]'
            }`}
          >
            <Gamepad2 className="w-4 h-4" aria-hidden="true" />
            <span>Volt Dash</span>
          </button>

          <button
            role="tab"
            type="button"
            aria-selected={activeGame === 'ev-match'}
            onClick={() => setActiveGame('ev-match')}
            className={`inline-flex items-center gap-2 min-h-[40px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
              activeGame === 'ev-match'
                ? 'bg-[#C8F24A] text-[#0A0C10]'
                : 'text-[#8B94A0] hover:text-[#F4F6F3]'
            }`}
          >
            <Grid2x2 className="w-4 h-4" aria-hidden="true" />
            <span>EV Match</span>
          </button>
        </div>
      }
    >
      <Card className="max-w-2xl mx-auto">
        {activeGame === 'volt-dash' ? <VoltDashGame /> : <EvMatchGame />}
      </Card>
    </Section>
  );
}
