import React, { useMemo } from 'react';
import { ChevronRight, Phone } from 'lucide-react';
import { BUSINESS_CONFIG, VEHICLE_CATEGORIES, VEHICLES } from '../data/mockData';
import { STRINGS } from '../data/strings';
import type { Vehicle, VehicleCategory } from '../types';
import { formatINR } from '../utils/fare';
import { BrandLogo } from './BrandLogo';
import { VehicleImage } from './VehicleImage';

interface HomeScreenProps {
  isLoading: boolean;
  selectedCategory: VehicleCategory;
  onSelectCategory: (category: VehicleCategory) => void;
  onSelectVehicle: (vehicle: Vehicle) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  isLoading,
  selectedCategory,
  onSelectCategory,
  onSelectVehicle,
}) => {
  const filteredVehicles = useMemo(() => {
    if (selectedCategory === 'All') return VEHICLES;
    return VEHICLES.filter((v) => v.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      {/* Compact sticky top header */}
      <header className="flex h-[58px] shrink-0 items-center justify-between bg-brand-900 px-4 text-white">
        <div className="flex min-w-0 items-center gap-2.5">
          <BrandLogo size="sm" inverted />
          <span className="truncate font-display text-base font-bold tracking-tight text-white">
            {BUSINESS_CONFIG.name}
          </span>
        </div>

        <a
          href={`tel:${BUSINESS_CONFIG.phoneRaw}`}
          className="mr-14 inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-bold text-slate-950 transition-colors hover:bg-amber-400 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 sm:mr-16"
          aria-label={`Call ${BUSINESS_CONFIG.name} at ${BUSINESS_CONFIG.phoneDisplay}`}
        >
          <Phone className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
          <span className="whitespace-nowrap">{STRINGS.home.callBtn}</span>
        </a>
      </header>

      {/* Scrollable body */}
      <main className="flex-1 overflow-y-auto px-4 pt-4 pb-6">
        {/* Crisp Hero Intro */}
        <section className="mb-4">
          <h1 className="text-[22px] font-extrabold leading-tight tracking-tight text-slate-900">
            {STRINGS.home.heroTitle}
          </h1>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">
            {STRINGS.home.heroSubtitle}
          </p>
        </section>

        {/* Interactive Category Filter Controls */}
        <div
          role="tablist"
          aria-label="Vehicle categories"
          className="no-scrollbar -mx-4 mb-4 flex items-center gap-2 overflow-x-auto px-4 py-1"
        >
          {VEHICLE_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(category)}
                className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-xl px-4 text-sm font-semibold transition-all active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
                  active
                    ? 'bg-brand-800 text-white shadow-sm'
                    : 'bg-white text-slate-700 shadow-[0_1px_4px_rgba(15,23,42,0.06)] hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Count line */}
        <div className="mb-3 flex items-center justify-between text-xs font-medium text-slate-500">
          <span>
            {isLoading
              ? 'Loading fleet...'
              : `${filteredVehicles.length} ${STRINGS.home.fleetCountSuffix}`}
          </span>
          <span className="tabular-nums text-slate-500">
            From {formatINR(Math.min(...VEHICLES.map((v) => v.ratePerKm)))}/km
          </span>
        </div>

        {/* Loading Skeleton */}
        {isLoading ? (
          <div className="space-y-4" aria-busy="true" aria-label="Loading vehicles">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-2xl bg-white shadow-[0_2px_12px_rgba(15,23,42,0.06)]"
              >
                <div className="aspect-[16/10] w-full animate-pulse bg-slate-200/80" />
                <div className="space-y-3 p-4">
                  <div className="flex items-center justify-between">
                    <div className="h-5 w-36 animate-pulse rounded bg-slate-200" />
                    <div className="h-5 w-16 animate-pulse rounded bg-slate-200" />
                  </div>
                  <div className="h-4 w-48 animate-pulse rounded bg-slate-100" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredVehicles.length === 0 ? (
          /* Empty State */
          <div className="rounded-2xl bg-white px-6 py-10 text-center shadow-[0_2px_12px_rgba(15,23,42,0.06)]">
            <p className="text-sm font-medium text-slate-700">{STRINGS.home.emptyCategory}</p>
            <button
              type="button"
              onClick={() => onSelectCategory('All')}
              className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-brand-800 px-5 text-sm font-semibold text-white hover:bg-brand-900"
            >
              {STRINGS.home.showAllBtn}
            </button>
          </div>
        ) : (
          /* Vehicle Cards */
          <div className="space-y-4">
            {filteredVehicles.map((vehicle) => (
              <button
                key={vehicle.id}
                type="button"
                onClick={() => onSelectVehicle(vehicle)}
                className="group block w-full overflow-hidden rounded-2xl bg-white text-left shadow-[0_2px_12px_rgba(15,23,42,0.07)] transition-transform duration-150 hover:shadow-[0_6px_20px_rgba(13,47,90,0.12)] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <VehicleImage
                    src={vehicle.imageUrl}
                    alt={`${vehicle.name} — ${vehicle.category}`}
                    vehicleName={vehicle.name}
                    categoryLabel={vehicle.category}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  {/* Subtle bottom gradient for crisp contrast if needed */}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-slate-950/35 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute bottom-2.5 left-3 text-xs font-semibold text-white drop-shadow-sm">
                    {vehicle.category}
                  </span>
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="truncate text-[17px] font-bold text-slate-900">
                        {vehicle.name}
                      </h2>
                      {/* Clean unboxed spec metadata with typographic separators */}
                      <p className="mt-1 text-[13px] font-medium text-slate-600">
                        <span>
                          {vehicle.seats} {STRINGS.home.seatsLabel}
                        </span>
                        <span className="mx-1.5 text-slate-300" aria-hidden="true">
                          ·
                        </span>
                        <span>{vehicle.ac ? STRINGS.home.acLabel : STRINGS.home.nonAcLabel}</span>
                        <span className="mx-1.5 text-slate-300" aria-hidden="true">
                          ·
                        </span>
                        <span>{vehicle.fuel}</span>
                      </p>
                    </div>

                    <div className="shrink-0 text-right">
                      <div className="font-mono text-lg font-bold tabular-nums text-brand-800">
                        {formatINR(vehicle.ratePerKm)}
                        <span className="font-sans text-xs font-medium text-slate-500">
                          {STRINGS.home.perKmSuffix}
                        </span>
                      </div>
                      <p className="text-[11px] font-medium tabular-nums text-slate-500">
                        {STRINGS.home.minKmLabel} {vehicle.minKmPerDay} km/day
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs">
                    <span className="truncate text-slate-500">{vehicle.tagline}</span>
                    <span className="inline-flex shrink-0 items-center gap-0.5 font-semibold text-brand-700 group-hover:text-brand-900">
                      Details
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
