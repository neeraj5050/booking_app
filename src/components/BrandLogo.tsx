import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'lg';
  inverted?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'sm', inverted = false }) => {
  const dim = size === 'lg' ? 'h-16 w-16 rounded-2xl' : 'h-9 w-9 rounded-xl';
  const bg = inverted ? 'bg-white/15 ring-1 ring-white/25' : 'bg-brand-800';
  const roadStroke = inverted ? '#FBBF24' : '#F59E0B';
  const frameStroke = '#FFFFFF';

  return (
    <div className={`inline-flex shrink-0 items-center justify-center ${dim} ${bg}`} aria-hidden="true">
      <svg
        viewBox="0 0 40 40"
        fill="none"
        className={size === 'lg' ? 'h-10 w-10' : 'h-5 w-5'}
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Stylized highway shield + steering arc */}
        <path
          d="M8 27L14.5 11.5C15.1 10 16.5 9 18.1 9H21.9C23.5 9 24.9 10 25.5 11.5L32 27"
          stroke={frameStroke}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20 13V17.5M20 22V28"
          stroke={roadStroke}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M6.5 30.5H33.5"
          stroke={roadStroke}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};
