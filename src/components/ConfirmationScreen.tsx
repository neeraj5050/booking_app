import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Home,
  MessageCircle,
  Phone,
  Share2,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/mockData';
import { STRINGS } from '../data/strings';
import type { BookingRecord } from '../types';
import { formatDateShort, formatTime12h } from '../utils/availability';
import { formatINR } from '../utils/fare';

interface ConfirmationScreenProps {
  booking: BookingRecord;
  onBackHome: () => void;
  onNotify: (message: string) => void;
}

export function buildBookingShareText(booking: BookingRecord): string {
  const datePart =
    booking.draft.tripType === 'round_trip' &&
    booking.draft.endDate &&
    booking.draft.endDate !== booking.draft.startDate
      ? `${formatDateShort(booking.draft.startDate)} to ${formatDateShort(booking.draft.endDate)}`
      : formatDateShort(booking.draft.startDate);

  return [
    `${BUSINESS_CONFIG.name} — Booking Confirmed`,
    `Code: ${booking.bookingCode}`,
    `Vehicle: ${booking.vehicleName}`,
    `Route: ${booking.draft.pickupLocation} → ${booking.draft.dropLocation} (${
      booking.draft.tripType === 'round_trip' ? 'Round trip' : 'One way'
    })`,
    `Pickup: ${datePart} at ${formatTime12h(booking.draft.startTime)}`,
    `Passengers: ${booking.draft.passengers}`,
    `Estimated Total: ${formatINR(booking.fare.total)}`,
    `Advance Paid: ${formatINR(booking.fare.advance)} | Balance Due: ${formatINR(booking.fare.balance)}`,
  ].join('\n');
}

