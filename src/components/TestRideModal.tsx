import React from 'react';
import { Modal } from './ui/Modal';
import { TestRideForm, type BookingTabMode } from './TestRideForm';
import { SITE_CONFIG } from '../data/site';

interface TestRideModalProps {
  open: boolean;
  onClose: () => void;
  initialMode?: BookingTabMode;
  initialModelId?: string;
  initialColorId?: string;
  initialVariantId?: string;
}

export function TestRideModal({
  open,
  onClose,
  initialMode = 'test-ride',
  initialModelId,
  initialColorId,
  initialVariantId,
}: TestRideModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={initialMode === 'reserve' ? 'Reserve a Scooter' : 'Book a Test Ride'}
      subtitle={`${SITE_CONFIG.address.display} · Mon–Sat 10:00 AM – 7:00 PM`}
      maxWidthClass="max-w-2xl"
    >
      <TestRideForm
        initialMode={initialMode}
        initialModelId={initialModelId}
        initialColorId={initialColorId}
        initialVariantId={initialVariantId}
        compact
      />
    </Modal>
  );
}
