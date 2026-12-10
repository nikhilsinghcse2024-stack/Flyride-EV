import type {
  DayHours,
  FaqItem,
  GuideTab,
  ImageAsset,
  RetailBatteryPrice,
  RetailChargerPrice,
  ScooterModel,
  ShowroomReview,
} from '../types';

export const RANGE_DISCLAIMER =
  'Manufacturer-claimed under standard test conditions. Real-world range varies with rider weight, speed, road, weather and battery health.';

const REMOTE_BASE = 'https://flyrides.in/wp-content/uploads/2022/08';

function asset(folder: string, filename: string, alt: string): ImageAsset {
  return {
    local: `/images/${folder}/${filename}`,
    remote: `${REMOTE_BASE}/${filename}`,
    alt,
  };
}

export const BRAND_ASSETS = {
  logoDarkBg: asset(
    'brand',
    'logo-final-17.png',
    'Flyrides electric scooter emblem'
  ),
  logoAlt: asset(
    'brand',
    'logo-final-17-formatted.png',
    'Flyrides wordmark and emblem'
  ),
  favicon: asset(
    'brand',
    'cropped-flyrides-favicon-min-270x270.png',
    'Flyrides favicon'
  ),
} as const;

export const WARRANTY_TEXT =
  'Battery - Lead-Acid: 1 year / 10,000 km, whichever is earlier; Lithium-Ion: 3 years / 30,000 km, whichever is earlier. Motor: 1 year. Charger: 1 year. Controller: 1 year.';

export const SHARED_SPECS = {
  motor: '250W / 1000W (peak)',
  topSpeed: '25 km/h*',
  speedModes: '3 level speed change with reverse gear',
  batteryOptions: 'Lead-Acid or Lithium-Ion',
  chargingTime: 'Lead-Acid: 8–9 hours; Li-Ion: 3–4 hours',
  rangeHeadline: '70 – 110 km in a single charge',
  rangeBands: '70–75 km, 85–90 km; up to 100–110 km in Eco mode',
  lighting: 'LED headlight, LED tail light, LED turn signal lamps',
  displayConsole: 'Digital speedometer, digital trip meter, console',
  safetyFeatures: 'Anti-theft alarm, remote lock, central locking (as stated), charging point',
  wheelsTyres: 'Steel rim 300-10 (alloy), tubeless tyre 90/100-10 (3.00/10)',
  brakes: 'Front disc 180 mm, rear drum',
  rearSuspension: 'Hydraulic and spring pressure',
  curbWeight: '65 kg', // confirm with showroom
  warranty: WARRANTY_TEXT,
} as const;

