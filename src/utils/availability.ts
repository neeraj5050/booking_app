import { getInitialBlockedDates } from '../data/mockData';
import type { BookingRecord } from '../types';

export function toDateStr(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseDateStr(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 12, 0, 0, 0);
}

export function addDaysToDateStr(dateStr: string, daysToAdd: number): string {
  const date = parseDateStr(dateStr);
  date.setDate(date.getDate() + daysToAdd);
  return toDateStr(date);
}

export function expandDateRange(startDate: string, endDate?: string): string[] {
  if (!startDate) return [];
  const effectiveEnd = endDate && endDate >= startDate ? endDate : startDate;
  const results: string[] = [];
  let cursor = startDate;
  let guard = 0;
  while (cursor <= effectiveEnd && guard < 90) {
    results.push(cursor);
    cursor = addDaysToDateStr(cursor, 1);
    guard += 1;
  }
  return results;
}

export function getBlockedDatesForVehicle(
  vehicleId: string,
  localBookings: BookingRecord[],
  extraBlockedMap: Record<string, string[]> = {}
): Set<string> {
  const initialMap = getInitialBlockedDates();
  const blocked = new Set<string>(initialMap[vehicleId] ?? []);

  for (const d of extraBlockedMap[vehicleId] ?? []) {
    blocked.add(d);
  }

  for (const booking of localBookings) {
    if (booking.vehicleId !== vehicleId) continue;
    const end =
      booking.draft.tripType === 'round_trip'
        ? booking.draft.endDate || booking.draft.startDate
        : booking.draft.startDate;
    for (const d of expandDateRange(booking.draft.startDate, end)) {
      blocked.add(d);
    }
  }

  return blocked;
}

export interface AvailabilityResult {
  available: boolean;
  conflictingDates: string[];
  suggestedStartDate?: string;
  suggestedEndDate?: string;
}

export function checkVehicleAvailability(
  vehicleId: string,
  startDate: string,
  endDate: string,
  localBookings: BookingRecord[],
  extraBlockedMap: Record<string, string[]> = {}
): AvailabilityResult {
  if (!startDate) {
    return { available: true, conflictingDates: [] };
  }

  const effectiveEnd = endDate && endDate >= startDate ? endDate : startDate;
  const requestedDates = expandDateRange(startDate, effectiveEnd);
  const blocked = getBlockedDatesForVehicle(vehicleId, localBookings, extraBlockedMap);
  const conflictingDates = requestedDates.filter((d) => blocked.has(d));

  if (conflictingDates.length === 0) {
    return { available: true, conflictingDates: [] };
  }

  // Scan forward from startDate + 1 (or today) to find the next contiguous free slot of equal length
  const durationDays = requestedDates.length;
  const todayStr = toDateStr(new Date());
  let candidateStart = startDate > todayStr ? addDaysToDateStr(startDate, 1) : addDaysToDateStr(todayStr, 1);

  let suggestedStartDate: string | undefined;
  let suggestedEndDate: string | undefined;

  for (let attempt = 0; attempt < 60; attempt += 1) {
    const candidateEnd = addDaysToDateStr(candidateStart, durationDays - 1);
    const windowDates = expandDateRange(candidateStart, candidateEnd);
    const hasConflict = windowDates.some((d) => blocked.has(d));
    if (!hasConflict) {
      suggestedStartDate = candidateStart;
      suggestedEndDate = candidateEnd;
      break;
    }
    candidateStart = addDaysToDateStr(candidateStart, 1);
  }

  return {
    available: false,
    conflictingDates,
    suggestedStartDate,
    suggestedEndDate,
  };
}

/**
 * Validates that the requested pickup date + time is at least `minLeadHours` from now.
 */
export function isPickupAtLeastHoursAhead(
  startDate: string,
  startTime: string,
  minLeadHours: number
): boolean {
  if (!startDate || !startTime) return false;
  const [y, m, d] = startDate.split('-').map(Number);
  const [hh, mm] = startTime.split(':').map(Number);
  if (!y || !m || !d || !Number.isFinite(hh) || !Number.isFinite(mm)) return false;

  const pickup = new Date(y, m - 1, d, hh, mm, 0, 0);
  const minAllowed = new Date(Date.now() + minLeadHours * 60 * 60 * 1000);
  return pickup.getTime() >= minAllowed.getTime();
}

/**
 * Provides a sensible default pickup date & time (tomorrow at 09:00 AM, guaranteed > 6h ahead).
 */
export function getDefaultPickupSchedule(): {
  startDate: string;
  startTime: string;
  endDate: string;
} {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const startDate = toDateStr(tomorrow);
  const endDate = addDaysToDateStr(startDate, 1);
  return {
    startDate,
    startTime: '09:00',
    endDate,
  };
}

export function formatDateShort(dateStr: string): string {
  if (!dateStr) return '—';
  const date = parseDateStr(dateStr);
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatDateCompact(dateStr: string): string {
  if (!dateStr) return '—';
  const date = parseDateStr(dateStr);
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
  });
}

export function formatTime12h(timeStr: string): string {
  if (!timeStr || !timeStr.includes(':')) return '—';
  const [hh, mm] = timeStr.split(':').map(Number);
  if (!Number.isFinite(hh) || !Number.isFinite(mm)) return timeStr;
  const suffix = hh >= 12 ? 'PM' : 'AM';
  const h12 = hh % 12 === 0 ? 12 : hh % 12;
  return `${h12}:${String(mm).padStart(2, '0')} ${suffix}`;
}
