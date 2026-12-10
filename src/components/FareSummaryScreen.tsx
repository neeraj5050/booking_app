import React, { useState } from 'react';
import { ArrowLeft, Info, Moon, ShieldCheck } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/mockData';
import { STRINGS } from '../data/strings';
import type { BookingDraft, FareBreakdown, Vehicle } from '../types';
import { formatDateShort, formatTime12h } from '../utils/availability';
import { formatINR } from '../utils/fare';

interface FareSummaryScreenProps {
  vehicle: Vehicle;
  draft: BookingDraft;
  fare: FareBreakdown;
  onBack: () => void;
  onOpenPolicy: () => void;
  onProceedToPay: () => void;
}

export const FareSummaryScreen: React.FC<FareSummaryScreenProps> = ({
  vehicle,
  draft,
  fare,
  onBack,
  onOpenPolicy,
  onProceedToPay,
}) => {
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [showTermsError, setShowTermsError] = useState(false);

  const handlePayClick = () => {
    if (!acceptedTerms) {
      setShowTermsError(true);
      return;
    }
    onProceedToPay();
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[#f6f8fb]">
      {/* Header */}
      <header className="flex h-[54px] shrink-0 items-center justify-between border-b border-slate-200/80 bg-white px-2">
        <button
          type="button"
          onClick={onBack}
          aria-label="Edit trip details"
          className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-brand-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="truncate px-2 text-base font-bold text-slate-900">{STRINGS.fare.title}</h1>
        <div className="w-11" aria-hidden="true" />
      </header>

      {/* Body */}
      <main className="flex-1 overflow-y-auto px-4 pt-4 pb-6">
        <div className="space-y-4">
          {/* Trip Snapshot Card */}
          <section className="rounded-2xl bg-brand-900 p-4 text-white shadow-[0_4px_18px_rgba(13,47,90,0.18)]">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-blue-200">
                  {draft.tripType === 'round_trip'
                    ? `Round trip · ${fare.days} ${fare.days === 1 ? 'day' : 'days'}`
                    : 'One way trip'}
                </p>
                <h2 className="mt-1 text-lg font-bold leading-snug text-white">
                  {draft.pickupLocation} → {draft.dropLocation}
                </h2>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-white/15 pt-3 text-xs text-blue-100">
              <span className="font-semibold text-white">{vehicle.name}</span>
              <span aria-hidden="true">·</span>
              <span>
                {formatDateShort(draft.startDate)}
                {draft.tripType === 'round_trip' && draft.endDate !== draft.startDate
                  ? ` to ${formatDateShort(draft.endDate)}`
                  : ''}
              </span>
              <span aria-hidden="true">·</span>
              <span>{formatTime12h(draft.startTime)}</span>
              <span aria-hidden="true">·</span>
              <span>
                {draft.passengers} {draft.passengers === 1 ? 'passenger' : 'passengers'}
              </span>
            </div>
          </section>

          {/* Itemised Fare Breakdown */}
          <section className="rounded-2xl bg-white p-4 shadow-[0_2px_12px_rgba(15,23,42,0.06)]">
            <h3 className="text-sm font-bold text-slate-900">{STRINGS.fare.breakdownHeading}</h3>

            <dl className="mt-3 divide-y divide-slate-100 text-sm">
              <div className="flex items-center justify-between gap-3 py-2.5 first:pt-0">
                <dt className="text-slate-600">{STRINGS.fare.estimatedDistance}</dt>
                <dd className="font-mono font-semibold tabular-nums text-slate-900">
                  {fare.oneWayDistanceKm} km
                  {draft.tripType === 'round_trip' ? ` (×2 = ${fare.tripKm} km)` : ''}
                </dd>
              </div>

              <div className="flex items-start justify-between gap-3 py-2.5">
                <dt className="text-slate-600">
                  <span>{STRINGS.fare.billableKm}</span>
                  {fare.billableKm > fare.tripKm && (
                    <span className="block text-[11px] text-slate-500">
                      Min {vehicle.minKmPerDay} km/day × {fare.days}{' '}
                      {fare.days === 1 ? 'day' : 'days'}
                    </span>
                  )}
                </dt>
                <dd className="shrink-0 font-mono font-semibold tabular-nums text-slate-900">
                  {fare.billableKm} km
                </dd>
              </div>

              <div className="flex items-start justify-between gap-3 py-2.5">
                <dt className="text-slate-600">
                  <span>{STRINGS.fare.kmCharge}</span>
                  <span className="block text-[11px] tabular-nums text-slate-500">
                    {fare.billableKm} km × {formatINR(fare.ratePerKm)}/km
                  </span>
                </dt>
                <dd className="shrink-0 font-mono font-semibold tabular-nums text-slate-900">
                  {formatINR(fare.kmCharge)}
                </dd>
              </div>

              <div className="flex items-start justify-between gap-3 py-2.5">
                <dt className="text-slate-600">
                  <span>{STRINGS.fare.driverAllowance}</span>
                  <span className="block text-[11px] tabular-nums text-slate-500">
                    {formatINR(fare.driverAllowancePerDay)}/day × {fare.days}{' '}
                    {fare.days === 1 ? 'day' : 'days'}
                  </span>
                </dt>
                <dd className="shrink-0 font-mono font-semibold tabular-nums text-slate-900">
                  {formatINR(fare.driverAllowance)}
                </dd>
              </div>

              {fare.isNightPickup && (
                <div className="flex items-start justify-between gap-3 py-2.5">
                  <dt className="flex items-center gap-1.5 text-slate-600">
                    <Moon className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
                    <span>{STRINGS.fare.nightCharge}</span>
                  </dt>
                  <dd className="shrink-0 font-mono font-semibold tabular-nums text-slate-900">
                    {formatINR(fare.nightCharge)}
                  </dd>
                </div>
              )}

              {fare.gstPercent > 0 && (
                <div className="flex items-center justify-between gap-3 py-2.5">
                  <dt className="text-slate-600">
                    {STRINGS.fare.gstLabel} ({fare.gstPercent}%)
                  </dt>
                  <dd className="font-mono font-semibold tabular-nums text-slate-900">
                    {formatINR(fare.gstAmount)}
                  </dd>
                </div>
              )}

              <div className="flex items-center justify-between gap-3 pt-3 text-base font-bold text-slate-950">
                <dt>{STRINGS.fare.totalFare}</dt>
                <dd className="font-mono text-lg tabular-nums text-brand-900">
                  {formatINR(fare.total)}
                </dd>
              </div>
            </dl>
          </section>

          {/* Advance vs Balance Split */}
          <section className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-amber-50 p-3.5 ring-1 ring-amber-200/80">
              <p className="text-xs font-semibold text-amber-900">{STRINGS.fare.payNowLabel}</p>
              <p className="mt-1 font-mono text-xl font-bold tabular-nums text-slate-950">
                {formatINR(fare.advance)}
              </p>
              <p className="mt-0.5 text-[11px] text-amber-800">
                {BUSINESS_CONFIG.advancePercent}% advance (min {formatINR(BUSINESS_CONFIG.minAdvanceAmount)})
              </p>
            </div>

            <div className="rounded-2xl bg-white p-3.5 shadow-[0_2px_10px_rgba(15,23,42,0.05)]">
              <p className="text-xs font-semibold text-slate-600">{STRINGS.fare.balanceLabel}</p>
              <p className="mt-1 font-mono text-xl font-bold tabular-nums text-slate-900">
                {formatINR(fare.balance)}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">Pay directly to driver</p>
            </div>
          </section>

          {/* Disclaimer Notice */}
          <div className="flex items-start gap-2.5 rounded-2xl bg-brand-50 p-3.5 text-xs leading-relaxed text-brand-950">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
            <div>
              <p className="font-bold">{STRINGS.fare.estimateBanner}</p>
              <p className="mt-0.5 text-slate-600">{BUSINESS_CONFIG.extraChargesNote}</p>
            </div>
          </div>

          {/* Terms & Cancellation Checkbox */}
          <section className="rounded-2xl bg-white p-4 shadow-[0_2px_12px_rgba(15,23,42,0.06)]">
            <label className="flex min-h-[44px] cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => {
                  setAcceptedTerms(e.target.checked);
                  if (e.target.checked) setShowTermsError(false);
                }}
                className="mt-0.5 h-5 w-5 shrink-0 rounded border-slate-300 accent-brand-800"
              />
              <span className="text-xs leading-relaxed text-slate-700">
                {STRINGS.fare.termsCheckbox}{' '}
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenPolicy();
                  }}
                  className="font-bold text-brand-700 underline underline-offset-2 hover:text-brand-900"
                >
                  {STRINGS.fare.viewPolicy}
                </button>
              </span>
            </label>

            {showTermsError && (
              <p role="alert" className="mt-2 text-xs font-semibold text-red-600">
                {STRINGS.fare.termsError}
              </p>
            )}
          </section>
        </div>
      </main>

      {/* Sticky Pay CTA */}
      <div className="shrink-0 border-t border-slate-200/90 bg-white px-4 py-3">
        <button
          type="button"
          onClick={handlePayClick}
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 text-sm font-bold text-slate-950 shadow-sm transition-all hover:bg-amber-400 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
        >
          <ShieldCheck className="h-4 w-4 stroke-[2.4]" aria-hidden="true" />
          <span className="tabular-nums">
            {STRINGS.fare.payBtnPrefix} {formatINR(fare.advance)}
          </span>
        </button>
      </div>
    </div>
  );
};
