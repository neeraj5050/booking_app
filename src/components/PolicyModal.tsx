import React from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/mockData';

interface PolicyModalProps {
  mode: 'cancellation' | 'privacy';
  onClose: () => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({ mode, onClose }) => {
  const isPrivacy = mode === 'privacy';
  const title = isPrivacy
    ? BUSINESS_CONFIG.privacyPolicy.title
    : BUSINESS_CONFIG.cancellationPolicy.title;

  return (
    <div
      className="absolute inset-0 z-40 flex flex-col justify-end bg-slate-950/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="flex max-h-[82%] flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl"
      >
        <div className="flex justify-center pt-2.5 pb-1" aria-hidden="true">
          <div className="h-1 w-10 rounded-full bg-slate-300" />
        </div>

        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
          <h2 className="text-base font-bold text-slate-900">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close policy dialog"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-4 py-4">
          {isPrivacy ? (
            <div className="space-y-4">
              <p className="text-xs font-medium text-slate-500">
                Last updated: {BUSINESS_CONFIG.privacyPolicy.updatedDate}
              </p>
              {BUSINESS_CONFIG.privacyPolicy.sections.map((sec) => (
                <div key={sec.heading}>
                  <h3 className="text-sm font-bold text-slate-900">{sec.heading}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{sec.body}</p>
                </div>
              ))}
            </div>
          ) : (
            <ul className="space-y-3 text-xs leading-relaxed text-slate-700">
              {BUSINESS_CONFIG.cancellationPolicy.points.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-slate-100 p-4">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[46px] w-full rounded-xl bg-brand-800 text-sm font-bold text-white hover:bg-brand-900"
          >
            Got it
          </button>
        </div>
      </motion.div>
    </div>
  );
};