export const SITE_CONFIG = {
  brandName: 'Flyrides',
  legalName: 'Flyrides Autotech Private Limited',
  companyDescription: 'Manufacturer of electric two-wheelers (as stated by the company)',
  about: {
    aim: 'FLYRIDES aims to be the leader in green mobility.',
    goal: 'To provide customers with a quality alternative.',
    mission:
      'Backed by advanced research in electric and battery systems, aiming for extended usage cycles, longer life span and lower operating and maintenance costs.',
    highlightClaims: [
      '20 paise per km running cost',
      'Anti-theft alarm',
      '70–110 km range',
      'Digital meter',
      'LED lights',
      'Dual suspension',
      'Disc brakes',
    ],
  },
  // Company states no RTO registration is required. Confirm the legal basis (rated motor power, speed, type approval) before publishing.
  showNoRtoClaim: false,
  siteUrlPlaceholder: 'https://flyrides.in',
  address: {
    display: 'G-1, Kamla Nagar, Bye Pass Road, Agra',
    line1: 'G-1, Kamla Nagar, Bye Pass Road',
    city: 'Agra',
    state: 'Uttar Pradesh',
    postalCode: '282005',
    fullGoogleListed: 'G-1, Ghatwasan, Kamla Nagar, Agra, Uttar Pradesh 282005',
    landmarkConfirm: 'Near Water Works, beside the furniture showroom', // confirm with showroom
    parkingConfirm: 'Customer two-wheeler parking outside showroom', // confirm with showroom
    mapsQueryUrl:
      'https://www.google.com/maps/search/?api=1&query=Flyrides+Autotech+Private+Limited+G-1+Ghatwasan+Kamla+Nagar+Agra+Uttar+Pradesh+282005',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=G-1%20Ghatwasan%20Kamla%20Nagar%20Agra%20Uttar%20Pradesh%20282005&t=&z=15&ie=UTF8&iwloc=&output=embed',
  },
  contact: {
    phoneDisplay: '+91 91933 33503',
    phoneHref: 'tel:+919193333503',
    secondaryPhoneDisplay: '+91 91933 33603',
    secondaryPhoneHref: 'tel:+919193333603',
    whatsappDigits: '919193333503',
    emails: ['info@flyrides.in', 'flyridesautotech@gmail.com'],
    instagramUrl: 'https://www.instagram.com/flyridesautotech',
    facebookUrl: 'https://www.facebook.com/FlyridesAutotech',
    responsePromise: 'We will get back to you within 24 hours. (confirm)',
  },
  googleReviews: {
    rating: 3.6,
    count: 65,
    urlPlaceholder:
      'https://www.google.com/maps/search/?api=1&query=Flyrides+EV+Kamla+Nagar+Agra+reviews', // confirm exact Google Business Profile URL with showroom
  },
  team: [
    {
      name: 'Shivani Singh',
      role: 'Sales Advisor', // confirm role with showroom
    },
  ],
  integrations: {
    // Paste your Google Apps Script Web App URL to log test rides, reserves, service & dealership enquiries
    bookingWebhookUrl: '',
    serviceWebhookUrl: '',
  },
  games: {
    rewardEnabled: false,
    rewardMessage: '',
  },
  heroImage: asset(
    'eric',
    'Eric-Teal-22.jpg',
    'Flyrides Eric electric scooter in teal'
  ),
  hoursSummary: 'Mon–Sat 10:00 AM – 7:00 PM · Sun Closed',
  hoursSchedule: [
    { day: 'Monday', shortDay: 'Mon', dayIndex: 1, openHour: 10, closeHour: 19, display: '10:00 AM – 7:00 PM' },
    { day: 'Tuesday', shortDay: 'Tue', dayIndex: 2, openHour: 10, closeHour: 19, display: '10:00 AM – 7:00 PM' },
    { day: 'Wednesday', shortDay: 'Wed', dayIndex: 3, openHour: 10, closeHour: 19, display: '10:00 AM – 7:00 PM' },
    { day: 'Thursday', shortDay: 'Thu', dayIndex: 4, openHour: 10, closeHour: 19, display: '10:00 AM – 7:00 PM' },
    { day: 'Friday', shortDay: 'Fri', dayIndex: 5, openHour: 10, closeHour: 19, display: '10:00 AM – 7:00 PM' },
    { day: 'Saturday', shortDay: 'Sat', dayIndex: 6, openHour: 10, closeHour: 19, display: '10:00 AM – 7:00 PM' },
    { day: 'Sunday', shortDay: 'Sun', dayIndex: 0, openHour: null, closeHour: null, display: 'Closed' },
  ] as DayHours[],
  timeSlots: [
    '10:00 AM – 11:30 AM',
    '11:30 AM – 1:00 PM',
    '1:00 PM – 3:00 PM',
    '3:00 PM – 5:00 PM',
    '5:00 PM – 6:45 PM',
  ],
  priceDisclaimer:
    "Prices are from the company's published list and may have changed. Please confirm the current price with the showroom.",
} as const;

