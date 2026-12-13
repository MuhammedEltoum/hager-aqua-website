import React from 'react';

interface HagerLogoProps {
  variant?: 'dark' | 'light';
  showSubtext?: boolean;
  className?: string;
}

export const HagerLogo: React.FC<HagerLogoProps> = ({
  variant = 'dark',
  showSubtext = false,
  className = '',
}) => {
  const dropFill = variant === 'light' ? '#FFFFFF' : '#0B3C5D';
  const accentFill = variant === 'light' ? '#00A8E8' : '#0077B6';
  const textFill = variant === 'light' ? 'text-white' : 'text-[#0B3C5D]';
  const subTextFill = variant === 'light' ? 'text-slate-300' : 'text-slate-600';

  return (
    <div className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      <svg
        viewBox="0 0 110 86"
        className="h-9 w-auto shrink-0"
        role="img"
        aria-label="Hager Engineering Emblem"
      >
        {/* Outer water droplet silhouette */}
        <path
          d="M72 6C65 18 52 33 52 50c0 16.5 11.2 28 24.5 28S101 66.5 101 50C101 33 84 18 72 6Z"
          fill="none"
          stroke={dropFill}
          strokeWidth="5.2"
          strokeLinejoin="round"
        />
        {/* Profile silhouette inside droplet */}
        <path
          d="M66 20c5.5 5 10.5 12 10.5 19.5 0 2.5 2.8 4.4 4.2 6 1.1 1.2-.3 2.5-1.5 3.1.8 1.3.4 2.8-.6 3.5.7 1.3-.1 2.7-1.2 3.3-.4 3.1-1.3 7-3.4 10.2-3.3 5-9.2 7.4-14.5 6.8 6.4-4.2 10.4-10.7 10.4-19.1 0-11.5-8.7-16.8-17.8-18.8-9.5-2.1-19.6 1.3-27.1-6.5 9.8 2.4 18.8-.8 27.6-5.2C56.8 20.6 62 18.2 66 20Z"
          fill={accentFill}
        />
        {/* Flowing hydro ribbons */}
        <path
          d="M6 25c11 4.2 21.5 1.8 31.8-3.4C47 17 55 14 63.5 16.5c-7.5 1.2-14.2 5.2-21.5 9.4C31.2 32.1 18.5 34.4 6 25Z"
          fill={dropFill}
        />
        <path
          d="M12 37.5c9.6 2.8 19.5-.2 28.4-5.1 7.2-4 14.3-6.6 21.6-4.5-6.6 1.5-12.5 4.8-18.5 8.2-10.2 5.8-21 6.7-31.5 1.4Z"
          fill={accentFill}
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-base sm:text-lg font-extrabold tracking-tight whitespace-nowrap ${textFill}`}
        >
          HAGER ENGINEERING
        </span>
        {showSubtext && (
          <span className={`text-[10px] font-medium tracking-wider mt-0.5 whitespace-nowrap ${subTextFill}`}>
            CO. LTD · AQUA SUDAN
          </span>
        )}
      </div>
    </div>
  );
};
