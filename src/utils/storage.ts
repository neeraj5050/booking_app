import type { BookingRecord } from '../types';
import { expandDateRange } from './availability';

const BOOKINGS_STORAGE_KEY = 'sharma_travels_bookings_v1';
const BLOCKED_DATES_STORAGE_KEY = 'sharma_travels_blocked_dates_v1';

export function loadSavedBookings(): BookingRecord[] {
  try {
    const raw = window.localStorage.getItem(BOOKINGS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as BookingRecord[]) : [];
  } catch {
    return [];
  }
}

export function loadExtraBlockedDates(): Record<string, string[]> {
  try {
    const raw = window.localStorage.getItem(BLOCKED_DATES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, string[]>) : {};
  } catch {
    return {};
  }
}

export function saveBookingAndBlockDates(booking: BookingRecord): {
  bookings: BookingRecord[];
  blockedDates: Record<string, string[]>;
} {
  const existing = loadSavedBookings();
  const bookings = [booking, ...existing];

  const blockedDates = loadExtraBlockedDates();
  const endDate =
    booking.draft.tripType === 'round_trip'
      ? booking.draft.endDate || booking.draft.startDate
      : booking.draft.startDate;
  const datesToBlock = expandDateRange(booking.draft.startDate, endDate);
  const currentForVehicle = new Set(blockedDates[booking.vehicleId] ?? []);
  for (const d of datesToBlock) {
    currentForVehicle.add(d);
  }
  blockedDates[booking.vehicleId] = Array.from(currentForVehicle).sort();

  try {
    window.localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
    window.localStorage.setItem(BLOCKED_DATES_STORAGE_KEY, JSON.stringify(blockedDates));
  } catch {
    // Gracefully continue in-memory if storage quota or private mode blocks writes
  }

  return { bookings, blockedDates };
}

export function normalizeIndianPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function findBookingByCodeAndPhone(
  bookings: BookingRecord[],
  code: string,
  phone: string
): BookingRecord | null {
  const normalizedCode = code.trim().toUpperCase();
  const normalizedPhone = normalizeIndianPhone(phone);
  if (!normalizedCode || normalizedPhone.length !== 10) return null;

  return (
    bookings.find(
      (b) =>
        b.bookingCode.toUpperCase() === normalizedCode &&
        normalizeIndianPhone(b.draft.customerPhone) === normalizedPhone
    ) ?? null
  );
}