export const ConfirmationScreen: React.FC<ConfirmationScreenProps> = ({
  booking,
  onBackHome,
  onNotify,
}) => {
  const [copied, setCopied] = useState(false);

  const shareText = buildBookingShareText(booking);
  const whatsappUrl = `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${BUSINESS_CONFIG.ownerName}, I just booked a cab with ${BUSINESS_CONFIG.name}.\n\n${shareText}`
  )}`;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(booking.bookingCode);
      setCopied(true);
      onNotify(`Booking code ${booking.bookingCode} copied`);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify(`Booking code: ${booking.bookingCode}`);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${BUSINESS_CONFIG.name} Booking ${booking.bookingCode}`,
          text: shareText,
        });
        return;
      } catch {
        // User cancelled share or unsupported context -> fall back to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(shareText);
      onNotify('Booking summary copied to clipboard');
    } catch {
      onNotify('Share summary ready — use WhatsApp to send directly');
    }
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[#f6f8fb]">
      <main className="flex-1 overflow-y-auto px-4 pt-6 pb-8">
        {/* Green Success Header */}
        <section className="rounded-2xl bg-emerald-700 p-5 text-center text-white shadow-[0_6px_22px_rgba(4,120,87,0.22)]">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/15">
            <CheckCircle2 className="h-8 w-8 text-emerald-100" aria-hidden="true" />
          </div>
          <p className="mt-3 text-xs font-semibold tracking-wide text-emerald-100">
            {STRINGS.confirmation.badge}
          </p>
          <h1 className="mt-1 text-2xl font-extrabold text-white">
            {STRINGS.confirmation.heading}
          </h1>

          {/* Booking Code Block */}
          <div className="mt-4 flex items-center justify-between rounded-xl bg-white/12 px-3.5 py-2.5">
            <div className="text-left">
              <p className="text-[11px] font-medium text-emerald-100">
                {STRINGS.confirmation.codeLabel}
              </p>
              <p className="font-mono text-lg font-bold tracking-wider text-white">
                {booking.bookingCode}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-white px-3 text-xs font-bold text-emerald-800 transition-colors hover:bg-emerald-50"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{STRINGS.confirmation.copiedCode}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{STRINGS.confirmation.copyCode}</span>
                </>
              )}
            </button>
          </div>
        </section>

        {/* Payment Summary */}
        <section className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-white p-3.5 shadow-[0_2px_10px_rgba(15,23,42,0.06)]">
            <p className="text-xs font-medium text-slate-500">
              {STRINGS.confirmation.advancePaid}
            </p>
            <p className="mt-1 font-mono text-xl font-bold tabular-nums text-emerald-700">
              {formatINR(booking.fare.advance)}
            </p>
          </div>
          <div className="rounded-2xl bg-white p-3.5 shadow-[0_2px_10px_rgba(15,23,42,0.06)]">
            <p className="text-xs font-medium text-slate-500">
              {STRINGS.confirmation.balanceDue}
            </p>
            <p className="mt-1 font-mono text-xl font-bold tabular-nums text-slate-900">
              {formatINR(booking.fare.balance)}
            </p>
          </div>
        </section>

        {/* Trip Summary Card */}
        <section className="mt-4 rounded-2xl bg-white p-4 shadow-[0_2px_12px_rgba(15,23,42,0.06)]">
          <h2 className="text-sm font-bold text-slate-900">
            {STRINGS.confirmation.tripSummaryHeading}
          </h2>
          <dl className="mt-3 divide-y divide-slate-100 text-sm">
            <div className="flex items-start justify-between gap-3 py-2.5 first:pt-0">
              <dt className="text-slate-500">Vehicle</dt>
              <dd className="text-right font-semibold text-slate-900">
                {booking.vehicleName}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-3 py-2.5">
              <dt className="text-slate-500">Route</dt>
              <dd className="text-right font-semibold text-slate-900">
                {booking.draft.pickupLocation} → {booking.draft.dropLocation}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-3 py-2.5">
              <dt className="text-slate-500">Trip type</dt>
              <dd className="text-right font-semibold text-slate-900">
                {booking.draft.tripType === 'round_trip'
                  ? `Round trip (${booking.fare.days} ${booking.fare.days === 1 ? 'day' : 'days'})`
                  : 'One way'}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-3 py-2.5">
              <dt className="text-slate-500">Pickup</dt>
              <dd className="text-right font-semibold tabular-nums text-slate-900">
                {formatDateShort(booking.draft.startDate)}, {formatTime12h(booking.draft.startTime)}
              </dd>
            </div>
            {booking.draft.tripType === 'round_trip' && (
              <div className="flex items-start justify-between gap-3 py-2.5">
                <dt className="text-slate-500">Return</dt>
                <dd className="text-right font-semibold tabular-nums text-slate-900">
                  {formatDateShort(booking.draft.endDate)}
                </dd>
              </div>
            )}
            <div className="flex items-start justify-between gap-3 py-2.5">
              <dt className="text-slate-500">Traveller</dt>
              <dd className="text-right font-semibold text-slate-900">
                {booking.draft.customerName} · +91 {booking.draft.customerPhone}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-3 py-2.5">
              <dt className="text-slate-500">Estimated total</dt>
              <dd className="text-right font-mono font-bold tabular-nums text-brand-900">
                {formatINR(booking.fare.total)}
              </dd>
            </div>
            {booking.draft.notes && (
              <div className="flex items-start justify-between gap-3 py-2.5 last:pb-0">
                <dt className="text-slate-500">Notes</dt>
                <dd className="max-w-[65%] text-right text-xs font-medium text-slate-700">
                  {booking.draft.notes}
                </dd>
              </div>
            )}
          </dl>
        </section>

        {/* Action Buttons */}
        <section className="mt-5 space-y-2.5">
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={`tel:${BUSINESS_CONFIG.phoneRaw}`}
              className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-brand-800 px-3 text-sm font-bold text-white transition-colors hover:bg-brand-900"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{STRINGS.confirmation.callOwner}</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-emerald-600 px-3 text-sm font-bold text-white transition-colors hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{STRINGS.confirmation.whatsappOwner}</span>
            </a>
          </div>

          <button
            type="button"
            onClick={handleShare}
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 shadow-xs transition-colors hover:bg-slate-50"
          >
            <Share2 className="h-4 w-4 text-brand-700" aria-hidden="true" />
            <span>{STRINGS.confirmation.shareBooking}</span>
          </button>

          <button
            type="button"
            onClick={onBackHome}
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 text-sm font-bold text-slate-950 transition-colors hover:bg-amber-400"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>{STRINGS.confirmation.backHome}</span>
          </button>
        </section>
      </main>
    </div>
  );
};
