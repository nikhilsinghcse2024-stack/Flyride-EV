export interface ImageAsset {
  local: string;
  remote: string;
  alt: string;
}

export interface ScooterColor {
  id: string;
  name: string;
  hex: string;
  accentHex: string;
  image: ImageAsset;
}

export interface BatteryVariant {
  id: string;
  label: string;
  shortLabel: string;
  priceInr: number;
  priceDisplay: string;
  confirmWithShowroom?: boolean;
}

export interface ScooterModel {
  id: string;
  name: string;
  tagline: string;
  motorDisplay: string;
  topSpeedDisplay: string;
  speedModesDisplay: string;
  batteryOptionsDisplay: string;
  batteryCapacitiesDisplay: string;
  chargingTimeDisplay: string;
  rangeClaimedDisplay: string;
  rangeBandsDisplay: string;
  lightingDisplay: string;
  displayConsole: string;
  safetyFeaturesDisplay: string;
  wheelsTyresDisplay: string;
  brakesDisplay: string;
  frontSuspensionDisplay: string;
  rearSuspensionDisplay: string;
  groundClearanceDisplay: string;
  maxLoadDisplay: string;
  gradeabilityDisplay: string;
  dimensionsDisplay: string;
  curbWeightDisplay: string;
  warrantyDisplay: string;
  variants: BatteryVariant[];
  colors: ScooterColor[];
  quizProfile: {
    group: 'heavy-duty' | 'compact';
    maxLoadKg: number;
    groundClearanceMm: number;
    gradeabilityDeg: number;
  };
  confirmFlags?: {
    dimensions?: boolean;
    curbWeight?: boolean;
  };
}

export interface RetailBatteryPrice {
  id: string;
  spec: string;
  withChargerInr: number;
  withoutChargerInr: number;
}

export interface RetailChargerPrice {
  id: string;
  spec: string;
  priceInr: number;
}

export interface ShowroomReview {
  id: string;
  category: string;
  quote: string;
  reviewerName: string;
  sourceLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  confirmWithShowroom?: boolean;
}

export interface GuideTab {
  id: string;
  label: string;
  subtitle: string;
  points: { title: string; detail: string; confirmWithShowroom?: boolean }[];
}

export interface DayHours {
  day: string;
  shortDay: string;
  dayIndex: number; // 0 = Sun, 1 = Mon ... 6 = Sat
  openHour: number | null;
  closeHour: number | null;
  display: string;
}

export interface ShowroomStatus {
  isOpen: boolean;
  label: string;
  todayHours: string;
  nextChangeText: string;
}