export const SCOOTER_MODELS: ScooterModel[] = [
  {
    id: 'eric',
    name: 'Eric',
    tagline: 'Ride to Live. Live to Ride',
    motorDisplay: SHARED_SPECS.motor,
    topSpeedDisplay: SHARED_SPECS.topSpeed,
    speedModesDisplay: SHARED_SPECS.speedModes,
    batteryOptionsDisplay: SHARED_SPECS.batteryOptions,
    batteryCapacitiesDisplay: '60V 26Ah, 60V 29Ah, 63V 34Ah',
    chargingTimeDisplay: SHARED_SPECS.chargingTime,
    rangeClaimedDisplay: '70–110 km',
    rangeBandsDisplay: SHARED_SPECS.rangeBands,
    lightingDisplay: SHARED_SPECS.lighting,
    displayConsole: SHARED_SPECS.displayConsole,
    safetyFeaturesDisplay: SHARED_SPECS.safetyFeatures,
    wheelsTyresDisplay: SHARED_SPECS.wheelsTyres,
    brakesDisplay: SHARED_SPECS.brakes,
    frontSuspensionDisplay: 'Hydraulic shock absorber',
    rearSuspensionDisplay: SHARED_SPECS.rearSuspension,
    groundClearanceDisplay: '190 mm',
    maxLoadDisplay: '180 kg',
    gradeabilityDisplay: '20 degrees',
    dimensionsDisplay: '1760 × 710 × 1500 mm', // confirm with showroom (site lists both 1720 and 1760 mm length)
    curbWeightDisplay: SHARED_SPECS.curbWeight,
    warrantyDisplay: SHARED_SPECS.warranty,
    confirmFlags: {
      dimensions: true, // confirm with showroom: site lists both 1720 and 1760 mm length
      curbWeight: true, // confirm with showroom
    },
    variants: [
      { id: 'without-battery', label: 'Without battery', shortLabel: 'No Battery', priceInr: 40000, priceDisplay: '₹40,000' },
      { id: '60v-26ah', label: '60V / 26Ah Li-Ion NMC', shortLabel: '60V 26Ah', priceInr: 69050, priceDisplay: '₹69,050' },
      { id: '60v-29ah', label: '60V / 29Ah Li-Ion', shortLabel: '60V 29Ah', priceInr: 71900, priceDisplay: '₹71,900' },
      { id: '63v-34ah', label: '63V / 34Ah Li-Ion', shortLabel: '63V 34Ah', priceInr: 78600, priceDisplay: '₹78,600' },
    ],
    colors: [
      { id: 'teal', name: 'Teal', hex: '#147A7D', accentHex: '#C8F24A', image: asset('eric', 'Eric-Teal-22.jpg', 'Flyrides Eric electric scooter in teal') },
      { id: 'black', name: 'Black', hex: '#1C1F24', accentHex: '#C8F24A', image: asset('eric', 'Eric-Black-22.jpg', 'Flyrides Eric electric scooter in black') },
      { id: 'white', name: 'White', hex: '#F4F6F3', accentHex: '#3E8CFF', image: asset('eric', 'Flyrides-Eric-White-45-Electric-Bike-EV-Scooter.jpg', 'Flyrides Eric electric scooter in white') },
      { id: 'light-blue', name: 'Light Blue', hex: '#6BB8E8', accentHex: '#3E8CFF', image: asset('eric', 'Eric-Light-Blue-22.jpg', 'Flyrides Eric electric scooter in light blue') },
      { id: 'blue', name: 'Blue', hex: '#1E4FA8', accentHex: '#3E8CFF', image: asset('eric', 'Eric-Blue-22.jpg', 'Flyrides Eric electric scooter in blue') },
      { id: 'silver', name: 'Silver', hex: '#C6CBD2', accentHex: '#3E8CFF', image: asset('eric', 'Eric-Silver-22.jpg', 'Flyrides Eric electric scooter in silver') },
      { id: 'grey', name: 'Grey', hex: '#646C77', accentHex: '#C8F24A', image: asset('eric', 'Eric-Grey-22.jpg', 'Flyrides Eric electric scooter in grey') },
      { id: 'red', name: 'Red', hex: '#CC2229', accentHex: '#C8F24A', image: asset('eric', 'Eric-Red-22.jpg', 'Flyrides Eric electric scooter in red') },
      { id: 'maroon', name: 'Maroon', hex: '#6E1E28', accentHex: '#C8F24A', image: asset('eric', 'Eric-Maroon-22.jpg', 'Flyrides Eric electric scooter in maroon') },
    ],
    quizProfile: {
      group: 'heavy-duty',
      maxLoadKg: 180,
      groundClearanceMm: 190,
      gradeabilityDeg: 20,
    },
  },
  {
    id: 'scout',
    name: 'Scout',
    tagline: "It's Time To Travel",
    motorDisplay: SHARED_SPECS.motor,
    topSpeedDisplay: SHARED_SPECS.topSpeed,
    speedModesDisplay: SHARED_SPECS.speedModes,
    batteryOptionsDisplay: SHARED_SPECS.batteryOptions,
    batteryCapacitiesDisplay: '60V 26Ah, 60V 29Ah, 63V 34Ah',
    chargingTimeDisplay: SHARED_SPECS.chargingTime,
    rangeClaimedDisplay: '70–110 km',
    rangeBandsDisplay: SHARED_SPECS.rangeBands,
    lightingDisplay: SHARED_SPECS.lighting,
    displayConsole: SHARED_SPECS.displayConsole,
    safetyFeaturesDisplay: SHARED_SPECS.safetyFeatures,
    wheelsTyresDisplay: SHARED_SPECS.wheelsTyres,
    brakesDisplay: SHARED_SPECS.brakes,
    frontSuspensionDisplay: 'Hydraulic shock absorber',
    rearSuspensionDisplay: SHARED_SPECS.rearSuspension,
    groundClearanceDisplay: '190 mm',
    maxLoadDisplay: '180 kg',
    gradeabilityDisplay: '20 degrees',
    dimensionsDisplay: '1720 × 710 × 1500 mm', // confirm with showroom (site lists both 1720 and 1760 mm length)
    curbWeightDisplay: SHARED_SPECS.curbWeight,
    warrantyDisplay: SHARED_SPECS.warranty,
    confirmFlags: {
      dimensions: true, // confirm with showroom
      curbWeight: true, // confirm with showroom
    },
    variants: [
      { id: 'without-battery', label: 'Without battery', shortLabel: 'No Battery', priceInr: 39048, priceDisplay: '₹39,048' },
      { id: '60v-26ah', label: '60V / 26Ah Li-Ion', shortLabel: '60V 26Ah', priceInr: 68098, priceDisplay: '₹68,098' },
      {
        id: '60v-29ah',
        label: '60V / 29Ah Li-Ion',
        shortLabel: '60V 29Ah',
        priceInr: 68100,
        priceDisplay: '₹68,100',
        confirmWithShowroom: true, // confirm with showroom: published price looks close to 60V/26Ah
      },
      { id: '63v-34ah', label: '63V / 34Ah Li-Ion', shortLabel: '63V 34Ah', priceInr: 74800, priceDisplay: '₹74,800' },
    ],
    colors: [
      { id: 'teal', name: 'Teal', hex: '#147A7D', accentHex: '#C8F24A', image: asset('scout', 'Scout-Teal-3.jpg', 'Flyrides Scout electric scooter in teal') },
      { id: 'yellow', name: 'Yellow', hex: '#EAB308', accentHex: '#0A0C10', image: asset('scout', 'Scout-Yellow-3.jpg', 'Flyrides Scout electric scooter in yellow') },
      { id: 'red', name: 'Red', hex: '#CC2229', accentHex: '#C8F24A', image: asset('scout', 'Scout-Read-3.jpg', 'Flyrides Scout electric scooter in red') },
      { id: 'white', name: 'White', hex: '#F4F6F3', accentHex: '#3E8CFF', image: asset('scout', 'Scout-White-3.jpg', 'Flyrides Scout electric scooter in white') },
      { id: 'silver', name: 'Silver', hex: '#C6CBD2', accentHex: '#3E8CFF', image: asset('scout', 'Scout-Selver-3.jpg', 'Flyrides Scout electric scooter in silver') },
      { id: 'light-blue', name: 'Light Blue', hex: '#6BB8E8', accentHex: '#3E8CFF', image: asset('scout', 'Scout-Light-Blue-3.jpg', 'Flyrides Scout electric scooter in light blue') },
      { id: 'blue', name: 'Blue', hex: '#1E4FA8', accentHex: '#3E8CFF', image: asset('scout', 'Scout-Blue-3.jpg', 'Flyrides Scout electric scooter in blue') },
    ],
    quizProfile: {
      group: 'heavy-duty',
      maxLoadKg: 180,
      groundClearanceMm: 190,
      gradeabilityDeg: 20,
    },
  },
  {
    id: 'stork',
    name: 'Stork',
    tagline: 'The Future is Now',
    motorDisplay: SHARED_SPECS.motor,
    topSpeedDisplay: SHARED_SPECS.topSpeed,
    speedModesDisplay: SHARED_SPECS.speedModes,
    batteryOptionsDisplay: SHARED_SPECS.batteryOptions,
    batteryCapacitiesDisplay: '60V 26Ah, 60V 29Ah, 63V 34Ah',
    chargingTimeDisplay: SHARED_SPECS.chargingTime,
    rangeClaimedDisplay: '70–110 km',
    rangeBandsDisplay: SHARED_SPECS.rangeBands,
    lightingDisplay: SHARED_SPECS.lighting,
    displayConsole: SHARED_SPECS.displayConsole,
    safetyFeaturesDisplay: SHARED_SPECS.safetyFeatures,
    wheelsTyresDisplay: SHARED_SPECS.wheelsTyres,
    brakesDisplay: SHARED_SPECS.brakes,
    frontSuspensionDisplay: 'Hydraulic shock absorber',
    rearSuspensionDisplay: SHARED_SPECS.rearSuspension,
    groundClearanceDisplay: '175 mm',
    maxLoadDisplay: '150 kg',
    gradeabilityDisplay: '15 degrees',
    dimensionsDisplay: '1720 × 690 × 1110 mm',
    curbWeightDisplay: SHARED_SPECS.curbWeight,
    warrantyDisplay: SHARED_SPECS.warranty,
    confirmFlags: {
      curbWeight: true, // confirm with showroom
    },
    variants: [
      { id: 'without-battery', label: 'Without battery', shortLabel: 'No Battery', priceInr: 38096, priceDisplay: '₹38,096' },
      { id: '60v-26ah', label: '60V / 26Ah Li-Ion', shortLabel: '60V 26Ah', priceInr: 67146, priceDisplay: '₹67,146' },
      { id: '60v-29ah', label: '60V / 29Ah Li-Ion', shortLabel: '60V 29Ah', priceInr: 69996, priceDisplay: '₹69,996' },
      { id: '63v-34ah', label: '63V / 34Ah Li-Ion', shortLabel: '63V 34Ah', priceInr: 76696, priceDisplay: '₹76,696' },
    ],
    colors: [
      { id: 'white', name: 'White', hex: '#F4F6F3', accentHex: '#3E8CFF', image: asset('stork', 'Stork-White-8.jpg', 'Flyrides Stork electric scooter in white') },
      { id: 'silver', name: 'Silver', hex: '#C6CBD2', accentHex: '#3E8CFF', image: asset('stork', 'Stork-Silver-8.jpg', 'Flyrides Stork electric scooter in silver') },
      { id: 'grey', name: 'Grey', hex: '#646C77', accentHex: '#C8F24A', image: asset('stork', 'Stork-Grey-8.jpg', 'Flyrides Stork electric scooter in grey') },
      { id: 'black', name: 'Black', hex: '#1C1F24', accentHex: '#C8F24A', image: asset('stork', 'Stork-Black-8.jpg', 'Flyrides Stork electric scooter in black') },
      { id: 'yellow', name: 'Yellow', hex: '#EAB308', accentHex: '#0A0C10', image: asset('stork', 'Stork-Yellow-8.jpg', 'Flyrides Stork electric scooter in yellow') },
      { id: 'red', name: 'Red', hex: '#CC2229', accentHex: '#C8F24A', image: asset('stork', 'Stork-Red-8.jpg', 'Flyrides Stork electric scooter in red') },
      { id: 'maroon', name: 'Maroon', hex: '#6E1E28', accentHex: '#C8F24A', image: asset('stork', 'Stork-Maroon-8.jpg', 'Flyrides Stork electric scooter in maroon') },
      { id: 'light-blue', name: 'Light Blue', hex: '#6BB8E8', accentHex: '#3E8CFF', image: asset('stork', 'Stork-Light-Blue-8.jpg', 'Flyrides Stork electric scooter in light blue') },
      { id: 'blue', name: 'Blue', hex: '#1E4FA8', accentHex: '#3E8CFF', image: asset('stork', 'Stork-Blue-8.jpg', 'Flyrides Stork electric scooter in blue') },
      { id: 'teal', name: 'Teal', hex: '#147A7D', accentHex: '#C8F24A', image: asset('stork', 'Stork-Teal-8.jpg', 'Flyrides Stork electric scooter in teal') },
    ],
    quizProfile: {
      group: 'compact',
      maxLoadKg: 150,
      groundClearanceMm: 175,
      gradeabilityDeg: 15,
    },
  },
  {
    id: 'myna',
    name: 'Myna',
    tagline: 'Your Ride Your Way',
    motorDisplay: SHARED_SPECS.motor,
    topSpeedDisplay: SHARED_SPECS.topSpeed,
    speedModesDisplay: SHARED_SPECS.speedModes,
    batteryOptionsDisplay: SHARED_SPECS.batteryOptions,
    batteryCapacitiesDisplay: '48V/60V 26Ah and 29Ah',
    chargingTimeDisplay: SHARED_SPECS.chargingTime,
    rangeClaimedDisplay: '70–110 km',
    rangeBandsDisplay: SHARED_SPECS.rangeBands,
    lightingDisplay: SHARED_SPECS.lighting,
    displayConsole: SHARED_SPECS.displayConsole,
    safetyFeaturesDisplay: SHARED_SPECS.safetyFeatures,
    wheelsTyresDisplay: SHARED_SPECS.wheelsTyres,
    brakesDisplay: SHARED_SPECS.brakes,
    frontSuspensionDisplay: 'Hydraulic telescopic',
    rearSuspensionDisplay: SHARED_SPECS.rearSuspension,
    groundClearanceDisplay: '175 mm',
    maxLoadDisplay: '150 kg',
    gradeabilityDisplay: '15 degrees',
    dimensionsDisplay: '1720 × 690 × 1110 mm',
    curbWeightDisplay: SHARED_SPECS.curbWeight,
    warrantyDisplay: SHARED_SPECS.warranty,
    confirmFlags: {
      curbWeight: true, // confirm with showroom
    },
    variants: [
      { id: 'without-battery', label: 'Without battery', shortLabel: 'No Battery', priceInr: 38096, priceDisplay: '₹38,096' },
      { id: '60v-26ah', label: '60V / 26Ah Li-Ion', shortLabel: '60V 26Ah', priceInr: 67146, priceDisplay: '₹67,146' },
      { id: '60v-29ah', label: '60V / 29Ah Li-Ion', shortLabel: '60V 29Ah', priceInr: 69996, priceDisplay: '₹69,996' },
      { id: '63v-34ah', label: '63V / 34Ah Li-Ion', shortLabel: '63V 34Ah', priceInr: 76696, priceDisplay: '₹76,696' },
    ],
    colors: [
      { id: 'black', name: 'Black', hex: '#1C1F24', accentHex: '#C8F24A', image: asset('myna', 'Myna-Black-15.jpg', 'Flyrides Myna electric scooter in black') },
      { id: 'blue', name: 'Blue', hex: '#1E4FA8', accentHex: '#3E8CFF', image: asset('myna', 'Myna-Blue-15.jpg', 'Flyrides Myna electric scooter in blue') },
      { id: 'blue-alt', name: 'Blue (Alternate Angle)', hex: '#2B62C4', accentHex: '#3E8CFF', image: asset('myna', 'Myna-Blue-15-1.jpg', 'Flyrides Myna electric scooter in blue alternate view') },
      { id: 'brown', name: 'Brown', hex: '#6B442A', accentHex: '#C8F24A', image: asset('myna', 'Myna-Brown-15.jpg', 'Flyrides Myna electric scooter in brown') },
      { id: 'teal', name: 'Teal', hex: '#147A7D', accentHex: '#C8F24A', image: asset('myna', 'Myna-Teal-15.jpg', 'Flyrides Myna electric scooter in teal') },
      { id: 'yellow', name: 'Yellow', hex: '#EAB308', accentHex: '#0A0C10', image: asset('myna', 'Myna-Yellow-15.jpg', 'Flyrides Myna electric scooter in yellow') },
      { id: 'silver', name: 'Silver', hex: '#C6CBD2', accentHex: '#3E8CFF', image: asset('myna', 'Myna-Silver-3.jpg', 'Flyrides Myna electric scooter in silver') },
      { id: 'white', name: 'White', hex: '#F4F6F3', accentHex: '#3E8CFF', image: asset('myna', 'Myna-White-15.jpg', 'Flyrides Myna electric scooter in white') },
      { id: 'red', name: 'Red', hex: '#CC2229', accentHex: '#C8F24A', image: asset('myna', 'Myna-Red-15.jpg', 'Flyrides Myna electric scooter in red') },
      { id: 'grey', name: 'Grey', hex: '#646C77', accentHex: '#C8F24A', image: asset('myna', 'Myna-Grey-15.jpg', 'Flyrides Myna electric scooter in grey') },
    ],
    quizProfile: {
      group: 'compact',
      maxLoadKg: 150,
      groundClearanceMm: 175,
      gradeabilityDeg: 15,
    },
  },
];

