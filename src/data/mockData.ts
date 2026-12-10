import type { BusinessConfig, CitySuggestion, Vehicle, VehicleCategory } from '../types';

/**
 * ============================================================================
 * SHARMA TRAVELS — SINGLE EDITABLE CONFIG & MOCK DATA FILE
 * ============================================================================
 * Change business details, contact numbers, pricing rules, policies, vehicles,
 * cities, and blocked availability dates right here.
 */

export const BUSINESS_CONFIG: BusinessConfig = {
  name: 'Sharma Travels',
  shortName: 'ST',
  tagline: 'Reliable Outstation & City Cabs Since 2014',
  establishedYear: 2014,
  ownerName: 'Rajesh Sharma',
  phoneDisplay: '+91 98110 42789',
  phoneRaw: '+919811042789',
  whatsappNumber: '919811042789',
  email: 'bookings@sharmatravels.example',
  address: 'Shop 14, Ground Floor, Rajendra Place Market, New Delhi 110008',
  hours: 'Open daily, 6:00 AM – 11:00 PM (24×7 trip support)',
  gstPercent: 0, // Configurable GST percentage (0% by default for prototype)
  minLeadHours: 6, // Block pickups less than 6 hours from now
  advancePercent: 20, // 20% advance
  minAdvanceAmount: 500, // Minimum ₹500 advance (never exceeds total)
  nightStartHour: 22, // 10:00 PM
  nightEndHour: 5, // 05:00 AM
  extraChargesNote: 'Tolls, parking and permits are extra and paid directly.',
  cancellationPolicy: {
    title: 'Cancellation & Booking Policy',
    points: [
      'Free cancellation up to 24 hours before scheduled pickup time — 100% of advance refunded within 3–5 working days.',
      'Cancellations made between 6 and 24 hours prior to pickup incur a 50% deduction from the advance amount.',
      'No refund for cancellations within 6 hours of pickup or no-show at the pickup point.',
      'Estimated fares are based on approximate route distance. Final billing is calculated on actual garage-to-garage kilometres and actual trip days.',
      'State border permits, highway tolls, airport/hotel parking, and hill-area AC adjustments (if applicable) are paid directly as per actual receipts.',
    ],
  },
  privacyPolicy: {
    title: 'Privacy Policy',
    updatedDate: 'December 2026',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'When you request a booking with Sharma Travels, we collect your name, mobile number, pickup/drop locations, travel dates, and optional trip notes solely to coordinate your cab and driver.',
      },
      {
        heading: 'Prototype Storage Notice',
        body: 'This clickable prototype stores all booking records only in your browser’s local storage on this device. No personal details or payment information are transmitted to any server.',
      },
      {
        heading: 'Contact for Data Requests',
        body: 'To update or remove your booking details in a live deployment, call or message Rajesh Sharma directly using the contact details listed on the Contact screen.',
      },
    ],
  },
};

export const VEHICLE_CATEGORIES: VehicleCategory[] = [
  'All',
  'Hatchback',
  'Sedan',
  'SUV',
  'Tempo Traveller',
];

export const MOCK_CITIES: CitySuggestion[] = [
  { name: 'New Delhi', state: 'Delhi NCR', popularRoute: 'Airport / Railway Station' },
  { name: 'Jaipur', state: 'Rajasthan', popularRoute: 'Pink City Outstation' },
  { name: 'Agra', state: 'Uttar Pradesh', popularRoute: 'Yamuna Expressway' },
  { name: 'Chandigarh', state: 'Punjab & Haryana', popularRoute: 'NH44 Highway' },
  { name: 'Dehradun', state: 'Uttarakhand', popularRoute: 'Foothills & Valley' },
  { name: 'Haridwar', state: 'Uttarakhand', popularRoute: 'Pilgrimage Route' },
  { name: 'Shimla', state: 'Himachal Pradesh', popularRoute: 'Hill Station' },
  { name: 'Udaipur', state: 'Rajasthan', popularRoute: 'Lake City' },
];

