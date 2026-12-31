import React from 'react';

interface BrandMarkProps {
  customLogoUrl: string | null;
  size?: 'sm' | 'lg';
  showWordmark?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  customLogoUrl,
  size = 'sm',
  showWordmark = true,
}) => {
  const boxSize = size === 'lg' ? 'h-20 w-20 rounded-2xl' : 'h-7 w-7 rounded-md';

  return (
    <span className="inline-flex items-center gap-3 shrink-0 whitespace-nowrap">
      {customLogoUrl ? (
        <img
          src={customLogoUrl}
          alt="Logo OMERTA STUDIO RP"
          referrerPolicy="no-referrer"
          className={`${boxSize} object-contain bg-[#121218] p-1 border border-[#262633]`}
        />
      ) : (
        <svg
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
          className={size === 'lg' ? 'h-20 w-20' : 'h-7 w-7'}
        >
          <rect
            x="1.5"
            y="1.5"
            width="37"
            height="37"
            rx="9"
            fill="#121218"
            stroke="#8B5CF6"
            strokeWidth="1.75"
          />
          <path
            d="M20 9.5L29.5 15V25L20 30.5L10.5 25V15L20 9.5Z"
            stroke="#F4F4F7"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M20 14.5L25 17.4V22.6L20 25.5L15 22.6V17.4L20 14.5Z"
            fill="#8B5CF6"
          />
        </svg>
      )}
      {showWordmark && (
        <span
          className={
            size === 'lg'
              ? 'font-display font-bold tracking-tight text-white text-2xl sm:text-3xl'
              : 'font-display font-bold tracking-tight text-white text-base'
          }
        >
          OMERTA STUDIO RP
        </span>
      )}
    </span>
  );
};
