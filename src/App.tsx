import React, { useState } from 'react';
import { SCOOTER_MODELS } from './data/site';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useLenis } from './hooks/useLenis';
import { IntroLoader } from './components/IntroLoader';
import { TopBar } from './components/TopBar';
import { Navbar } from './components/Navbar';
import { MobileBottomBar } from './components/MobileBottomBar';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { TestRideModal } from './components/TestRideModal';
import { PriceListModal } from './components/PriceListModal';
import type { BookingTabMode } from './components/TestRideForm';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { ModelsSection } from './sections/ModelsSection';
import { CompareSection } from './sections/CompareSection';
import { ToolsSection } from './sections/ToolsSection';
import { PlayZoneSection } from './sections/PlayZoneSection';
import { TestRideSection } from './sections/TestRideSection';
import { ServiceSection } from './sections/ServiceSection';
import { GuideSection } from './sections/GuideSection';
import { WhySection } from './sections/WhySection';
import { DealershipSection } from './sections/DealershipSection';
import { ReviewsSection } from './sections/ReviewsSection';
import { VisitSection } from './sections/VisitSection';
import { FaqSection } from './sections/FaqSection';
import { Footer } from './sections/Footer';

export default function App() {
  const { prefersReducedMotion, isLowPowerOrMobile } = useReducedMotion();
  const [testRideModalOpen, setTestRideModalOpen] = useState(false);
  const [priceListOpen, setPriceListOpen] = useState(false);

  const [bookingMode, setBookingMode] = useState<BookingTabMode>('test-ride');
  const [bookingModelId, setBookingModelId] = useState<string>(
    SCOOTER_MODELS[0]?.id ?? 'eric'
  );
  const [bookingColorId, setBookingColorId] = useState<string | undefined>(undefined);
  const [bookingVariantId, setBookingVariantId] = useState<string | undefined>(undefined);

  const [selectedCompareIds, setSelectedCompareIds] = useState<string[]>(() =>
    SCOOTER_MODELS.slice(0, 3).map((m) => m.id)
  );

  // Disable smooth scroll JS override when reduced-motion, low-power/mobile, or modal open
  useLenis(
    prefersReducedMotion ||
      isLowPowerOrMobile ||
      testRideModalOpen ||
      priceListOpen
  );

  const handleOpenBookingModal = (
    modelId?: string,
    colorId?: string,
    variantId?: string,
    mode: BookingTabMode = 'test-ride'
  ) => {
    setBookingMode(mode);
    if (modelId) setBookingModelId(modelId);
    setBookingColorId(colorId);
    setBookingVariantId(variantId);
    setTestRideModalOpen(true);
  };

  const handleToggleCompare = (modelId: string) => {
    setSelectedCompareIds((prev) => {
      if (prev.includes(modelId)) {
        return prev.filter((id) => id !== modelId);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), modelId];
      }
      return [...prev, modelId];
    });
  };

  return (
    <div className="relative min-h-screen bg-[#0A0C10] text-[#F4F6F3] overflow-x-clip">
      {/* Subtle architectural film-grain overlay (non-blocking) */}
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none fixed inset-0 z-20 opacity-60"
      />

      <IntroLoader />
      <TopBar />
      <Navbar onOpenTestRide={() => handleOpenBookingModal()} />

      <main>
        <HeroSection onOpenTestRide={() => handleOpenBookingModal()} />
        <AboutSection />
        <ModelsSection
          selectedCompareIds={selectedCompareIds}
          onToggleCompare={handleToggleCompare}
          onBookModel={(id, colorId, variantId) =>
            handleOpenBookingModal(id, colorId, variantId, 'test-ride')
          }
          onReserveModel={(id, colorId, variantId) =>
            handleOpenBookingModal(id, colorId, variantId, 'reserve')
          }
          onOpenPriceList={() => setPriceListOpen(true)}
        />
        <CompareSection
          selectedIds={selectedCompareIds}
          onToggleId={handleToggleCompare}
          onBookModel={(id) => handleOpenBookingModal(id)}
        />
        <ToolsSection
          onBookModel={(id) => handleOpenBookingModal(id)}
          onReserveModel={(id, colorId, variantId) =>
            handleOpenBookingModal(id, colorId, variantId, 'reserve')
          }
        />
        <PlayZoneSection />
        <TestRideSection
          selectedMode={bookingMode}
          selectedModelId={bookingModelId}
          selectedColorId={bookingColorId}
          selectedVariantId={bookingVariantId}
        />
        <ServiceSection />
        <GuideSection />
        <WhySection />
        <DealershipSection />
        <ReviewsSection />
        <VisitSection />
        <FaqSection />
      </main>

      <Footer />

      <WhatsAppFloat />
      <MobileBottomBar onOpenTestRide={() => handleOpenBookingModal()} />

      <TestRideModal
        open={testRideModalOpen}
        onClose={() => setTestRideModalOpen(false)}
        initialMode={bookingMode}
        initialModelId={bookingModelId}
        initialColorId={bookingColorId}
        initialVariantId={bookingVariantId}
      />

      <PriceListModal
        open={priceListOpen}
        onClose={() => setPriceListOpen(false)}
        onSelectForReserve={(modelId, variantId) =>
          handleOpenBookingModal(modelId, undefined, variantId, 'reserve')
        }
      />
    </div>
  );
}
