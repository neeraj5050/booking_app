import React from 'react';
import { Car, ClipboardList, PhoneCall } from 'lucide-react';
import { STRINGS } from '../data/strings';
import type { MainTab } from '../types';

interface BottomNavProps {
  activeTab: MainTab;
  bookingCount: number;
  onSelectTab: (tab: MainTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  bookingCount,
  onSelectTab,
}) => {
  const tabs: { id: MainTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'home', label: STRINGS.nav.home, icon: Car },
    { id: 'my_booking', label: STRINGS.nav.myBooking, icon: ClipboardList },
    { id: 'contact', label: STRINGS.nav.contact, icon: PhoneCall },
  ];

  return (
    <nav
      aria-label="Primary navigation"
      className="shrink-0 border-t border-slate-200/90 bg-white/95 backdrop-blur-md"
    >
      <div className="grid h-[60px] grid-cols-3 items-center px-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex min-h-[48px] flex-col items-center justify-center rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 ${
                isActive ? 'text-brand-800' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <div className="relative">
                <Icon className={`h-5 w-5 ${isActive ? 'stroke-[2.4]' : 'stroke-[1.9]'}`} />
                {tab.id === 'my_booking' && bookingCount > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-amber-500 px-1 text-[10px] font-bold tabular-nums text-white">
                    {bookingCount}
                  </span>
                )}
              </div>
              <span
                className={`mt-1 whitespace-nowrap text-[11px] leading-none ${
                  isActive ? 'font-bold text-brand-800' : 'font-medium text-slate-600'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
