import React from 'react';
import { MessageCircle, RotateCcw, Trophy } from 'lucide-react';
import { SCOOTER_MODELS, SITE_CONFIG } from '../data/site';
import { buildWhatsAppUrl, trackEvent } from '../lib/analytics';
import { Button } from '../components/ui/Button';
import { ImageWithFallback } from '../components/ui/ImageWithFallback';

interface GameShareCardProps {
  gameName: 'Volt Dash' | 'EV Match';
  scoreLabel: string;
  scoreValue: string;
  bestLabel: string;
  shareText: string;
  onPlayAgain: () => void;
}

export function GameShareCard({
  gameName,
  scoreLabel,
  scoreValue,
  bestLabel,
  shareText,
  onPlayAgain,
}: GameShareCardProps) {
  const featuredModel =
    gameName === 'Volt Dash'
      ? SCOOTER_MODELS[0]
      : SCOOTER_MODELS[2] ?? SCOOTER_MODELS[0];
  const featuredPhoto = featuredModel.colors[0].image;

  const waShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `${shareText} ${SITE_CONFIG.siteUrlPlaceholder}`
  )}`;

  const showroomWaUrl = buildWhatsAppUrl(
    SITE_CONFIG.contact.whatsappDigits,
    `Hi Flyrides, I just played ${gameName} (${scoreLabel}: ${scoreValue}) and would like to book a real test ride!`
  );

  return (
    <div className="w-full max-w-sm rounded-2xl bg-[#12161C]/95 border border-white/15 p-5 sm:p-6 text-center shadow-2xl">
      <div className="flex items-center justify-center gap-3">
        <div className="w-11 h-11 rounded-full bg-[#C8F24A]/15 border border-[#C8F24A]/40 text-[#C8F24A] flex items-center justify-center">
          <Trophy className="w-5 h-5" aria-hidden="true" />
        </div>
        <div className="w-14 h-11 rounded-xl bg-white p-1 overflow-hidden border border-white/20">
          <ImageWithFallback
            image={featuredPhoto}
            fallbackLabel={featuredModel.name}
            imgClassName="w-full h-full object-contain"
          />
        </div>
      </div>

      <p className="mt-3 text-xs text-[#8B94A0]">{gameName} complete</p>
      <p className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#F4F6F3] font-mono tabular-nums">
        {scoreValue}
      </p>
      <p className="mt-1 text-xs text-[#C8F24A] font-mono tabular-nums">
        {scoreLabel} · {bestLabel}
      </p>

      {SITE_CONFIG.games.rewardEnabled && SITE_CONFIG.games.rewardMessage && (
        <p className="mt-3 text-xs text-[#F4F6F3] bg-[#1B2028] rounded-xl p-2.5 border border-white/10">
          {SITE_CONFIG.games.rewardMessage}
        </p>
      )}

      <div className="mt-5 flex flex-col gap-2.5">
        <Button variant="primary" size="md" onClick={onPlayAgain} className="w-full">
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>Play again</span>
        </Button>

        <a
          href={waShareUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent('whatsapp_click', { source: `share_${gameName.toLowerCase()}` })
          }
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-[#1B2028] border border-white/15 hover:border-[#C8F24A]/60 text-sm font-medium text-[#F4F6F3] transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4 text-[#C8F24A]" aria-hidden="true" />
          <span>Share on WhatsApp</span>
        </a>

        <a
          href={showroomWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-[#8B94A0] hover:text-[#C8F24A] transition-colors py-1"
        >
          Or message {SITE_CONFIG.brandName} showroom
        </a>
      </div>
    </div>
  );
}
