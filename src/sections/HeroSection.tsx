import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Clock, Gamepad2, MapPin, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { getShowroomStatus } from '../lib/hours';
import { buildWhatsAppUrl, trackEvent } from '../lib/analytics';
import { Button } from '../components/ui/Button';
import { ImageWithFallback } from '../components/ui/ImageWithFallback';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface HeroSectionProps {
  onOpenTestRide: () => void;
}

export function HeroSection({ onOpenTestRide }: HeroSectionProps) {
  const [status, setStatus] = useState(() => getShowroomStatus());
  const { prefersReducedMotion, isLowPowerOrMobile } = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const scooterY = useTransform(scrollYProgress, [0, 1], [0, 56]);

  useEffect(() => {
    const timer = window.setInterval(() => setStatus(getShowroomStatus()), 60000);
    return () => window.clearInterval(timer);
  }, []);

  const disableHeavyMotion = prefersReducedMotion || isLowPowerOrMobile;
  const waUrl = buildWhatsAppUrl(
    SITE_CONFIG.contact.whatsappDigits,
    'Hi Flyrides, I would like to book a test ride at your Kamla Nagar, Agra showroom.'
  );

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-[#0A0C10] pt-5 sm:pt-12 pb-12 sm:pb-24 px-4 sm:px-6 lg:px-8"
    >
      {/* Subtle architectural radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full opacity-25 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(200,242,74,0.22) 0%, rgba(62,140,255,0.12) 45%, transparent 72%)',
        }}
      />

      <div className="relative max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-stretch">
          {/* Left column: Headline, copy, CTAs, Play chip */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div>
              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#8B94A0] mb-5">
                <span className="inline-flex items-center gap-1.5 text-[#F4F6F3]">
                  <MapPin className="w-3.5 h-3.5 text-[#C8F24A]" aria-hidden="true" />
                  Kamla Nagar, Bye Pass Road, Agra
                </span>
                <span aria-hidden="true">·</span>
                <span>Showroom &amp; Service Centre</span>
              </div>

              <motion.h1
                initial={disableHeavyMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="font-display font-semibold tracking-tight text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.06] text-[#F4F6F3]"
                style={{ textWrap: 'balance' }}
              >
                Ride electric.{' '}
                <span className="text-[#C8F24A]">Ride simple.</span>
              </motion.h1>

              <motion.p
                initial={disableHeavyMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 text-base sm:text-lg text-[#8B94A0] leading-relaxed max-w-xl"
              >
                Explore the{' '}
                <span className="text-[#F4F6F3]">Eric, Scout, Stork, and Myna</span>{' '}
                electric scooters at Flyrides. Honest real-world range expectations,
                clear retail pricing, and dedicated in-house support in Kamla Nagar,
                Agra.
              </motion.p>

              {/* Primary & Secondary CTAs */}
              <div className="mt-6 sm:mt-8 grid grid-cols-1 min-[360px]:grid-cols-2 sm:flex sm:flex-wrap items-center gap-3">
                <Button
                  variant="primary"
                  size="lg"
                  magnetic
                  onClick={() => {
                    trackEvent('cta_click', { target: 'hero_book_test_ride' });
                    onOpenTestRide();
                  }}
                  className="w-full sm:w-auto !px-5 sm:!px-7"
                >
                  <span>Book a Test Ride</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { source: 'hero' })}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 sm:px-6 py-3 rounded-full bg-[#12161C] border border-white/15 text-[#F4F6F3] hover:border-[#C8F24A]/60 hover:text-[#C8F24A] transition-colors text-sm sm:text-base font-medium whitespace-nowrap w-full sm:w-auto"
                >
                  <MessageCircle className="w-4 h-4 text-[#C8F24A]" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            {/* Live Showroom Status Card + Play a Game interactive chip */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-white/[0.08]">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#12161C] border border-white/10 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4 text-[#C8F24A]" aria-hidden="true" />
                </div>
                <div>
                  <div className="flex items-center gap-2 text-sm font-medium text-[#F4F6F3]">
                    <span>{status.label}</span>
                    <span className="text-white/25" aria-hidden="true">·</span>
                    <span className="text-[#8B94A0] font-normal">{status.todayHours}</span>
                  </div>
                  <p className="text-xs text-[#8B94A0] mt-0.5">{status.nextChangeText}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  trackEvent('cta_click', { target: 'hero_play_chip' });
                  document.getElementById('play')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-[#12161C] border border-white/15 text-xs sm:text-sm font-medium text-[#F4F6F3] hover:border-[#C8F24A]/70 hover:text-[#C8F24A] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
              >
                <Gamepad2 className="w-4 h-4 text-[#C8F24A]" aria-hidden="true" />
                <span>Play a game</span>
              </button>
            </div>
          </div>

          {/* Right column: Dark Studio Showcase with Volt Glow around Eric */}
          <div className="lg:col-span-6 flex items-stretch">
            <motion.div
              style={disableHeavyMotion ? undefined : { y: scooterY }}
              className="relative w-full min-h-[300px] sm:min-h-[400px] lg:min-h-[460px] rounded-2xl sm:rounded-3xl overflow-hidden bg-[#0E1117] border border-white/10 flex flex-col justify-between p-4 sm:p-5"
            >
              {/* Dark studio backdrop & Volt halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-[360px] h-[360px] rounded-full opacity-35 blur-[70px]"
                style={{
                  background:
                    'radial-gradient(circle, rgba(200,242,74,0.45) 0%, rgba(20,122,125,0.28) 55%, transparent 75%)',
                }}
              />

              {/* Illuminated studio stage framing the square white cutout cleanly */}
              <div className="relative flex-1 rounded-2xl bg-gradient-to-b from-white via-[#F9FAF8] to-[#EAEFE5] border border-[#C8F24A]/30 shadow-[0_0_40px_rgba(200,242,74,0.14)] flex items-center justify-center p-4 sm:p-6 overflow-hidden">
                <ImageWithFallback
                  image={SITE_CONFIG.heroImage}
                  priority
                  fallbackLabel="Flyrides Eric"
                  imgClassName="w-full h-full max-h-[260px] sm:max-h-[330px] object-contain object-center"
                />

                {!disableHeavyMotion && (
                  <motion.div
                    aria-hidden="true"
                    animate={{ opacity: [0.4, 0.85, 0.4] }}
                    transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute inset-x-10 bottom-3 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#C8F24A] to-transparent blur-[1px] pointer-events-none"
                  />
                )}
              </div>

              <div className="relative pt-4 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-[#C8F24A] font-mono">
                    Flyrides Eric · Teal
                  </p>
                  <p className="font-display text-sm sm:text-base font-medium text-[#F4F6F3] mt-0.5">
                    {SITE_CONFIG.address.display}
                  </p>
                </div>
                <a
                  href="#models"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#C8F24A] hover:underline whitespace-nowrap shrink-0"
                >
                  <span>View 4 Models</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
