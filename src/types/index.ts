export type VehicleCategory = 'All' | 'Hatchback' | 'Sedan' | 'SUV' | 'Tempo Traveller';

export type TripType = 'one_way' | 'round_trip';

export type PaymentMethod = 'upi' | 'card' | 'netbanking';

export type MainTab = 'home' | 'my_booking' | 'contact';

export type AppScreen =
  | 'splash'
  | 'home'
  | 'vehicle_detail'
  | 'booking_form'
  | 'fare_summary'
  | 'confirmation'
  | 'my_booking'
  | 'contact';

export interface VehicleSlide {
  type: 'photo' | 'detail_crop' | 'cabin_diagram';
  label: string;
  caption: string;
  imageUrl?: string;
  objectPosition?: string;
}

export interface Vehicle {
  id: string;
  name: string;
  category: Exclude<VehicleCategory, 'All'>;
  tagline: string;
  seats: number;
  ac: boolean;
  fuel: string;
  transmission: 'Manual' | 'Automatic';
  luggage: string;
  ratePerKm: number;
  minKmPerDay: number;
  driverAllowancePerDay: number;
  nightCharge: number;
  imageUrl: string;
  seatLayoutRows: number[];
  features: string[];
  slides: VehicleSlide[];
}

export interface CitySuggestion {
  name: string;
  state: string;
  popularRoute?: string;
}

export interface BusinessConfig {
  name: string;
  shortName: string;
  tagline: string;
  establishedYear: number;
  ownerName: string;
  phoneDisplay: string;
  phoneRaw: string; // e.g. +919811042789 for tel:
  whatsappNumber: string; // digits only with country code for wa.me
  email: string;
  address: string;
  hours: string;
  gstPercent: number;
  minLeadHours: number;
  advancePercent: number;
  minAdvanceAmount: number;
  nightStartHour: number; // 22 = 10:00 PM
  nightEndHour: number; // 5 = 05:00 AM
  extraChargesNote: string;
  cancellationPolicy: {
    title: string;
    points: string[];
  };
  privacyPolicy: {
    title: string;
    updatedDate: string;
    sections: { heading: string; body: string }[];
  };
}

export interface BookingDraft {
  vehicleId: string;
  tripType: TripType;
  pickupLocation: string;
  dropLocation: string;
  startDate: string; // YYYY-MM-DD
  startTime: string; // HH:MM (24h)
  endDate: string; // YYYY-MM-DD (used for round_trip)
  passengers: number;
  customerName: string;
  customerPhone: string;
  notes: string;
}

export interface FareBreakdown {
  days: number;
  oneWayDistanceKm: number;
  tripKm: number;
  minBillableKm: number;
  billableKm: number;
  ratePerKm: number;
  kmCharge: number;
  driverAllowancePerDay: number;
  driverAllowance: number;
  isNightPickup: boolean;
  nightCharge: number;
  gstPercent: number;
  gstAmount: number;
  total: number;
  advance: number;
  balance: number;
}

export interface BookingRecord {
  bookingCode: string;
  createdAt: string;
  status: 'Confirmed';
  paymentMethod: PaymentMethod;
  vehicleId: string;
  vehicleName: string;
  vehicleCategory: Vehicle['category'];
  vehicleImageUrl: string;
  draft: BookingDraft;
  fare: FareBreakdown;
}
