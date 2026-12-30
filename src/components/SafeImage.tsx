import { Droplets } from 'lucide-react';
import { useState } from 'react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({ src, alt, className = '', fallbackTitle }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EEF3F6] via-[#E4EDF1] to-[#D8E5EB] p-6 text-center text-[#0E5A6F] ${className}`}
      >
        <Droplets className="h-8 w-8 stroke-[1.5] opacity-70" aria-hidden="true" />
        {fallbackTitle && <span className="mt-2 text-xs font-medium text-[#4C5F6A]">{fallbackTitle}</span>}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