export const RETAIL_BATTERIES: RetailBatteryPrice[] = [
  { id: 'bat-60-26', spec: '60V / 26Ah Li-Ion', withChargerInr: 29050, withoutChargerInr: 26550 },
  { id: 'bat-60-29', spec: '60V / 29Ah Li-Ion', withChargerInr: 31900, withoutChargerInr: 29400 },
  { id: 'bat-63-34', spec: '63V / 34Ah Li-Ion', withChargerInr: 38600, withoutChargerInr: 36100 },
];

export const RETAIL_CHARGERS: RetailChargerPrice[] = [
  { id: 'chg-16s', spec: '16S / 6A (66.4V)', priceInr: 2500 },
  { id: 'chg-17s', spec: '17S / 6A (71.4V)', priceInr: 2500 },
];

/**
 * CALCULATOR ASSUMPTIONS (editable here; shown in "How we calculate")
 */
export const CALCULATOR_ASSUMPTIONS = {
  evKwhPerKm: 0.032, // Placeholder wall-socket consumption assumption
  companyStatedCostPerKmPaise: 20, // "20 paise per km running cost", as stated by the company
  defaults: {
    dailyKm: 25,
    petrolPricePerLitre: 95,
    petrolMileageKmPerL: 45,
    electricityTariffPerUnit: 7.5,
    workingDaysPerMonth: 26,
  },
  rangeClaimBands: [
    { id: 'standard-70-75', label: '70 – 75 km (listed standard band)', lowKm: 70, highKm: 75 },
    { id: 'standard-85-90', label: '85 – 90 km (listed mid band)', lowKm: 85, highKm: 90 },
    { id: 'eco-100-110', label: '100 – 110 km (up to, in Eco mode)', lowKm: 100, highKm: 110 },
  ] as const,
  rangeFactors: {
    weight: {
      light: { label: 'Under 65 kg (single rider)', factor: 0.94 },
      medium: { label: '65 – 90 kg (standard)', factor: 0.86 },
      heavy: { label: '90+ kg or pillion rider', factor: 0.76 },
    },
    speed: {
      eco: { label: 'Eco pace (1st/2nd mode)', factor: 0.95 },
      mixed: { label: 'Normal city pace (2nd/3rd mode)', factor: 0.85 },
      fast: { label: 'Sustained top mode', factor: 0.74 },
    },
    road: {
      flat: { label: 'Mostly smooth flat roads', factor: 0.96 },
      mixed: { label: 'Mixed city streets & flyovers', factor: 0.89 },
      hilly: { label: 'Rough patches, stops & slopes', factor: 0.81 },
    },
    batteryHealth: {
      new: { label: '95 – 100% (new pack)', factor: 0.98 },
      seasoned: { label: '85 – 94% (1–2 years use)', factor: 0.89 },
      aged: { label: '75 – 84% (older pack)', factor: 0.78 },
    },
    bandSpreadPercent: 0.08,
  },
  emiDefaults: {
    downPaymentInr: 15000,
    interestRatePercent: 10.5,
    tenureMonths: 24,
  },
} as const;

