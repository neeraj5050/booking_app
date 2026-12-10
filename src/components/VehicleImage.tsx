import React, { useState } from 'react';
import { Car } from 'lucide-react';

interface VehicleImageProps {
  src?: string;
  alt: string;
  vehicleName: string;
  categoryLabel: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
}

export const VehicleImage: React.FC<VehicleImageProps> = ({
  src,
  alt,
  vehicleName,
  categoryLabel,
  className = '',
  imgClassName = '',
  objectPosition = 'center center',
}) => {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-brand-50 via-slate-100 to-amber-50/60 px-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-800/10 text-brand-800">
          <Car className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="mt-2.5 text-sm font-semibold text-slate-800">{vehicleName}</p>
        <p className="mt-0.5 text-xs text-slate-500">{categoryLabel} · Offline preview</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-slate-100 ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-slate-100 via-slate-200/70 to-slate-100" />
      )}
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        style={{ objectPosition }}
        className={`h-full w-full object-cover transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
    </div>
  );
};
