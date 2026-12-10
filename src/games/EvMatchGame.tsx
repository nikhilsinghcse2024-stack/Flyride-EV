import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  BatteryCharging,
  Bike,
  HardHat,
  KeyRound,
  Leaf,
  Pause,
  Play,
  PlugZap,
  Signpost,
  Sparkles,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { GameShareCard } from './GameShareCard';
import { playGameSound } from '../lib/sound';
import { trackEvent } from '../lib/analytics';
import { useReducedMotion } from '../hooks/useReducedMotion';

type Difficulty = 8 | 12 | 16;
type MatchPhase = 'TITLE' | 'PLAYING' | 'PAUSED' | 'COMPLETE';

interface CardItem {
  uid: number;
  iconKey: string;
  label: string;
  flipped: boolean;
  matched: boolean;
}

const ICONS = [
  { key: 'scooter', label: 'Scooter', Icon: Bike },
  { key: 'plug', label: 'Charger', Icon: PlugZap },
  { key: 'battery', label: 'Battery', Icon: BatteryCharging },
  { key: 'bolt', label: 'Volt', Icon: Zap },
  { key: 'leaf', label: 'Eco', Icon: Leaf },
  { key: 'helmet', label: 'Helmet', Icon: HardHat },
  { key: 'key', label: 'Smart Key', Icon: KeyRound },
  { key: 'sign', label: 'Agra Route', Icon: Signpost },
] as const;

function bestKeyFor(diff: Difficulty): string {
  return `flyrides_ev_match_best_${diff}`;
}

function readBestMoves(diff: Difficulty): number | null {
  try {
    const raw = window.localStorage.getItem(bestKeyFor(diff));
    const n = raw ? Number.parseInt(raw, 10) : 0;
    return Number.isFinite(n) && n > 0 ? n : null;
  } catch {
    return null;
  }
}

function writeBestMoves(diff: Difficulty, moves: number): void {
  try {
    window.localStorage.setItem(bestKeyFor(diff), String(moves));
  } catch {
    // Ignore storage unavailability
  }
}

function createDeck(cardCount: Difficulty): CardItem[] {
  const pairs = cardCount / 2;
  const chosen = ICONS.slice(0, pairs);
  const doubled = [...chosen, ...chosen].map((item, idx) => ({
    uid: idx,
    iconKey: item.key,
    label: item.label,
    flipped: false,
    matched: false,
  }));
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled;
}