export const SERVICE_ISSUES = [
  'Battery',
  'Charger',
  'Motor',
  'Controller',
  'Brakes',
  'Electrical',
  'General service',
  'Other',
] as const;

export const WHY_FLYRIDES_CARDS = [
  {
    id: 'guidance',
    title: 'Clear Model Guidance',
    description:
      'Customers highlight staff like Shivani Singh for helping riders compare models calmly and choose the right e-scooty.',
    tag: 'Showroom Feedback',
  },
  {
    id: 'products',
    title: 'Genuine Scooters & Spares',
    description:
      'Reviews note genuine products and transparent details across Eric, Scout, Stork, and Myna.',
    tag: 'Product Integrity',
  },
  {
    id: 'service-desk',
    title: 'In-House Service & Support',
    description:
      'Service desk at Kamla Nagar, Bye Pass Road with logged reference numbers for periodic checks and spare parts enquiries.',
    tag: 'After-Sales Desk',
  },
  {
    id: 'honest-range',
    title: 'Realistic Range Conversations',
    description:
      'We explain the difference between standard test-condition figures (70–110 km) and everyday Agra riding loads.',
    tag: 'Transparent Claims',
  },
] as const;

/**
 * REAL GOOGLE REVIEWS
 * Verbatim text as provided.
 */
