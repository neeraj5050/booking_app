import type { BookingDraft, BusinessConfig, FareBreakdown, Vehicle } from '../types';

/**
 * Format a number in Indian Rupees with standard Indian comma grouping (e.g. ₹5,440 or ₹1,25,000).
 */
export function formatINR(amount: number): string {
  const safe = Math.round(Number.isFinite(amount) ? amount : 0);
  return `₹${safe.toLocaleString('en-IN')}`;
}

/**
 * Deterministic pseudo-random distance between 20 km and 400 km derived from
 * pickup + drop text. The same input pair always produces the exact same distance.
 */
export function getStableMockDistance(pickup: string, drop: string): number {
  const normalizedA = pickup.trim().toLowerCase().replace(/\s+/g, ' ');
  const normalizedB = drop.trim().toLowerCase().replace(/\s+/g, ' ');
  const key = `${normalizedA}::${normalizedB}`;

  // FNV-1a 32-bit hash for clean, well-distributed determinism
  let hash = 2166136261;
  for (let i = 0; i < key.length; i += 1) {
    hash ^= key.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const positive = hash >>> 0;
  // Map to 20..400 km (inclusive), rounded to nearest 5 km for natural highway figures
  const rawKm = 20 + (positive % 381);
  return Math.min(400, Math.max(20, Math.round(rawKm / 5) * 5));
}

/**
 * Calendar days from startDate to endDate inclusive (minimum 1).
 */
export function countInclusiveDays(startDate: string, endDate?: string): number {
  if (!startDate) return 1;
  if (!endDate) return 1;

  const [sy, sm, sd] = startDate.split('-').map(Number);
  const [ey, em, ed] = endDate.split('-').map(Number);
  if (!sy || !sm || !sd || !ey || !em || !ed) return 1;

  const startUtc = Date.UTC(sy, sm - 1, sd);
  const endUtc = Date.UTC(ey, em - 1, ed);
  const diffDays = Math.floor((endUtc - startUtc) / (1000 * 60 * 60 * 24)) + 1;
  return Math.max(1, diffDays);
}

/**
 * Checks whether a 24-hour HH:MM pickup time falls inside the night window (default 22:00 to 05:00).
 */
export function isNightPickupTime(
  timeStr: string,
  nightStartHour = 22,
  nightEndHour = 5
): boolean {
  if (!timeStr || !timeStr.includes(':')) return false;
  const [hourStr, minStr] = timeStr.split(':');
  const hour = Number(hourStr);
  const minute = Number(minStr);
  if (!Number.isFinite(hour) || !Number.isFinite(minute)) return false;

  const totalMinutes = hour * 60 + minute;
  const startMinutes = nightStartHour * 60;
  const endMinutes = nightEndHour * 60;

  // Wraps midnight: 22:00 (1320) through 23:59, and 00:00 up to 05:00 (300)
  return totalMinutes >= startMinutes || totalMinutes < endMinutes;
}

/**
 * ============================================================================
 * PURE FARE CALCULATION ENGINE
 * ============================================================================
 * All pricing rules live in this single function so they are straightforward to edit.
 *
 * Rules:
 * - days = calendar days from start to end date inclusive (minimum 1; 1 for one-way)
 * - oneWayDistanceKm = deterministic mock distance (20–400 km) from pickup + drop
 * - tripKm = round trip ? distance * 2 : distance
 * - billableKm = max(tripKm, minKmPerDay * days)
 * - kmCharge = billableKm * ratePerKm
 * - driverAllowance = allowancePerDay * days
 * - nightCharge = pickup time between 22:00 and 05:00 ? vehicle.nightCharge : 0
 * - gstAmount = round((kmCharge + driverAllowance + nightCharge) * gstPercent / 100)
 * - total = kmCharge + driverAllowance + nightCharge + gstAmount
 * - advance = min(total, max(ceil(total * 20%), 500))
 * - balance = total - advance
 */
export function calculateFare(
  vehicle: Vehicle,
  draft: BookingDraft,
  config: BusinessConfig
): FareBreakdown {
  const days =
    draft.tripType === 'round_trip'
      ? countInclusiveDays(draft.startDate, draft.endDate || draft.startDate)
      : 1;

  const oneWayDistanceKm = getStableMockDistance(draft.pickupLocation, draft.dropLocation);
  const tripKm = draft.tripType === 'round_trip' ? oneWayDistanceKm * 2 : oneWayDistanceKm;
  const minBillableKm = vehicle.minKmPerDay * days;
  const billableKm = Math.max(tripKm, minBillableKm);

  const kmCharge = billableKm * vehicle.ratePerKm;
  const driverAllowance = vehicle.driverAllowancePerDay * days;
  const isNightPickup = isNightPickupTime(
    draft.startTime,
    config.nightStartHour,
    config.nightEndHour
  );
  const nightCharge = isNightPickup ? vehicle.nightCharge : 0;

  const subtotal = kmCharge + driverAllowance + nightCharge;
  const gstAmount = Math.round(subtotal * (config.gstPercent / 100));
  const total = subtotal + gstAmount;

  const computedAdvance = Math.max(
    Math.ceil(total * (config.advancePercent / 100)),
    config.minAdvanceAmount
  );
  const advance = Math.min(total, computedAdvance);
  const balance = Math.max(0, total - advance);

  return {
    days,
    oneWayDistanceKm,
    tripKm,
    minBillableKm,
    billableKm,
    ratePerKm: vehicle.ratePerKm,
    kmCharge,
    driverAllowancePerDay: vehicle.driverAllowancePerDay,
    driverAllowance,
    isNightPickup,
    nightCharge,
    gstPercent: config.gstPercent,
    gstAmount,
    total,
    advance,
    balance,
  };
}

/**
 * Generate a readable booking code like BK-7F3K9Q.
 */
export function generateBookingCode(): string {
  const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  let suffix = '';
  for (let i = 0; i < 6; i += 1) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `BK-${suffix}`;
}
