import React, { useState } from 'react';
import { Droplets } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0B3C5D] via-[#0E4D75] to-[#0077B6] text-white p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Droplets className="w-8 h-8 text-[#00A8E8] mb-2" aria-hidden="true" />
        {fallbackTitle && (
          <span className="text-sm font-medium text-white/90 max-w-xs">{fallbackTitle}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
