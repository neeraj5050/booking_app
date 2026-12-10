import React, { useState } from 'react';
import {
  Car,
  CheckCircle2,
  ChevronRight,
  MessageCircle,
  Phone,
  Search,
  Share2,
  X,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/mockData';
import { STRINGS } from '../data/strings';
import type { BookingRecord } from '../types';
import { formatDateShort, formatTime12h } from '../utils/availability';
import { formatINR } from '../utils/fare';
import { findBookingByCodeAndPhone } from '../utils/storage';
import { buildBookingShareText } from './ConfirmationScreen';

interface MyBookingScreenProps {
  bookings: BookingRecord[];
  onBrowseVehicles: () => void;
  onNotify: (message: string) => void;
}

export const MyBookingScreen: React.FC<MyBookingScreenProps> = ({
  bookings,
  onBrowseVehicles,
  onNotify,
}) => {
  const [codeInput, setCodeInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [foundBooking, setFoundBooking] = useState<BookingRecord | null>(null);
  const [inspectedBooking, setInspectedBooking] = useState<BookingRecord | null>(null);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSearched(true);
    const match = findBookingByCodeAndPhone(bookings, codeInput, phoneInput);
    setFoundBooking(match);
    if (match) {
      setInspectedBooking(match);
    }
  };

  const handleShareBooking = async (booking: BookingRecord) => {
    const text = buildBookingShareText(booking);
    if (navigator.share) {
      try {
        await navigator.share({ title: `Booking ${booking.bookingCode}`, text });
        return;
      } catch {
        // Fallback below
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      onNotify('Booking summary copied to clipboard');
    } catch {
      onNotify(`Booking code: ${booking.bookingCode}`);
    }
  };

  const activeBooking = inspectedBooking;

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[#f6f8fb]">
      {/* Header */}
      <header className="flex h-[54px] shrink-0 items-center justify-between bg-brand-900 px-4 text-white">
        <h1 className="text-base font-bold tracking-tight text-white">
          {STRINGS.myBooking.title}
        </h1>
      </header>

      <main className="flex-1 overflow-y-auto px-4 pt-4 pb-6">
        <div className="space-y-5">
          {/* Lookup Form */}
          <section className="rounded-2xl bg-white p-4 shadow-[0_2px_12px_rgba(15,23,42,0.06)]">
            <h2 className="text-base font-bold text-slate-900">
              {STRINGS.myBooking.lookupHeading}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              {STRINGS.myBooking.lookupSubtitle}
            </p>

            <form onSubmit={handleLookup} className="mt-3.5 space-y-3">
              <div>
                <label htmlFor="lookup-code" className="block text-xs font-bold text-slate-700">
                  Booking code
                </label>
                <input
                  id="lookup-code"
                  type="text"
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
                  placeholder={STRINGS.myBooking.codePlaceholder}
                  className="mt-1 min-h-[46px] w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 font-mono text-sm font-semibold tracking-wider text-slate-900 uppercase placeholder:font-sans placeholder:font-normal placeholder:tracking-normal placeholder:normal-case placeholder:text-slate-400 focus:border-brand-700 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="lookup-phone" className="block text-xs font-bold text-slate-700">
                  Mobile number
                </label>
                <input
                  id="lookup-phone"
                  type="tel"
                  inputMode="numeric"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  placeholder={STRINGS.myBooking.phonePlaceholder}
                  className="mt-1 min-h-[46px] w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 font-mono text-sm font-medium tabular-nums text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:border-brand-700 focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-brand-800 px-4 text-sm font-bold text-white transition-colors hover:bg-brand-900 active:scale-[0.98]"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                <span>{STRINGS.myBooking.searchBtn}</span>
              </button>
            </form>

            {hasSearched && !foundBooking && (
              <div
                role="status"
                className="mt-3.5 rounded-xl bg-amber-50 p-3.5 text-center ring-1 ring-amber-200/80"
              >
                <p className="text-sm font-bold text-amber-950">{STRINGS.myBooking.notFound}</p>
                <p className="mt-1 text-xs text-amber-800">{STRINGS.myBooking.notFoundHint}</p>
              </div>
            )}
          </section>

          {/* Active / Inspected Booking Detail Card */}
          {activeBooking && (
            <section className="rounded-2xl bg-white p-4 shadow-[0_4px_18px_rgba(13,47,90,0.1)] ring-1 ring-brand-100">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Confirmed booking</span>
                  </div>
                  <p className="mt-1 font-mono text-lg font-bold tracking-wide text-brand-900">
                    {activeBooking.bookingCode}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setInspectedBooking(null)}
                  aria-label="Close booking details"
                  className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <dl className="mt-3 divide-y divide-slate-100 text-sm">
                <div className="flex justify-between gap-2 py-2">
                  <dt className="text-slate-500">Vehicle</dt>
                  <dd className="font-semibold text-slate-900">{activeBooking.vehicleName}</dd>
                </div>
                <div className="flex justify-between gap-2 py-2">
                  <dt className="text-slate-500">Route</dt>
                  <dd className="text-right font-semibold text-slate-900">
                    {activeBooking.draft.pickupLocation} → {activeBooking.draft.dropLocation}
                  </dd>
                </div>
                <div className="flex justify-between gap-2 py-2">
                  <dt className="text-slate-500">Pickup</dt>
                  <dd className="text-right font-semibold tabular-nums text-slate-900">
                    {formatDateShort(activeBooking.draft.startDate)},{' '}
                    {formatTime12h(activeBooking.draft.startTime)}
                  </dd>
                </div>
                {activeBooking.draft.tripType === 'round_trip' && (
                  <div className="flex justify-between gap-2 py-2">
                    <dt className="text-slate-500">Return</dt>
                    <dd className="font-semibold tabular-nums text-slate-900">
                      {formatDateShort(activeBooking.draft.endDate)}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between gap-2 py-2">
                  <dt className="text-slate-500">Traveller</dt>
                  <dd className="text-right font-semibold text-slate-900">
                    {activeBooking.draft.customerName} · {activeBooking.draft.passengers} pax
                  </dd>
                </div>
                <div className="flex justify-between gap-2 py-2">
                  <dt className="text-slate-500">Advance paid</dt>
                  <dd className="font-mono font-bold tabular-nums text-emerald-700">
                    {formatINR(activeBooking.fare.advance)}
                  </dd>
                </div>
                <div className="flex justify-between gap-2 py-2">
                  <dt className="text-slate-500">Balance due</dt>
                  <dd className="font-mono font-bold tabular-nums text-slate-900">
                    {formatINR(activeBooking.fare.balance)}
                  </dd>
                </div>
              </dl>

              <div className="mt-3 grid grid-cols-3 gap-2 pt-2 border-t border-slate-100">
                <a
                  href={`tel:${BUSINESS_CONFIG.phoneRaw}`}
                  className="flex min-h-[42px] items-center justify-center gap-1 rounded-xl bg-brand-50 text-xs font-bold text-brand-800 hover:bg-brand-100"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  Call
                </a>
                <a
                  href={`https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                    `Hello, checking on booking ${activeBooking.bookingCode}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[42px] items-center justify-center gap-1 rounded-xl bg-emerald-50 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => handleShareBooking(activeBooking)}
                  className="flex min-h-[42px] items-center justify-center gap-1 rounded-xl bg-slate-100 text-xs font-bold text-slate-800 hover:bg-slate-200"
                >
                  <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Share
                </button>
              </div>
            </section>
          )}

          {/* Device Bookings List */}
          <section>
            <div className="mb-2.5 flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900">
                {STRINGS.myBooking.deviceBookingsHeading}
              </h2>
              <span className="font-mono text-xs font-semibold tabular-nums text-slate-500">
                {bookings.length}
              </span>
            </div>

            {bookings.length === 0 ? (
              <div className="rounded-2xl bg-white px-5 py-8 text-center shadow-[0_2px_12px_rgba(15,23,42,0.06)]">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                  <Car className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="mt-3 text-sm font-medium text-slate-700">
                  {STRINGS.myBooking.noDeviceBookings}
                </p>
                <button
                  type="button"
                  onClick={onBrowseVehicles}
                  className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-amber-500 px-5 text-sm font-bold text-slate-950 hover:bg-amber-400"
                >
                  {STRINGS.myBooking.browseVehiclesBtn}
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {bookings.map((item) => {
                  const selected = inspectedBooking?.bookingCode === item.bookingCode;
                  return (
                    <button
                      key={item.bookingCode}
                      type="button"
                      onClick={() => setInspectedBooking(item)}
                      className={`flex w-full items-center justify-between gap-3 rounded-2xl bg-white p-4 text-left shadow-[0_2px_10px_rgba(15,23,42,0.06)] transition-all hover:bg-slate-50 active:scale-[0.985] ${
                        selected ? 'ring-2 ring-brand-700' : ''
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <span className="font-mono font-bold text-brand-800">
                            {item.bookingCode}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-emerald-700">Confirmed</span>
                        </div>
                        <p className="mt-1 truncate text-sm font-bold text-slate-900">
                          {item.draft.pickupLocation} → {item.draft.dropLocation}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-slate-600">
                          {item.vehicleName} · {formatDateShort(item.draft.startDate)} ·{' '}
                          <span className="font-mono font-semibold tabular-nums text-slate-800">
                            {formatINR(item.fare.total)}
                          </span>
                        </p>
                      </div>
                      <ChevronRight className="h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};
