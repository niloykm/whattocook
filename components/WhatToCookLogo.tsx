import React from "react";

interface WhatToCookLogoProps {
  size?: number;
  showWordmark?: boolean;
  className?: string;
  wordmarkClassName?: string;
}

export function WhatToCookLogo({
  size = 28,
  showWordmark = true,
  className = "",
  wordmarkClassName = "",
}: WhatToCookLogoProps) {
  const mark = (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="none"
      aria-hidden={showWordmark ? true : undefined}
      role={showWordmark ? undefined : "img"}
      aria-label={showWordmark ? undefined : "whattoCook"}
      className={showWordmark ? "shrink-0" : `shrink-0 ${className}`.trim()}
    >
      <path
        d="M4 16H28C27.6 22.4 23.4 26.5 18.8 27.2L19.5 28.5H12.5L13.2 27.2C8.6 26.5 4.4 22.4 4 16Z"
        className="fill-stone-900 dark:fill-stone-100"
      />
      <path
        d="M17.4 3.5C16.2 6.8 19.6 8.6 17.8 13.5C16.6 13.9 14.4 13.6 14 12.4C12.8 9.2 16.2 7.2 17.4 3.5Z"
        className="fill-[#c2410c] dark:fill-orange-400"
      />
    </svg>
  );

  if (!showWordmark) {
    return mark;
  }

  return (
    <span className={`inline-flex items-center gap-2 ${className}`.trim()}>
      {mark}
      <span
        className={`font-display font-semibold text-base sm:text-lg leading-none tracking-[-0.025em] text-stone-900 dark:text-stone-100 ${wordmarkClassName}`.trim()}
      >
        whatto<span className="text-[#c2410c] dark:text-orange-400">Cook</span>
      </span>
    </span>
  );
}

export default WhatToCookLogo;