export function EvMatchGame() {
  const { prefersReducedMotion } = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const confettiCanvasRef = useRef<HTMLCanvasElement>(null);

  const [difficulty, setDifficulty] = useState<Difficulty>(12);
  const [phase, setPhase] = useState<MatchPhase>('TITLE');
  const [cards, setCards] = useState<CardItem[]>(() => createDeck(12));
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [locked, setLocked] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [reducedFx, setReducedFx] = useState(prefersReducedMotion);
  const [bestMoves, setBestMoves] = useState<number | null>(() =>
    typeof window !== 'undefined' ? readBestMoves(12) : null
  );

  useEffect(() => {
    setBestMoves(readBestMoves(difficulty));
  }, [difficulty]);

  useEffect(() => {
    setReducedFx(prefersReducedMotion);
  }, [prefersReducedMotion]);

  const startMatch = useCallback(
    (diff: Difficulty = difficulty) => {
      setDifficulty(diff);
      setCards(createDeck(diff));
      setSelectedIndices([]);
      setMoves(0);
      setSeconds(0);
      setLocked(false);
      setPhase('PLAYING');
      trackEvent('game_start', { game: 'ev_match', cards: diff });
    },
    [difficulty]
  );

  // Game timer (only runs while PLAYING)
  useEffect(() => {
    if (phase !== 'PLAYING') return;
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  // Pause on hidden tab or scrolled offscreen
  useEffect(() => {
    const onVis = () => {
      if (document.visibilityState === 'hidden' && phase === 'PLAYING') {
        setPhase('PAUSED');
      }
    };
    document.addEventListener('visibilitychange', onVis);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting && phase === 'PLAYING') {
            setPhase('PAUSED');
          }
        }
      },
      { threshold: 0.15 }
    );
    if (wrapperRef.current) observer.observe(wrapperRef.current);

    return () => {
      document.removeEventListener('visibilitychange', onVis);
      observer.disconnect();
    };
  }, [phase]);

  // Confetti burst on COMPLETE (Canvas 60fps, skipped in reduced-motion mode)
  useEffect(() => {
    if (phase !== 'COMPLETE' || reducedFx) return;
    const canvas = confettiCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = 460;
    const h = 360;
    canvas.width = w;
    canvas.height = h;

    const particles = Array.from({ length: 48 }, () => ({
      x: w / 2,
      y: h / 2,
      vx: (Math.random() - 0.5) * 320,
      vy: (Math.random() - 0.75) * 300,
      size: 4 + Math.random() * 5,
      color: ['#C8F24A', '#3E8CFF', '#F4F6F3'][Math.floor(Math.random() * 3)],
      life: 1.6,
    }));

    let rafId = 0;
    let last = performance.now();
    const animate = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, w, h);

      let alive = false;
      for (const p of particles) {
        if (p.life <= 0) continue;
        alive = true;
        p.life -= dt;
        p.vy += 320 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }
      ctx.globalAlpha = 1;
      if (alive) rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [phase, reducedFx]);

  const handleCardTap = (index: number) => {
    if (phase !== 'PLAYING' || locked) return;
    const target = cards[index];
    if (!target || target.flipped || target.matched) return;

    playGameSound('flip', soundOn);
    const updated = cards.map((c, idx) =>
      idx === index ? { ...c, flipped: true } : c
    );
    setCards(updated);

    const nextSelected = [...selectedIndices, index];
    setSelectedIndices(nextSelected);

    if (nextSelected.length === 2) {
      const [firstIdx, secondIdx] = nextSelected;
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      setLocked(true);

      if (updated[firstIdx].iconKey === updated[secondIdx].iconKey) {
        playGameSound('match', soundOn);
        window.setTimeout(() => {
          setCards((prev) => {
            const matchedDeck = prev.map((c, idx) =>
              idx === firstIdx || idx === secondIdx ? { ...c, matched: true } : c
            );
            const allDone = matchedDeck.every((c) => c.matched);
            if (allDone) {
              playGameSound('win', soundOn);
              const existingBest = readBestMoves(difficulty);
              if (existingBest === null || nextMoves < existingBest) {
                writeBestMoves(difficulty, nextMoves);
                setBestMoves(nextMoves);
              }
              trackEvent('game_complete', {
                game: 'ev_match',
                moves: nextMoves,
                cards: difficulty,
              });
              setPhase('COMPLETE');
            }
            return matchedDeck;
          });
          setSelectedIndices([]);
          setLocked(false);
        }, 280);
      } else {
        window.setTimeout(() => {
          setCards((prev) =>
            prev.map((c, idx) =>
              idx === firstIdx || idx === secondIdx ? { ...c, flipped: false } : c
            )
          );
          setSelectedIndices([]);
          setLocked(false);
        }, 650);
      }
    }
  };

  return (
    <div ref={wrapperRef} className="space-y-4">
      {/* HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4 text-xs sm:text-sm font-mono tabular-nums">
          <div>
            <span className="text-[#8B94A0]">Moves </span>
            <span className="text-[#F4F6F3] font-semibold">{moves}</span>
          </div>
          <div>
            <span className="text-[#8B94A0]">Time </span>
            <span className="text-[#F4F6F3] font-semibold">{seconds}s</span>
          </div>
          <div>
            <span className="text-[#8B94A0]">Best </span>
            <span className="text-[#C8F24A] font-semibold">
              {bestMoves !== null ? `${bestMoves} moves` : '—'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-[#1B2028] p-1 rounded-full border border-white/10">
            {([8, 12, 16] as Difficulty[]).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => startMatch(d)}
                className={`px-2.5 py-1 rounded-full text-xs font-mono cursor-pointer transition-colors ${
                  difficulty === d
                    ? 'bg-[#C8F24A] text-[#0A0C10] font-semibold'
                    : 'text-[#8B94A0] hover:text-[#F4F6F3]'
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setSoundOn((v) => !v)}
            aria-label={soundOn ? 'Mute game sound' : 'Enable game sound'}
            aria-pressed={soundOn}
            className="w-10 h-10 rounded-full bg-[#1B2028] border border-white/10 text-[#F4F6F3] flex items-center justify-center hover:border-[#C8F24A]/60 cursor-pointer"
          >
            {soundOn ? (
              <Volume2 className="w-4 h-4 text-[#C8F24A]" aria-hidden="true" />
            ) : (
              <VolumeX className="w-4 h-4 text-[#8B94A0]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setReducedFx((v) => !v)}
            aria-label="Toggle reduced motion mode"
            aria-pressed={reducedFx}
            className={`w-10 h-10 rounded-full border flex items-center justify-center cursor-pointer ${
              reducedFx
                ? 'bg-[#C8F24A]/15 border-[#C8F24A]/50 text-[#C8F24A]'
                : 'bg-[#1B2028] border-white/10 text-[#8B94A0]'
            }`}
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
          </button>

          {phase === 'PLAYING' && (
            <button
              type="button"
              onClick={() => setPhase('PAUSED')}
              aria-label="Pause EV Match"
              className="w-10 h-10 rounded-full bg-[#1B2028] border border-white/10 text-[#F4F6F3] flex items-center justify-center hover:border-[#C8F24A]/60 cursor-pointer"
            >
              <Pause className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Card Grid Arena */}
      <div className="relative mx-auto max-w-[460px] min-h-[290px] sm:min-h-[340px] rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 bg-[#0A0C10] p-3 sm:p-5 flex items-center justify-center">
        <div
          className={`grid gap-2 sm:gap-3 w-full ${
            difficulty === 8 ? 'grid-cols-4' : 'grid-cols-4'
          }`}
        >
          {cards.map((card, idx) => {
            const IconMeta =
              ICONS.find((i) => i.key === card.iconKey) ?? ICONS[0];
            const IconComp = IconMeta.Icon;
            const revealed = card.flipped || card.matched;

            return (
              <button
                key={card.uid}
                type="button"
                onClick={() => handleCardTap(idx)}
                disabled={phase !== 'PLAYING' || revealed || locked}
                aria-label={
                  revealed ? `${card.label} card` : `Hidden card ${idx + 1}`
                }
                className={`aspect-square min-h-[52px] rounded-xl sm:rounded-2xl border flex flex-col items-center justify-center gap-1 select-none cursor-pointer touch-manipulation ${
                  reducedFx ? 'transition-opacity duration-150' : 'transition-all duration-200'
                } ${
                  card.matched
                    ? 'bg-[#C8F24A]/15 border-[#C8F24A] text-[#C8F24A]'
                    : revealed
                      ? 'bg-[#1B2028] border-[#3E8CFF] text-[#F4F6F3]'
                      : 'bg-[#12161C] border-white/10 hover:border-[#C8F24A]/50 text-[#8B94A0]'
                }`}
                style={
                  !reducedFx && revealed
                    ? { transform: 'rotateY(0deg) scale(1)' }
                    : !reducedFx
                      ? { transform: 'rotateY(0deg) scale(0.98)' }
                      : undefined
                }
              >
                {revealed ? (
                  <>
                    <IconComp className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
                    <span className="text-[10px] font-medium truncate max-w-[90%]">
                      {card.label}
                    </span>
                  </>
                ) : (
                  <Zap className="w-4 h-4 text-white/25" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {phase === 'TITLE' && (
          <div className="absolute inset-0 bg-[#0A0C10]/85 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center">
            <p className="text-xs font-mono text-[#C8F24A]">Memory Flip · 8 / 12 / 16</p>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F6F3] mt-1">
              EV Match
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-[#8B94A0] max-w-xs leading-relaxed">
              Match pairs of electric scooter icons in as few moves as possible.
            </p>
            <Button
              variant="primary"
              size="md"
              onClick={() => startMatch(difficulty)}
              className="mt-5"
            >
              <Play className="w-4 h-4" aria-hidden="true" />
              <span>Start Match ({difficulty} cards)</span>
            </Button>
          </div>
        )}

        {phase === 'PAUSED' && (
          <div className="absolute inset-0 bg-[#0A0C10]/85 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center">
            <h3 className="font-display text-2xl font-semibold text-[#F4F6F3]">Paused</h3>
            <p className="mt-1 text-xs text-[#8B94A0]">
              {moves} moves · {seconds}s elapsed
            </p>
            <div className="mt-5 flex items-center gap-3">
              <Button variant="primary" size="md" onClick={() => setPhase('PLAYING')}>
                <Play className="w-4 h-4" aria-hidden="true" />
                <span>Resume</span>
              </Button>
              <Button
                variant="secondary"
                size="md"
                onClick={() => startMatch(difficulty)}
              >
                Restart
              </Button>
            </div>
          </div>
        )}

        {phase === 'COMPLETE' && (
          <div className="absolute inset-0 bg-[#0A0C10]/85 backdrop-blur-sm flex items-center justify-center p-4">
            {!reducedFx && (
              <canvas
                ref={confettiCanvasRef}
                aria-hidden="true"
                className="absolute inset-0 w-full h-full pointer-events-none"
              />
            )}
            <div className="relative z-10 w-full flex justify-center">
              <GameShareCard
                gameName="EV Match"
                scoreLabel={`${moves} moves (${seconds}s)`}
                scoreValue={`${moves} moves`}
                bestLabel={
                  bestMoves !== null ? `Best ${bestMoves} moves` : `${difficulty} cards`
                }
                shareText={`I finished EV Match (${difficulty} cards) in ${moves} moves at Flyrides! Can you beat me?`}
                onPlayAgain={() => startMatch(difficulty)}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
