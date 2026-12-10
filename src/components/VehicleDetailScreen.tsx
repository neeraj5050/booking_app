import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Briefcase,
  CalendarClock,
  Check,
  ChevronLeft,
  ChevronRight,
  Fuel,
  Gauge,
  Info,
  Snowflake,
  Users,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/mockData';
import { STRINGS } from '../data/strings';
import type { BookingRecord, Vehicle } from '../types';
import { formatDateCompact, getBlockedDatesForVehicle, toDateStr } from '../utils/availability';
import { formatINR } from '../utils/fare';
import { VehicleImage } from './VehicleImage';

interface VehicleDetailScreenProps {
  vehicle: Vehicle;
  bookings: BookingRecord[];
  extraBlockedDates: Record<string, string[]>;
  onBack: () => void;
  onBookNow: () => void;
}

export const VehicleDetailScreen: React.FC<VehicleDetailScreenProps> = ({
  vehicle,
  bookings,
  extraBlockedDates,
  onBack,
  onBookNow,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);

  const upcomingBusyDates = useMemo(() => {
    const todayStr = toDateStr(new Date());
    const blocked = Array.from(
      getBlockedDatesForVehicle(vehicle.id, bookings, extraBlockedDates)
    )
      .filter((d) => d >= todayStr)
      .sort()
      .slice(0, 6);
    return blocked;
  }, [vehicle.id, bookings, extraBlockedDates]);

  const totalSlides = vehicle.slides.length;
  const currentSlide = vehicle.slides[slideIndex] ?? vehicle.slides[0];

  const handlePrev = () => {
    setSlideIndex((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  const specs = [
    { label: 'Seating', value: `${vehicle.seats} passengers`, icon: Users },
    { label: 'Climate', value: vehicle.ac ? 'Full AC' : 'Non-AC', icon: Snowflake },
    { label: 'Fuel', value: vehicle.fuel, icon: Fuel },
    { label: 'Gearbox', value: vehicle.transmission, icon: Gauge },
    { label: 'Luggage', value: vehicle.luggage, icon: Briefcase },
  ];

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[#f6f8fb]">
      {/* Compact Sticky Top Bar */}
      <header className="flex h-[54px] shrink-0 items-center justify-between border-b border-slate-200/80 bg-white px-2">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to vehicles"
          className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-brand-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="truncate px-2 text-base font-bold text-slate-900">
          {vehicle.name}
        </h1>
        <div className="w-11" aria-hidden="true" />
      </header>

      {/* Scrollable Content */}
      <main className="flex-1 overflow-y-auto pb-6">
        {/* 3-Slide Image Carousel */}
        <section aria-label="Vehicle photo gallery" className="relative bg-slate-900">
          <div className="relative aspect-[16/11] w-full overflow-hidden">
            {currentSlide.type === 'cabin_diagram' ? (
              <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-brand-900 via-brand-800 to-slate-900 p-5 text-white">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-wide text-amber-300">
                    Cabin &amp; Seating Layout
                  </span>
                  <span className="font-mono text-xs tabular-nums text-blue-200">
                    {vehicle.seats} passenger seats + driver
                  </span>
                </div>

                {/* Clean visual seat map */}
                <div className="my-auto flex flex-col items-center justify-center gap-2 py-2">
                  <div className="flex items-center gap-3">
                    {vehicle.seatLayoutRows.map((rowSeats, rIdx) => (
                      <div
                        key={rIdx}
                        className="flex flex-col items-center gap-1.5 rounded-xl bg-white/10 px-2.5 py-2"
                      >
                        <span className="text-[10px] font-medium text-blue-200">
                          {rIdx === 0 ? 'Front' : `Row ${rIdx + 1}`}
                        </span>
                        <div className="flex flex-col gap-1">
                          {Array.from({ length: rowSeats }).map((_, sIdx) => {
                            const isDriver = rIdx === 0 && sIdx === 0;
                            return (
                              <span
                                key={sIdx}
                                className={`h-3.5 w-6 rounded-sm ${
                                  isDriver
                                    ? 'bg-amber-400'
                                    : 'bg-white/85'
                                }`}
                                title={isDriver ? 'Driver' : 'Passenger seat'}
                              />
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="mt-1 text-[11px] text-blue-100/90">
                    Amber = Driver · White = Passenger seats · {vehicle.luggage}
                  </p>
                </div>

                <p className="text-xs text-blue-100/80">{currentSlide.caption}</p>
              </div>
            ) : (
              <>
                <VehicleImage
                  src={currentSlide.imageUrl}
                  alt={`${vehicle.name} — ${currentSlide.label}`}
                  vehicleName={vehicle.name}
                  categoryLabel={vehicle.category}
                  objectPosition={currentSlide.objectPosition}
                  className="h-full w-full"
                  imgClassName={
                    currentSlide.type === 'detail_crop' ? 'scale-[1.22] brightness-[1.03]' : ''
                  }
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent px-4 pt-10 pb-3"
                >
                  <p className="text-xs font-semibold text-amber-300">{currentSlide.label}</p>
                  <p className="mt-0.5 text-xs leading-snug text-white/95">
                    {currentSlide.caption}
                  </p>
                </div>
              </>
            )}

            {/* Left / Right carousel controls (min 44px touch targets) */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous image"
              className="absolute top-1/2 left-2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-slate-950/45 text-white backdrop-blur-sm transition-colors hover:bg-slate-950/70 focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next image"
              className="absolute top-1/2 right-2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-slate-950/45 text-white backdrop-blur-sm transition-colors hover:bg-slate-950/70 focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Slide selector bar */}
          <div className="flex items-center justify-between bg-white px-4 py-2.5 border-b border-slate-100">
            <div className="flex items-center gap-1.5">
              {vehicle.slides.map((slide, idx) => (
                <button
                  key={slide.label}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`View slide ${idx + 1}: ${slide.label}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === slideIndex ? 'w-6 bg-brand-800' : 'w-2 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>
            <span className="font-mono text-xs font-medium tabular-nums text-slate-500">
              {slideIndex + 1} / {totalSlides}
            </span>
          </div>
        </section>

        <div className="space-y-5 px-4 pt-4">
          {/* Header summary */}
          <section>
            <p className="text-xs font-semibold text-brand-700">{vehicle.category}</p>
            <div className="mt-0.5 flex items-baseline justify-between gap-2">
              <h2 className="text-xl font-extrabold text-slate-900">{vehicle.name}</h2>
              <span className="font-mono text-xl font-bold tabular-nums text-brand-800">
                {formatINR(vehicle.ratePerKm)}
                <span className="font-sans text-xs font-medium text-slate-500">/km</span>
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-600">{vehicle.tagline}</p>
          </section>

          {/* Specifications */}
          <section className="rounded-2xl bg-white p-4 shadow-[0_2px_12px_rgba(15,23,42,0.06)]">
            <h3 className="text-sm font-bold text-slate-900">{STRINGS.detail.specsHeading}</h3>
            <dl className="mt-3 divide-y divide-slate-100">
              {specs.map((spec) => {
                const Icon = spec.icon;
                return (
                  <div
                    key={spec.label}
                    className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                  >
                    <dt className="flex items-center gap-2.5 text-sm text-slate-600">
                      <Icon className="h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                      <span>{spec.label}</span>
                    </dt>
                    <dd className="text-right text-sm font-semibold text-slate-900">
                      {spec.value}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </section>

          {/* Included Features */}
          <section className="rounded-2xl bg-white p-4 shadow-[0_2px_12px_rgba(15,23,42,0.06)]">
            <h3 className="text-sm font-bold text-slate-900">
              {STRINGS.detail.featuresHeading}
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2.5">
              {vehicle.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2 text-[13px] font-medium text-slate-700">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Rate Card */}
          <section className="rounded-2xl bg-white p-4 shadow-[0_2px_12px_rgba(15,23,42,0.06)]">
            <h3 className="text-sm font-bold text-slate-900">{STRINGS.detail.rateCardHeading}</h3>
            <dl className="mt-3 divide-y divide-slate-100 text-sm">
              <div className="flex items-center justify-between py-2.5 first:pt-0">
                <dt className="text-slate-600">{STRINGS.detail.ratePerKm}</dt>
                <dd className="font-mono font-semibold tabular-nums text-slate-900">
                  {formatINR(vehicle.ratePerKm)}/km
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-slate-600">{STRINGS.detail.minKmPerDay}</dt>
                <dd className="font-mono font-semibold tabular-nums text-slate-900">
                  {vehicle.minKmPerDay} km/day
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <dt className="text-slate-600">{STRINGS.detail.driverAllowance}</dt>
                <dd className="font-mono font-semibold tabular-nums text-slate-900">
                  {formatINR(vehicle.driverAllowancePerDay)}/day
                </dd>
              </div>
              <div className="flex items-center justify-between py-2.5 last:pb-0">
                <dt className="text-slate-600">{STRINGS.detail.nightCharge}</dt>
                <dd className="font-mono font-semibold tabular-nums text-slate-900">
                  {formatINR(vehicle.nightCharge)}
                </dd>
              </div>
            </dl>

            <div className="mt-3.5 flex items-start gap-2.5 rounded-xl bg-amber-50 p-3 text-xs leading-relaxed text-amber-950">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
              <p className="font-medium">{BUSINESS_CONFIG.extraChargesNote}</p>
            </div>
          </section>

          {/* Upcoming Availability Snapshot */}
          <section className="rounded-2xl bg-white p-4 shadow-[0_2px_12px_rgba(15,23,42,0.06)]">
            <div className="flex items-center gap-2">
              <CalendarClock className="h-4 w-4 text-brand-700" aria-hidden="true" />
              <h3 className="text-sm font-bold text-slate-900">
                {STRINGS.detail.availabilityHeading}
              </h3>
            </div>
            {upcomingBusyDates.length === 0 ? (
              <p className="mt-2 text-[13px] text-emerald-700 font-medium">
                {STRINGS.detail.availabilityClear}
              </p>
            ) : (
              <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                <span>{STRINGS.detail.availabilityBusyPrefix} </span>
                <span className="font-semibold text-slate-900">
                  {upcomingBusyDates.map(formatDateCompact).join(', ')}
                </span>
              </p>
            )}
          </section>
        </div>
      </main>

      {/* Sticky bottom Book Now bar */}
      <div className="shrink-0 border-t border-slate-200/90 bg-white px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-mono text-lg font-bold tabular-nums text-brand-900">
              {formatINR(vehicle.ratePerKm)}
              <span className="font-sans text-xs font-medium text-slate-500">/km</span>
            </p>
            <p className="text-[11px] font-medium text-slate-500">
              20% advance to confirm
            </p>
          </div>

          <button
            type="button"
            onClick={onBookNow}
            className="min-h-[48px] flex-1 rounded-xl bg-amber-500 px-6 text-sm font-bold text-slate-950 shadow-sm transition-all hover:bg-amber-400 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
          >
            {STRINGS.detail.bookNowBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
