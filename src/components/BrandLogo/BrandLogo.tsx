import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
  animated?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ compact = false, animated = false }) => {
  return (
    <span className="inline-flex items-center gap-3 select-none group">
      {/* Minimal MT Monogram */}
      <span className="relative flex h-9 w-9 items-center justify-center rounded-sm border border-white/15 bg-[#111316] transition-colors duration-300 group-hover:border-[#C6FF36]/70">
        <svg
          viewBox="0 0 36 36"
          className={`h-6 w-6 ${animated ? 'animate-pulse' : ''}`}
          fill="none"
          aria-hidden="true"
        >
          {/* M stroke */}
          <path
            d="M5 26V10L12.5 19L20 10V26"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          {/* T crossbar + stem in electric lime */}
          <path
            d="M21 11H31M26 11V26"
            stroke="#C6FF36"
            strokeWidth="2.4"
            strokeLinecap="square"
          />
        </svg>
        <span
          className="pointer-events-none absolute -bottom-px -right-px h-1.5 w-1.5 bg-[#C6FF36]"
          aria-hidden="true"
        />
      </span>

      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-base sm:text-lg font-bold tracking-[0.14em] text-white">
            MUSCLE<span className="text-[#C6FF36]">TROOP</span>
          </span>
          <span className="text-[9px] font-medium tracking-[0.28em] text-[#A1A1AA] uppercase mt-0.5">
            KURALI · PUNJAB
          </span>
        </span>
      )}
    </span>
  );
};