export const VEHICLES: Vehicle[] = [
  {
    id: 'swift-dzire',
    name: 'Swift Dzire',
    category: 'Sedan',
    tagline: 'Most booked for city & highway trips',
    seats: 4,
    ac: true,
    fuel: 'Petrol / CNG',
    transmission: 'Manual',
    luggage: '2 large bags + 1 cabin bag',
    ratePerKm: 12,
    minKmPerDay: 250,
    driverAllowancePerDay: 300,
    nightCharge: 250,
    imageUrl: '/src/assets/images/vehicle_swift_dzire_1796903988562.jpg',
    seatLayoutRows: [2, 3],
    features: ['Dual AC vents', 'Music system', 'USB charging', 'Clean seat covers', 'Verified driver'],
    slides: [
      {
        type: 'photo',
        label: 'Exterior view',
        caption: 'Clean, well-maintained white Swift Dzire ready for highway & airport runs',
        imageUrl: '/src/assets/images/vehicle_swift_dzire_1796903988562.jpg',
        objectPosition: 'center center',
      },
      {
        type: 'detail_crop',
        label: 'Profile & comfort',
        caption: 'Spacious rear legroom and generous boot space for small families',
        imageUrl: '/src/assets/images/vehicle_swift_dzire_1796903988562.jpg',
        objectPosition: '70% 55%',
      },
      {
        type: 'cabin_diagram',
        label: 'Seating & luggage',
        caption: '4 passenger seats plus driver · 378L boot fits 2 large suitcases',
      },
    ],
  },
  {
    id: 'innova-crysta',
    name: 'Toyota Innova Crysta',
    category: 'SUV',
    tagline: 'Premium comfort for long outstation journeys',
    seats: 7,
    ac: true,
    fuel: 'Diesel',
    transmission: 'Manual',
    luggage: '4 large bags + roof carrier',
    ratePerKm: 18,
    minKmPerDay: 250,
    driverAllowancePerDay: 400,
    nightCharge: 350,
    imageUrl: '/src/assets/images/vehicle_innova_crysta_1796903987727.jpg',
    seatLayoutRows: [2, 2, 3],
    features: ['Captain seats', 'Rear AC climate control', 'Carrier on request', 'Extra legroom', 'Highway specialist'],
    slides: [
      {
        type: 'photo',
        label: 'Exterior view',
        caption: 'Toyota Innova Crysta — smooth suspension built for long Indian highways',
        imageUrl: '/src/assets/images/vehicle_innova_crysta_1796903987727.jpg',
        objectPosition: 'center center',
      },
      {
        type: 'detail_crop',
        label: 'Highway stance',
        caption: 'Plush middle-row captain seats and powerful cooling across all 3 rows',
        imageUrl: '/src/assets/images/vehicle_innova_crysta_1796903987727.jpg',
        objectPosition: '35% 50%',
      },
      {
        type: 'cabin_diagram',
        label: 'Seating & luggage',
        caption: '7 passenger seats (2 captain + 3 rear bench) · Roof carrier available',
      },
    ],
  },
  {
    id: 'maruti-ertiga',
    name: 'Maruti Ertiga',
    category: 'SUV',
    tagline: 'Value 6-seater for family outstation travel',
    seats: 6,
    ac: true,
    fuel: 'Petrol / CNG',
    transmission: 'Manual',
    luggage: '3 medium bags + roof carrier',
    ratePerKm: 15,
    minKmPerDay: 250,
    driverAllowancePerDay: 350,
    nightCharge: 300,
    imageUrl: '/src/assets/images/vehicle_maruti_ertiga_1796903989789.jpg',
    seatLayoutRows: [2, 3, 2],
    features: ['Roof-mounted rear AC', 'Reclining 2nd row', 'Fast USB ports', 'Bluetooth audio', 'Ample headroom'],
    slides: [
      {
        type: 'photo',
        label: 'Exterior view',
        caption: 'Maruti Ertiga — economical 6-passenger MPV for family outings',
        imageUrl: '/src/assets/images/vehicle_maruti_ertiga_1796903989789.jpg',
        objectPosition: 'center center',
      },
      {
        type: 'detail_crop',
        label: 'Cabin profile',
        caption: 'Easy third-row access with dual-zone AC cooling throughout the cabin',
        imageUrl: '/src/assets/images/vehicle_maruti_ertiga_1796903989789.jpg',
        objectPosition: '62% 52%',
      },
      {
        type: 'cabin_diagram',
        label: 'Seating & luggage',
        caption: '6 comfortable passenger seats · Flexible rear fold for extra bags',
      },
    ],
  },
  {
    id: 'tempo-traveller-12',
    name: 'Tempo Traveller 12-Seater',
    category: 'Tempo Traveller',
    tagline: 'Ideal for weddings, group tours & pilgrimages',
    seats: 12,
    ac: true,
    fuel: 'Diesel',
    transmission: 'Manual',
    luggage: '10+ suitcases (carrier + rear bay)',
    ratePerKm: 25,
    minKmPerDay: 250,
    driverAllowancePerDay: 500,
    nightCharge: 500,
    imageUrl: '/src/assets/images/vehicle_tempo_traveller_1796903998513.jpg',
    seatLayoutRows: [2, 3, 3, 3, 3],
    features: ['Push-back recliner seats', 'Individual AC vents', 'Reading lights', 'Full luggage carrier', 'Ice box on request'],
    slides: [
      {
        type: 'photo',
        label: 'Exterior view',
        caption: 'Force Tempo Traveller 12-seater with high roof and full luggage carrier',
        imageUrl: '/src/assets/images/vehicle_tempo_traveller_1796903998513.jpg',
        objectPosition: 'center center',
      },
      {
        type: 'detail_crop',
        label: 'Touring build',
        caption: 'Wide aisle, tinted panoramic windows, and reclining 1×2 touring seats',
        imageUrl: '/src/assets/images/vehicle_tempo_traveller_1796903998513.jpg',
        objectPosition: '30% 48%',
      },
      {
        type: 'cabin_diagram',
        label: 'Seating & luggage',
        caption: '12 push-back passenger seats · Heavy-duty roof carrier included',
      },
    ],
  },
  {
    id: 'hyundai-i20',
    name: 'Hyundai i20',
    category: 'Hatchback',
    tagline: 'Nimble & economical for solo or couple travel',
    seats: 4,
    ac: true,
    fuel: 'Petrol',
    transmission: 'Manual',
    luggage: '2 medium bags',
    ratePerKm: 10,
    minKmPerDay: 200,
    driverAllowancePerDay: 300,
    nightCharge: 250,
    imageUrl: '/src/assets/images/vehicle_hyundai_i20_1796903997554.jpg',
    seatLayoutRows: [2, 3],
    features: ['Chilled AC', 'Touchscreen audio', 'Smooth city handling', 'Clean interiors', 'First-aid kit'],
    slides: [
      {
        type: 'photo',
        label: 'Exterior view',
        caption: 'Hyundai i20 — smart, budget-friendly hatchback for short & day trips',
        imageUrl: '/src/assets/images/vehicle_hyundai_i20_1796903997554.jpg',
        objectPosition: 'center center',
      },
      {
        type: 'detail_crop',
        label: 'Urban agility',
        caption: 'Quiet petrol cabin ideal for city meetings, station transfers & weekend drives',
        imageUrl: '/src/assets/images/vehicle_hyundai_i20_1796903997554.jpg',
        objectPosition: '58% 55%',
      },
      {
        type: 'cabin_diagram',
        label: 'Seating & luggage',
        caption: '4 passenger seats · Compact 311L boot for 2 medium suitcases',
      },
    ],
  },
  {
    id: 'toyota-etios',
    name: 'Toyota Etios',
    category: 'Sedan',
    tagline: 'Dependable sedan with extra-wide rear bench',
    seats: 4,
    ac: true,
    fuel: 'Diesel',
    transmission: 'Manual',
    luggage: '3 large bags (595L boot)',
    ratePerKm: 11,
    minKmPerDay: 250,
    driverAllowancePerDay: 300,
    nightCharge: 250,
    imageUrl: '/src/assets/images/vehicle_toyota_etios_1796903990429.jpg',
    seatLayoutRows: [2, 3],
    features: ['Extra-large 595L boot', 'Wide rear seat', 'Strong AC', 'Bottle holders', 'Experienced chauffeur'],
    slides: [
      {
        type: 'photo',
        label: 'Exterior view',
        caption: 'Toyota Etios — trusted tourist sedan with best-in-class luggage capacity',
        imageUrl: '/src/assets/images/vehicle_toyota_etios_1796903990429.jpg',
        objectPosition: 'center center',
      },
      {
        type: 'detail_crop',
        label: 'Comfort & boot',
        caption: 'Flat rear floor and deep 595L trunk for effortless airport luggage loading',
        imageUrl: '/src/assets/images/vehicle_toyota_etios_1796903990429.jpg',
        objectPosition: '42% 55%',
      },
      {
        type: 'cabin_diagram',
        label: 'Seating & luggage',
        caption: '4 passenger seats · Massive 595L boot fits 3 large suitcases easily',
      },
    ],
  },
];

/**
 * Helper to format a YYYY-MM-DD string N days from today (local calendar).
 */
function offsetDateStr(daysFromToday: number): string {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + daysFromToday);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Mock pre-blocked dates per vehicle (dynamically placed in the upcoming 2 weeks
 * so availability checks and next-free-date suggestions can always be tested).
 */
export function getInitialBlockedDates(): Record<string, string[]> {
  return {
    'innova-crysta': [offsetDateStr(4), offsetDateStr(5), offsetDateStr(6)],
    'tempo-traveller-12': [offsetDateStr(7), offsetDateStr(8)],
    'swift-dzire': [offsetDateStr(9)],
    'maruti-ertiga': [offsetDateStr(5)],
  };
}
