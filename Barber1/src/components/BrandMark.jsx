import React from 'react';

/**
 * Authentic Scissors Magic pedestal-mirror emblem & wordmark,
 * faithfully derived from the storefront signboard and reception wall plaque.
 */
export function BrandMark({ variant = 'dark', compact = false }) {
  const isLightText = variant === 'light';
  const iconColor = isLightText ? '#FFFFFF' : '#9E2226';
  const dividerColor = isLightText ? 'rgba(255,255,255,0.45)' : 'rgba(28,35,35,0.22)';
  const primaryText = isLightText ? 'text-white' : 'text-salon-ink';
  const secondaryText = isLightText ? 'text-white/80' : 'text-salon-crimson';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <svg
        width={compact ? 30 : 36}
        height={compact ? 34 : 40}
        viewBox="0 0 44 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Oval mirror glass frame */}
        <ellipse
          cx="22"
          cy="19"
          rx="11"
          ry="13.5"
          stroke={iconColor}
          strokeWidth="2.6"
        />
        {/* Outer cradle arc matching real signage */}
        <path
          d="M8.5 23.5C8.5 31.508 14.544 38 22 38C29.456 38 35.5 31.508 35.5 23.5"
          stroke={iconColor}
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        {/* Pedestal stem & base */}
        <line
          x1="22"
          y1="38"
          x2="22"
          y2="45"
          stroke={iconColor}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <line
          x1="13.5"
          y1="45"
          x2="30.5"
          y2="45"
          stroke={iconColor}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>

      {/* Vertical hairline divider from the original signboard */}
      <span
        className="w-px self-stretch my-1"
        style={{ backgroundColor: dividerColor }}
        aria-hidden="true"
      />

      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-[0.06em] ${
            compact ? 'text-sm sm:text-base' : 'text-base sm:text-lg'
          } ${primaryText}`}
        >
          SCISSORS MAGIC
        </span>
        <span
          className={`font-display font-semibold tracking-[0.18em] text-[9px] sm:text-[10px] mt-1 ${secondaryText}`}
        >
          MEN&apos;S BEAUTY SALON
        </span>
      </div>
    </div>
  );
}
