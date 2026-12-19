import type { ReactEventHandler } from 'react';
import { useEffect, useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
  onLoad?: ReactEventHandler<HTMLImageElement>;
}

export default function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'eager',
  onLoad,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F5F5F7] via-[#ECECF0] to-[#E5E5EA] text-[#6E6E73] p-6 text-center ${className}`}
      >
        <ImageIcon className="w-5 h-5 mb-2 text-[#4B5563]/75" strokeWidth={1.5} />
        <span className="text-xs font-medium tracking-wide text-[#1D1D1F]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onLoad={onLoad}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
