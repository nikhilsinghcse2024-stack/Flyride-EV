import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { GameShareCard } from './GameShareCard';
import { playGameSound } from '../lib/sound';
import { trackEvent } from '../lib/analytics';
import { useReducedMotion } from '../hooks/useReducedMotion';

type GamePhase = 'TITLE' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';
type ObstacleKind = 'pothole' | 'cow' | 'auto' | 'bolt';

interface Entity {
  lane: number; // 0, 1, 2
  y: number;
  kind: ObstacleKind;
  collected?: boolean;
}

const BEST_SCORE_KEY = 'flyrides_volt_dash_best';

function readBestScore(): number {
  try {
    const raw = window.localStorage.getItem(BEST_SCORE_KEY);
    const parsed = raw ? Number.parseInt(raw, 10) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function writeBestScore(score: number): void {
  try {
    window.localStorage.setItem(BEST_SCORE_KEY, String(score));
  } catch {
    // Ignore storage unavailability
  }
}

export function VoltDashGame() {
  const { prefersReducedMotion } = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [phase, setPhase] = useState<GamePhase>('TITLE');
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState<number>(() =>
    typeof window !== 'undefined' ? readBestScore() : 0
  );
  const [battery, setBattery] = useState(100);
  const [combo, setCombo] = useState(1);
  const [soundOn, setSoundOn] = useState(false);
  const [reducedFx, setReducedFx] = useState(prefersReducedMotion);

  // Mutable simulation refs for 60fps loop without React re-render lag
  const phaseRef = useRef<GamePhase>('TITLE');
  const soundRef = useRef(false);
  const reducedFxRef = useRef(prefersReducedMotion);
  const stateRef = useRef({
    lane: 1,
    visualX: 1,
    battery: 100,
    score: 0,
    combo: 1,
    speed: 250,
    roadOffset: 0,
    spawnTimer: 0,
    flashTimer: 0,
    entities: [] as Entity[],
    touchStartX: null as number | null,
  });

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    soundRef.current = soundOn;
  }, [soundOn]);

  useEffect(() => {
    reducedFxRef.current = reducedFx;
  }, [reducedFx]);

  useEffect(() => {
    setReducedFx(prefersReducedMotion);
  }, [prefersReducedMotion]);

  const startGame = useCallback(() => {
    stateRef.current = {
      lane: 1,
      visualX: 1,
      battery: 100,
      score: 0,
      combo: 1,
      speed: 260,
      roadOffset: 0,
      spawnTimer: 0.4,
      flashTimer: 0,
      entities: [],
      touchStartX: null,
    };
    setScore(0);
    setBattery(100);
    setCombo(1);
    setPhase('PLAYING');
    trackEvent('game_start', { game: 'volt_dash' });
  }, []);

  const moveLane = useCallback((delta: -1 | 1) => {
    if (phaseRef.current !== 'PLAYING') return;
    stateRef.current.lane = Math.max(0, Math.min(2, stateRef.current.lane + delta));
  }, []);

  // Keyboard controls
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (phaseRef.current !== 'PLAYING') return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        moveLane(-1);
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        moveLane(1);
      } else if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
        setPhase('PAUSED');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [moveLane]);

  // Pause automatically when tab is hidden OR scrolled off-screen
  useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState === 'hidden' && phaseRef.current === 'PLAYING') {
        setPhase('PAUSED');
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting && phaseRef.current === 'PLAYING') {
            setPhase('PAUSED');
          }
        }
      },
      { threshold: 0.15 }
    );
    if (wrapperRef.current) observer.observe(wrapperRef.current);

    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      observer.disconnect();
    };
  }, []);

  // Main 60fps Canvas Loop (only ticks while PLAYING)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 460;
    const height = 420;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const drawScene = () => {
      const s = stateRef.current;
      const laneWidth = 108;
      const roadLeft = (width - laneWidth * 3) / 2;
      const playerY = height - 76;

      // Sky / background
      ctx.fillStyle = '#0A0C10';
      ctx.fillRect(0, 0, width, height);

      // Road surface
      ctx.fillStyle = '#141922';
      ctx.fillRect(roadLeft, 0, laneWidth * 3, height);

      // Curbs
      ctx.fillStyle = '#1B2028';
      ctx.fillRect(roadLeft - 8, 0, 8, height);
      ctx.fillRect(roadLeft + laneWidth * 3, 0, 8, height);

      // Dashed lane dividers
      ctx.strokeStyle = 'rgba(244, 246, 243, 0.18)';
      ctx.lineWidth = 2;
      ctx.setLineDash([20, 22]);
      ctx.lineDashOffset = -s.roadOffset;
      for (let i = 1; i <= 2; i++) {
        const lx = roadLeft + laneWidth * i;
        ctx.beginPath();
        ctx.moveTo(lx, 0);
        ctx.lineTo(lx, height);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Draw entities
      for (const ent of s.entities) {
        if (ent.collected) continue;
        const cx = roadLeft + ent.lane * laneWidth + laneWidth / 2;
        const cy = ent.y;

        if (ent.kind === 'bolt') {
          // Volt energy bolt
          if (!reducedFxRef.current) {
            ctx.fillStyle = 'rgba(200, 242, 74, 0.18)';
            ctx.beginPath();
            ctx.arc(cx, cy, 20, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = '#C8F24A';
          ctx.beginPath();
          ctx.moveTo(cx + 4, cy - 14);
          ctx.lineTo(cx - 8, cy + 2);
          ctx.lineTo(cx, cy + 2);
          ctx.lineTo(cx - 4, cy + 14);
          ctx.lineTo(cx + 8, cy - 2);
          ctx.lineTo(cx, cy - 2);
          ctx.closePath();
          ctx.fill();
        } else if (ent.kind === 'pothole') {
          ctx.fillStyle = '#07090C';
          ctx.strokeStyle = '#8B94A0';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(cx, cy, 22, 12, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else if (ent.kind === 'cow') {
          // Friendly flat-style roadside cow
          ctx.fillStyle = '#EAE6DF';
          ctx.beginPath();
          ctx.roundRect(cx - 22, cy - 13, 44, 24, 10);
          ctx.fill();
          // Spots
          ctx.fillStyle = '#4B5563';
          ctx.beginPath();
          ctx.arc(cx - 7, cy - 2, 6, 0, Math.PI * 2);
          ctx.arc(cx + 9, cy + 2, 5, 0, Math.PI * 2);
          ctx.fill();
          // Head & horns
          ctx.fillStyle = '#F4F6F3';
          ctx.beginPath();
          ctx.arc(cx + 21, cy - 4, 8, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#D6D3CD';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(cx + 18, cy - 10);
          ctx.lineTo(cx + 15, cy - 16);
          ctx.moveTo(cx + 24, cy - 10);
          ctx.lineTo(cx + 27, cy - 16);
          ctx.stroke();
        } else if (ent.kind === 'auto') {
          // Friendly green-yellow auto-rickshaw
          ctx.fillStyle = '#1E7A46';
          ctx.beginPath();
          ctx.roundRect(cx - 22, cy - 24, 44, 46, 10);
          ctx.fill();
          // Yellow roof canopy
          ctx.fillStyle = '#FACC15';
          ctx.beginPath();
          ctx.roundRect(cx - 19, cy - 18, 38, 26, 7);
          ctx.fill();
          // Windshield
          ctx.fillStyle = '#0A0C10';
          ctx.fillRect(cx - 14, cy + 10, 28, 7);
        }
      }

      // Draw player electric scooter
      const px = roadLeft + s.visualX * laneWidth + laneWidth / 2;
      const flashing = s.flashTimer > 0 && Math.floor(s.flashTimer * 14) % 2 === 0;

      if (!flashing) {
        if (!reducedFxRef.current) {
          ctx.fillStyle = 'rgba(200, 242, 74, 0.16)';
          ctx.beginPath();
          ctx.ellipse(px, playerY + 8, 22, 30, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        // Rear & front wheels
        ctx.fillStyle = '#090B0E';
        ctx.fillRect(px - 4, playerY + 12, 8, 16);
        ctx.fillRect(px - 4, playerY - 26, 8, 14);
        // Scooter body
        ctx.fillStyle = '#F4F6F3';
        ctx.beginPath();
        ctx.roundRect(px - 13, playerY - 16, 26, 36, 10);
        ctx.fill();
        // Seat
        ctx.fillStyle = '#1B2028';
        ctx.beginPath();
        ctx.roundRect(px - 9, playerY - 4, 18, 20, 6);
        ctx.fill();
        // Handlebar & Volt headlamp
        ctx.strokeStyle = '#8B94A0';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(px - 16, playerY - 14);
        ctx.lineTo(px + 16, playerY - 14);
        ctx.stroke();
        ctx.fillStyle = '#C8F24A';
        ctx.beginPath();
        ctx.roundRect(px - 7, playerY - 22, 14, 5, 2);
        ctx.fill();
      }
    };

    drawScene();

    if (phase !== 'PLAYING') return;

    let rafId = 0;
    let lastTime = performance.now();
    let hudSyncCounter = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const s = stateRef.current;
      s.speed = Math.min(540, s.speed + dt * 6.5);
      s.roadOffset = (s.roadOffset + s.speed * dt) % 42;
      s.flashTimer = Math.max(0, s.flashTimer - dt);

      // Smooth lane lerp
      if (reducedFxRef.current) {
        s.visualX = s.lane;
      } else {
        s.visualX += (s.lane - s.visualX) * Math.min(1, dt * 16);
      }

      // Passive drain + distance score
      s.battery = Math.max(0, s.battery - dt * 4.4);
      s.score += dt * 15 * s.combo;

      // Spawn entities
      s.spawnTimer -= dt;
      if (s.spawnTimer <= 0) {
        const interval = Math.max(0.42, 0.95 - (s.speed - 260) / 700);
        s.spawnTimer = interval;

        const lane = Math.floor(Math.random() * 3);
        const roll = Math.random();
        let kind: ObstacleKind = 'bolt';
        if (roll < 0.42) kind = 'bolt';
        else if (roll < 0.63) kind = 'pothole';
        else if (roll < 0.82) kind = 'cow';
        else kind = 'auto';

        s.entities.push({ lane, y: -36, kind });
      }

      // Move & collide
      const playerY = height - 76;
      for (const ent of s.entities) {
        ent.y += s.speed * dt;
        if (!ent.collected && ent.lane === s.lane && Math.abs(ent.y - playerY) < 34) {
          ent.collected = true;
          if (ent.kind === 'bolt') {
            s.battery = Math.min(100, s.battery + 15);
            s.combo = Math.min(5, s.combo + 1);
            s.score += 40 * s.combo;
            playGameSound('bolt', soundRef.current);
          } else {
            s.battery = Math.max(0, s.battery - 22);
            s.combo = 1;
            s.flashTimer = 0.65;
            playGameSound('bump', soundRef.current);
          }
        }
      }
      s.entities = s.entities.filter((e) => e.y < height + 60 && !e.collected);

      drawScene();

      hudSyncCounter++;
      if (hudSyncCounter % 4 === 0 || s.battery <= 0) {
        const roundedScore = Math.floor(s.score);
        setScore(roundedScore);
        setBattery(Math.round(s.battery));
        setCombo(s.combo);

        if (s.battery <= 0) {
          playGameSound('gameover', soundRef.current);
          setBestScore((prev) => {
            const nextBest = Math.max(prev, roundedScore);
            writeBestScore(nextBest);
            return nextBest;
          });
          trackEvent('game_complete', {
            game: 'volt_dash',
            score: roundedScore,
          });
          setPhase('GAME_OVER');
          return;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [phase]);

  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (phase !== 'PLAYING') return;
    stateRef.current.touchStartX = e.clientX;
  };

  const handleCanvasPointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (phase !== 'PLAYING') return;
    const startX = stateRef.current.touchStartX;
    stateRef.current.touchStartX = null;

    if (startX !== null && Math.abs(e.clientX - startX) > 22) {
      moveLane(e.clientX > startX ? 1 : -1);
      return;
    }

    // Tap left/right half of canvas
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    moveLane(relX < rect.width / 2 ? -1 : 1);
  };

  return (
    <div ref={wrapperRef} className="space-y-4">
      {/* Top Game HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4 text-xs sm:text-sm font-mono tabular-nums">
          <div>
            <span className="text-[#8B94A0]">Score </span>
            <span className="text-[#F4F6F3] font-semibold">{score}</span>
          </div>
          <div>
            <span className="text-[#8B94A0]">Best </span>
            <span className="text-[#C8F24A] font-semibold">{bestScore}</span>
          </div>
          <div>
            <span className="text-[#8B94A0]">Combo </span>
            <span className="text-[#3E8CFF] font-semibold">×{combo}</span>
          </div>
        </div>

        {/* Battery Meter + Toggles */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 mr-1">
            <span className="text-xs font-mono text-[#8B94A0] tabular-nums">
              {battery}%
            </span>
            <div className="w-20 h-2.5 rounded-full bg-[#1B2028] overflow-hidden border border-white/10">
              <div
                className={`h-full transition-all duration-150 ${
                  battery > 30 ? 'bg-[#C8F24A]' : 'bg-amber-400'
                }`}
                style={{ width: `${battery}%` }}
              />
            </div>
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
            aria-label={reducedFx ? 'Enable full visual effects' : 'Enable reduced motion mode'}
            aria-pressed={reducedFx}
            title="Reduced motion mode"
            className={`px-3 h-10 rounded-full border text-xs font-medium flex items-center gap-1.5 cursor-pointer ${
              reducedFx
                ? 'bg-[#C8F24A]/15 border-[#C8F24A]/50 text-[#C8F24A]'
                : 'bg-[#1B2028] border-white/10 text-[#8B94A0] hover:text-[#F4F6F3]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Calm FX</span>
          </button>

          {phase === 'PLAYING' && (
            <button
              type="button"
              onClick={() => setPhase('PAUSED')}
              aria-label="Pause Volt Dash"
              className="w-10 h-10 rounded-full bg-[#1B2028] border border-white/10 text-[#F4F6F3] flex items-center justify-center hover:border-[#C8F24A]/60 cursor-pointer"
            >
              <Pause className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Canvas Arena */}
      <div className="relative mx-auto max-w-[460px] rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 bg-[#0A0C10]">
        <canvas
          ref={canvasRef}
          onPointerDown={handleCanvasPointerDown}
          onPointerUp={handleCanvasPointerUp}
          className="w-full max-h-[52vh] sm:max-h-none object-contain h-auto block select-none touch-pan-y"
          aria-label="Volt Dash 3-lane electric scooter game canvas"
        />

        {phase === 'TITLE' && (
          <div className="absolute inset-0 bg-[#0A0C10]/85 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center">
            <p className="text-xs font-mono text-[#C8F24A]">3-Lane City Ride</p>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F6F3] mt-1">
              Volt Dash
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-[#8B94A0] max-w-xs leading-relaxed">
              Switch lanes to collect yellow Volt bolts and keep your battery charged.
              Dodge potholes, cows, and autos.
            </p>
            <p className="mt-3 text-[11px] text-[#8B94A0]">
              Desktop: A / D or Arrow keys · Mobile: Tap sides, swipe, or buttons below
            </p>
            <Button variant="primary" size="md" onClick={startGame} className="mt-5">
              <Play className="w-4 h-4" aria-hidden="true" />
              <span>Start Ride</span>
            </Button>
          </div>
        )}

        {phase === 'PAUSED' && (
          <div className="absolute inset-0 bg-[#0A0C10]/85 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center">
            <h3 className="font-display text-2xl font-semibold text-[#F4F6F3]">Paused</h3>
            <p className="mt-1 text-xs text-[#8B94A0]">
              Battery at {battery}% · Score {score}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <Button variant="primary" size="md" onClick={() => setPhase('PLAYING')}>
                <Play className="w-4 h-4" aria-hidden="true" />
                <span>Resume</span>
              </Button>
              <Button variant="secondary" size="md" onClick={startGame}>
                Restart
              </Button>
            </div>
          </div>
        )}

        {phase === 'GAME_OVER' && (
          <div className="absolute inset-0 bg-[#0A0C10]/85 backdrop-blur-sm flex items-center justify-center p-4">
            <GameShareCard
              gameName="Volt Dash"
              scoreLabel={`Score ${score}`}
              scoreValue={String(score)}
              bestLabel={`Best ${bestScore}`}
              shareText={`I scored ${score} on Volt Dash at Flyrides! Can you beat me?`}
              onPlayAgain={startGame}
            />
          </div>
        )}
      </div>

      {/* Large On-Screen Touch / Click Controls */}
      <div className="max-w-[460px] mx-auto grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => moveLane(-1)}
          disabled={phase !== 'PLAYING'}
          aria-label="Switch lane left"
          className="min-h-[52px] rounded-2xl bg-[#1B2028] border border-white/10 active:bg-[#C8F24A] active:text-[#0A0C10] text-[#F4F6F3] font-medium text-sm flex items-center justify-center gap-2 disabled:opacity-40 cursor-pointer touch-manipulation"
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          <span>Left Lane</span>
        </button>
        <button
          type="button"
          onClick={() => moveLane(1)}
          disabled={phase !== 'PLAYING'}
          aria-label="Switch lane right"
          className="min-h-[52px] rounded-2xl bg-[#1B2028] border border-white/10 active:bg-[#C8F24A] active:text-[#0A0C10] text-[#F4F6F3] font-medium text-sm flex items-center justify-center gap-2 disabled:opacity-40 cursor-pointer touch-manipulation"
        >
          <span>Right Lane</span>
          <ArrowRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
