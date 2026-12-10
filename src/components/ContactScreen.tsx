import React from 'react';
import {
  Clock,
  FileText,
  MapPin,
  MessageCircle,
  Phone,
  Shield,
  UserCheck,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/mockData';
import { STRINGS } from '../data/strings';
import { BrandLogo } from './BrandLogo';

interface ContactScreenProps {
  onOpenPrivacyPolicy: () => void;
}

export const ContactScreen: React.FC<ContactScreenProps> = ({ onOpenPrivacyPolicy }) => {
  const whatsappUrl = `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${BUSINESS_CONFIG.ownerName}, I would like to enquire about booking a cab with ${BUSINESS_CONFIG.name}.`
  )}`;

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[#f6f8fb]">
      {/* Header */}
      <header className="flex h-[54px] shrink-0 items-center justify-between bg-brand-900 px-4 text-white">
        <h1 className="text-base font-bold tracking-tight text-white">
          {STRINGS.contact.title}
        </h1>
      </header>

      <main className="flex-1 overflow-y-auto px-4 pt-4 pb-6">
        <div className="space-y-4">
          {/* Brand & Owner Card */}
          <section className="rounded-2xl bg-white p-4 shadow-[0_2px_12px_rgba(15,23,42,0.06)]">
            <div className="flex items-center gap-3.5">
              <BrandLogo size="sm" />
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">{BUSINESS_CONFIG.name}</h2>
                <p className="text-xs font-medium text-slate-600">{BUSINESS_CONFIG.tagline}</p>
              </div>
            </div>

            <div className="mt-4 space-y-3 border-t border-slate-100 pt-3.5 text-sm">
              <div className="flex items-start gap-3">
                <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500">{STRINGS.contact.ownerLabel}</p>
                  <p className="font-semibold text-slate-900">{BUSINESS_CONFIG.ownerName}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500">Phone &amp; WhatsApp</p>
                  <p className="font-mono font-semibold tabular-nums text-slate-900">
                    {BUSINESS_CONFIG.phoneDisplay}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500">{STRINGS.contact.addressLabel}</p>
                  <p className="font-medium leading-snug text-slate-800">
                    {BUSINESS_CONFIG.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500">{STRINGS.contact.hoursLabel}</p>
                  <p className="font-medium text-slate-800">{BUSINESS_CONFIG.hours}</p>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <a
                href={`tel:${BUSINESS_CONFIG.phoneRaw}`}
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-brand-800 px-3 text-sm font-bold text-white transition-colors hover:bg-brand-900"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{STRINGS.contact.callBtn}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-emerald-600 px-3 text-sm font-bold text-white transition-colors hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{STRINGS.contact.whatsappBtn}</span>
              </a>
            </div>
          </section>

          {/* Cancellation Policy */}
          <section className="rounded-2xl bg-white p-4 shadow-[0_2px_12px_rgba(15,23,42,0.06)]">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-brand-700" aria-hidden="true" />
              <h3 className="text-sm font-bold text-slate-900">
                {BUSINESS_CONFIG.cancellationPolicy.title}
              </h3>
            </div>
            <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-slate-600">
              {BUSINESS_CONFIG.cancellationPolicy.points.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Privacy Policy Link */}
          <section className="rounded-2xl bg-white p-4 shadow-[0_2px_12px_rgba(15,23,42,0.06)]">
            <button
              type="button"
              onClick={onOpenPrivacyPolicy}
              className="flex min-h-[44px] w-full items-center justify-between text-left text-sm font-semibold text-brand-800 hover:text-brand-950"
            >
              <span className="flex items-center gap-2.5">
                <Shield className="h-4 w-4 text-brand-700" aria-hidden="true" />
                <span>{STRINGS.contact.privacyLink}</span>
              </span>
              <span className="text-xs font-bold underline underline-offset-2">View</span>
            </button>
          </section>
        </div>
      </main>
    </div>
  );
};
