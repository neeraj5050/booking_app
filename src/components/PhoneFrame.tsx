import React from 'react';
import { STRINGS } from '../data/strings';

interface PhoneFrameProps {
  children: React.ReactNode;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({ children }) => {
  return (
    <div className="min-h-dvh w-full bg-[#e9eef5] sm:flex sm:items-center sm:justify-center sm:px-4 sm:py-6">
      {/* Centered mobile-sized shell (max-w-[420px]) with realistic phone bezel on desktop */}
      <div className="relative mx-auto flex min-h-dvh w-full max-w-[420px] flex-col overflow-hidden bg-[#f6f8fb] sm:h-[min(860px,calc(100dvh-3rem))] sm:min-h-[640px] sm:rounded-[38px] sm:border-[10px] sm:border-slate-900 sm:shadow-[0_28px_70px_-20px_rgba(13,47,90,0.35)]">
        {/* Subtle desktop phone speaker notch accent */}
        <div
          className="pointer-events-none hidden sm:flex sm:h-5 sm:shrink-0 sm:items-center sm:justify-center sm:bg-brand-900"
          aria-hidden="true"
        >
          <div className="h-1.5 w-16 rounded-full bg-white/20" />
        </div>

        {/* Small unobtrusive Prototype badge in the corner */}
        <div
          className="pointer-events-none absolute top-2 right-2 z-50 select-none rounded-md bg-amber-400/95 px-2 py-0.5 text-[10px] font-bold tracking-wide text-slate-950 shadow-sm sm:top-7 sm:right-3"
          aria-label="Interactive prototype notice"
        >
          {STRINGS.prototypeBadge}
        </div>

        {/* App viewport */}
        <div className="relative flex flex-1 flex-col overflow-hidden">{children}</div>
      </div>
    </div>
  );
};
