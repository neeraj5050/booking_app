import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { BUSINESS_CONFIG } from '../data/mockData';
import { BrandLogo } from './BrandLogo';

interface SplashScreenProps {
  onComplete: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      onComplete();
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.25 } }}
      onClick={onComplete}
      className="flex h-full flex-1 cursor-pointer flex-col items-center justify-center bg-gradient-to-b from-brand-900 via-brand-800 to-brand-950 px-8 text-center text-white"
    >
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center"
      >
        <BrandLogo size="lg" inverted />
        <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white">
          {BUSINESS_CONFIG.name}
        </h1>
        <p className="mt-2 max-w-[260px] text-sm font-medium text-blue-100/85">
          {BUSINESS_CONFIG.tagline}
        </p>

        {/* Subtle progress bar */}
        <div className="mt-8 h-1 w-28 overflow-hidden rounded-full bg-white/15">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            transition={{ duration: 1.45, ease: 'easeInOut' }}
            className="h-full w-full rounded-full bg-amber-400"
          />
        </div>
      </motion.div>
    </motion.div>
  );
};
