import { useState } from 'react';
import { Camera } from 'lucide-react';
import { AcademyCrest } from './AcademyCrest';

interface SchoolMediaFrameProps {
  src?: string;
  alt: string;
  title: string;
  uploadHint: string;
  categoryLabel?: string;
  className?: string;
  priority?: boolean;
  variant?: 'navy' | 'warm';
}

export function SchoolMediaFrame({
  src,
  alt,
  title,
  uploadHint,
  categoryLabel,
  className = '',
  priority = false,
  variant = 'navy',
}: SchoolMediaFrameProps) {
  const [hasError, setHasError] = useState(false);
  const showImage = Boolean(src && src.trim().length > 0 && !hasError);

  if (showImage) {
    return (
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover object-top ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative w-full h-full flex flex-col justify-between p-6 sm:p-7 text-white overflow-hidden select-none ${
        variant === 'warm' ? 'academic-pattern-warm' : 'academic-pattern'
      } ${className}`}
    >
      {/* Subtle architectural corner rules */}
      <div className="flex items-start justify-between gap-4">
        <AcademyCrest className="w-9 h-9 shrink-0" variant="gold" />
        {categoryLabel && (
          <span className="text-xs font-medium tracking-wider uppercase text-[#E5B54F]">
            {categoryLabel}
          </span>
        )}
      </div>

      <div className="my-auto py-4">
        <div className="inline-flex items-center gap-2 text-xs text-white/75 mb-2">
          <Camera className="w-3.5 h-3.5 text-[#E5B54F]" aria-hidden="true" />
          <span>Photo Slot Ready</span>
        </div>
        <p className="font-display text-lg sm:text-xl font-medium text-white leading-snug">
          {title}
        </p>
        <p className="mt-2 text-xs text-[#E5B54F]/95 font-medium leading-relaxed">
          {uploadHint}
        </p>
      </div>

      <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-white/60">
        <span>Career Craft Academy · Abuja</span>
        <span>Compressed JPG / WebP</span>
      </div>
    </div>
  );
}
