import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
  tone?: 'dark' | 'light';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  compact = false,
  tone = 'dark',
}) => {
  const isLightText = tone === 'light';

  return (
    <span className="inline-flex items-center gap-3 select-none group">
      {/* Architectural Octane Monogram */}
      <span
        className={`relative flex h-9 w-9 items-center justify-center rounded-sm border transition-colors duration-300 ${
          isLightText
            ? 'border-white/25 bg-[#090A0C]/70 backdrop-blur-md group-hover:border-[#C6FF38]'
            : 'border-[#090A0C]/15 bg-[#090A0C] group-hover:border-[#C6FF38]'
        }`}
      >
        <svg
          viewBox="0 0 36 36"
          className="h-5 w-5"
          fill="none"
          aria-hidden="true"
        >
          {/* Chamfered octagonal frame */}
          <path
            d="M12 5H24L31 12V24L24 31H12L5 24V12L12 5Z"
            stroke="#F7F8FA"
            strokeWidth="2.1"
          />
          {/* Inner electric-lime performance core */}
          <path
            d="M14.5 11.5H21.5L24.5 14.5V21.5L21.5 24.5H14.5L11.5 21.5V14.5L14.5 11.5Z"
            stroke="#C6FF38"
            strokeWidth="2.1"
          />
        </svg>
        <span
          className="pointer-events-none absolute -bottom-px -right-px h-1.5 w-1.5 bg-[#C6FF38]"
          aria-hidden="true"
        />
      </span>

      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display text-2xl sm:text-[1.65rem] tracking-[0.08em] leading-none transition-colors ${
              isLightText ? 'text-[#F7F8FA]' : 'text-[#090A0C]'
            }`}
          >
            OCTANE
          </span>
          <span
            className={`font-accent text-[8.5px] font-semibold tracking-[0.3em] uppercase mt-0.5 transition-colors ${
              isLightText ? 'text-[#B8BEC5]' : 'text-[#5A626D]'
            }`}
          >
            WELLNESS CLUB
          </span>
        </span>
      )}
    </span>
  );
};
