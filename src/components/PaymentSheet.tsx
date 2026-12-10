import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  CreditCard,
  Loader2,
  Lock,
  Smartphone,
  X,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/mockData';
import { STRINGS } from '../data/strings';
import type { PaymentMethod } from '../types';
import { formatINR } from '../utils/fare';
import { BrandLogo } from './BrandLogo';

interface PaymentSheetProps {
  amount: number;
  customerPhone: string;
  onClose: () => void;
  onSuccess: (method: PaymentMethod) => void;
}

type SheetStep = 'select' | 'failed' | 'confirming';

const BANKS = ['HDFC Bank', 'ICICI Bank', 'SBI', 'Axis Bank'];

export const PaymentSheet: React.FC<PaymentSheetProps> = ({
  amount,
  customerPhone,
  onClose,
  onSuccess,
}) => {
  const [method, setMethod] = useState<PaymentMethod>('upi');
  const [step, setStep] = useState<SheetStep>('select');
  const [upiId, setUpiId] = useState('traveller@okaxis');
  const [selectedBank, setSelectedBank] = useState(BANKS[0]);

  useEffect(() => {
    if (step !== 'confirming') return;
    const timer = window.setTimeout(() => {
      onSuccess(method);
    }, 2000);
    return () => window.clearTimeout(timer);
  }, [step, method, onSuccess]);

  const methodTabs: {
    id: PaymentMethod;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'upi', label: STRINGS.payment.methods.upi, icon: Smartphone },
    { id: 'card', label: STRINGS.payment.methods.card, icon: CreditCard },
    { id: 'netbanking', label: STRINGS.payment.methods.netbanking, icon: Building2 },
  ];

  return (
    <div
      className="absolute inset-0 z-40 flex flex-col justify-end bg-slate-950/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Simulated payment checkout"
    >
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="flex max-h-[88%] flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl"
      >
        {/* Drag handle */}
        <div className="flex justify-center bg-brand-900 pt-2.5 pb-1" aria-hidden="true">
          <div className="h-1 w-10 rounded-full bg-white/30" />
        </div>

        {/* Razorpay-style merchant header */}
        <div className="flex items-center justify-between bg-brand-900 px-4 pt-2 pb-4 text-white">
          <div className="flex items-center gap-3">
            <BrandLogo size="sm" inverted />
            <div>
              <p className="text-sm font-bold text-white">{BUSINESS_CONFIG.name}</p>
              <p className="text-[11px] text-blue-200">
                {STRINGS.payment.sheetSubtitle} · +91 {customerPhone}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="text-right">
              <p className="text-[10px] text-blue-200">{STRINGS.payment.payableNow}</p>
              <p className="font-mono text-base font-bold tabular-nums text-amber-300">
                {formatINR(amount)}
              </p>
            </div>
            {step !== 'confirming' && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close payment sheet"
                className="flex h-10 w-10 items-center justify-center rounded-xl text-blue-100 hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-4">
          {step === 'confirming' ? (
            <div className="flex flex-col items-center py-10 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-800">
                <Loader2 className="h-8 w-8 animate-spin" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">
                {STRINGS.payment.confirmingTitle}
              </h3>
              <p className="mt-1.5 max-w-[260px] text-xs leading-relaxed text-slate-600">
                {STRINGS.payment.confirmingSubtitle}
              </p>
            </div>
          ) : step === 'failed' ? (
            <div className="flex flex-col items-center py-6 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100 text-red-600">
                <AlertTriangle className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-bold text-red-700">
                {STRINGS.payment.failedTitle}
              </h3>
              <p className="mt-1.5 max-w-[280px] text-xs leading-relaxed text-slate-600">
                {STRINGS.payment.failedSubtitle}
              </p>
              <div className="mt-6 flex w-full gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[48px] flex-1 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => setStep('select')}
                  className="min-h-[48px] flex-1 rounded-xl bg-brand-800 px-4 text-sm font-bold text-white hover:bg-brand-900"
                >
                  {STRINGS.payment.tryAgain}
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Method selector */}
              <div className="grid grid-cols-3 gap-2">
                {methodTabs.map((tab) => {
                  const Icon = tab.icon;
                  const active = method === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setMethod(tab.id)}
                      className={`flex min-h-[56px] flex-col items-center justify-center gap-1 rounded-xl border px-2 py-2 text-xs font-semibold transition-all ${
                        active
                          ? 'border-brand-700 bg-brand-50 text-brand-900'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span className="whitespace-nowrap">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Method preview panel */}
              <div className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-3.5">
                {method === 'upi' && (
                  <div>
                    <label htmlFor="upi-input" className="block text-xs font-bold text-slate-700">
                      UPI ID / VPA (Test mode)
                    </label>
                    <input
                      id="upi-input"
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-900 focus:border-brand-700 focus:outline-none"
                    />
                    <p className="mt-2 text-[11px] text-slate-500">
                      Supports GPay, PhonePe, Paytm, BHIM (no real money is charged).
                    </p>
                  </div>
                )}

                {method === 'card' && (
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-700">Test Debit / Credit Card</span>
                      <span className="font-mono text-slate-500">VISA</span>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 font-mono text-sm tabular-nums text-slate-800">
                      4111 •••• •••• 1111
                    </div>
                    <div className="grid grid-cols-2 gap-2 font-mono text-xs text-slate-600">
                      <div className="rounded-lg border border-slate-200 bg-white px-3 py-2">
                        Exp: 12/29
                      </div>
                      <div className="rounded-lg border border-slate-200 bg-white px-3 py-2">
                        CVV: •••
                      </div>
                    </div>
                  </div>
                )}

                {method === 'netbanking' && (
                  <div>
                    <p className="text-xs font-bold text-slate-700">Select Bank (Test mode)</p>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {BANKS.map((bank) => (
                        <button
                          key={bank}
                          type="button"
                          onClick={() => setSelectedBank(bank)}
                          className={`min-h-[42px] rounded-xl border px-3 text-left text-xs font-semibold transition-colors ${
                            selectedBank === bank
                              ? 'border-brand-700 bg-brand-50 text-brand-900'
                              : 'border-slate-200 bg-white text-slate-700'
                          }`}
                        >
                          {bank}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Simulation Actions */}
              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setStep('confirming')}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 text-sm font-bold text-white shadow-sm transition-all hover:bg-emerald-700 active:scale-[0.98]"
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {STRINGS.payment.simulateSuccess} ({formatINR(amount)})
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setStep('failed')}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 text-sm font-semibold text-red-700 transition-colors hover:bg-red-100 active:scale-[0.98]"
                >
                  <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                  <span>{STRINGS.payment.simulateFailure}</span>
                </button>
              </div>

              <div className="flex items-center justify-center gap-1.5 pt-1 text-[11px] text-slate-500">
                <Lock className="h-3 w-3" aria-hidden="true" />
                <span>Prototype payment simulator · No real transaction occurs</span>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