export const CUSTOMER_REVIEWS: ShowroomReview[] = [
  {
    id: 'review-1',
    category: 'Sales and Service',
    quote:
      'Very good experience with Flyride Auto Tech. Professional staff, genuine products and quick service. My e-scooty is running perfectly with great mileage. Thank you to miss Shivani singh the team for helping me taking good decision for this Scooty.',
    reviewerName: 'Google Reviewer', // confirm reviewer name if permitted
    sourceLabel: 'Google Review',
  },
  {
    id: 'review-2',
    category: 'Service and Quality',
    quote: 'Flyrides Ev is best service and quality thanku flyrides Ev',
    reviewerName: 'Google Reviewer', // confirm reviewer name if permitted
    sourceLabel: 'Google Review',
  },
];

export const OWNERSHIP_GUIDES: GuideTab[] = [
  {
    id: 'charging-home',
    label: 'Charging at Home',
    subtitle: 'General safe-charging practices for Lead-Acid (8–9 hrs) and Li-Ion (3–4 hrs) chargers.',
    points: [
      {
        title: 'Use a grounded 3-pin socket',
        detail:
          'Plug the supplied Flyrides charger directly into a properly earthed wall outlet. Avoid loose extension boards.',
      },
      {
        title: 'Charge in a ventilated, dry spot',
        detail:
          'Keep the scooter and charger away from standing rainwater and harsh afternoon direct sun while charging.',
      },
      {
        title: 'Cool down briefly after a long ride',
        detail:
          'Allow 15–20 minutes after riding before plugging in so battery pack temperatures settle naturally.',
      },
      {
        title: 'Unplug once full',
        detail:
          'Disconnecting after charging completes reduces unnecessary standby heat and protects against power surges.',
      },
    ],
  },
  {
    id: 'battery-care',
    label: 'Battery Care',
    subtitle: 'Everyday habits to help extend battery cycle life.',
    points: [
      {
        title: 'Avoid routinely draining to 0%',
        detail:
          'Regular top-ups put less stress on cells than repeated deep discharges every day.',
      },
      {
        title: 'Parking away for 2+ weeks?',
        detail:
          'Store the battery partially charged (around 50–60% for Li-Ion) in a shaded spot rather than completely flat.',
      },
      {
        title: 'Only use the approved charger',
        detail:
          'Stick to the matched 16S/6A (66.4V) or 17S/6A (71.4V) / OEM charger supplied with your pack.',
      },
      {
        title: 'Report sudden range drops early',
        detail:
          'Book a diagnostic check at our Kamla Nagar service desk if your usual commute suddenly consumes noticeably more charge.',
      },
    ],
  },
  {
    id: 'riding-tips',
    label: 'Riding Tips',
    subtitle: 'Smooth throttle habits across the 3 speed modes and reverse gear.',
    points: [
      {
        title: 'Use Eco mode for maximum efficiency',
        detail:
          'Gradual throttle and calmer Eco mode cruising help stay closer to the higher end of your range band.',
      },
      {
        title: 'Check tubeless tyre pressure fortnightly',
        detail:
          'Keeping 90/100-10 tubeless tyres at the recommended PSI prevents drag and preserves battery range.',
      },
      {
        title: 'Use reverse gear only at standstill',
        detail:
          'Come to a complete stop before engaging reverse gear while manoeuvring out of tight parking spaces.',
      },
      {
        title: 'Avoid deep waterlogging',
        detail:
          'Avoid riding through standing monsoon water above wheel-hub height whenever possible.',
      },
    ],
  },
  {
    id: 'accessories',
    label: 'Accessories',
    subtitle: 'Checklist — confirm availability and showroom pricing at Kamla Nagar.',
    points: [
      {
        title: 'ISI-certified helmets',
        detail: 'Rider and pillion helmets — confirm stock and sizes at the showroom.',
        confirmWithShowroom: true,
      },
      {
        title: 'Floor mats & protective guards',
        detail: 'Model-specific guards and mats for Eric, Scout, Stork, and Myna — confirm fitment.',
        confirmWithShowroom: true,
      },
      {
        title: 'Weatherproof scooter cover',
        detail: 'UV and dust cover for outdoor parking — confirm availability.',
        confirmWithShowroom: true,
      },
      {
        title: 'Mobile mount & utility add-ons',
        detail: 'Confirm available mounting options at the showroom.',
        confirmWithShowroom: true,
      },
    ],
  },
  {
    id: 'documents',
    label: 'Documents & Purchase',
    subtitle: 'Confirm current regulatory, insurance, and KYC requirements with the showroom.',
    points: [
      {
        title: 'Registration, Speed & Motor Classification',
        detail:
          'Confirm current registration, insurance, and driving licence requirements for your selected model and battery configuration with the showroom before purchase.',
        confirmWithShowroom: true,
      },
      {
        title: 'Insurance & Road Safety',
        detail:
          'Ask our team about recommended two-wheeler insurance options and helmet compliance.',
        confirmWithShowroom: true,
      },
      {
        title: 'KYC Documents for Purchase / Finance',
        detail:
          'Typically Aadhaar, PAN, local address proof, and photographs (plus bank details if applying for EMI). Confirm checklist at the showroom.',
        confirmWithShowroom: true,
      },
      {
        title: 'Written Warranty Card',
        detail:
          'Ensure your invoice records the exact battery chemistry (Lead-Acid vs Li-Ion), serial number, and warranty terms.',
      },
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-models',
    question: 'Which electric scooter models are offered by Flyrides?',
    answer:
      'Four models are listed: Eric, Scout, Stork, and Myna. Eric and Scout offer 190 mm ground clearance, 20° gradeability, and 180 kg max load; Stork and Myna offer 175 mm ground clearance, 15° gradeability, and 150 kg max load.',
  },
  {
    id: 'faq-warranty',
    question: 'What warranty is listed for battery, motor, charger, and controller?',
    answer: WARRANTY_TEXT,
  },
  {
    id: 'faq-charging',
    question: 'How long does charging take for Lead-Acid vs Lithium-Ion?',
    answer:
      'As listed by the company, Lead-Acid packs take 8–9 hours and Lithium-Ion packs take 3–4 hours. Confirm the exact charger and battery pack included with your chosen variant at the showroom.',
  },
  {
    id: 'faq-real-range',
    question: 'Why does real-world range differ from the 70–110 km listed range?',
    answer: `${RANGE_DISCLAIMER} Company figures list 70–75 km, 85–90 km, and up to 100–110 km in Eco mode. Use our Real-World Range Estimator in section 03 for a conservative street-condition estimate.`,
  },
  {
    id: 'faq-test-ride',
    question: 'How do I book a test ride or enquire to reserve a scooter?',
    answer:
      'Use section 05 to book a Monday–Saturday test ride (10:00 AM – 7:00 PM) or submit a Reserve a Scooter enquiry with your preferred model, colour, and battery option. You can also call +91 91933 33503 or +91 91933 33603.',
  },
  {
    id: 'faq-licence',
    question: 'Do I need RTO registration or a driving licence?',
    answer:
      'Please confirm the current legal status, motor rating, type approval, registration, and driving licence requirements directly with our Kamla Nagar showroom before purchase.',
    confirmWithShowroom: true,
  },
  {
    id: 'faq-service',
    question: 'How do periodic servicing and spare parts enquiries work?',
    answer:
      'Submit a Service Booking or Spare Parts Enquiry in section 06 or visit G-1, Kamla Nagar, Bye Pass Road, Agra (Mon–Sat 10:00 AM – 7:00 PM). Every enquiry generates a reference number for follow-up.',
  },
  {
    id: 'faq-dealership',
    question: 'Does Flyrides offer dealership opportunities?',
    answer:
      'Yes. Use the Dealership Enquiry form in section 08 to share your city and business background. Terms are shared by the company after enquiry.',
  },
];
