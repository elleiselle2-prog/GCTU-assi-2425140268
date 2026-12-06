import { useState } from 'react';
import { Bus } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  caption?: string;
}

export function EditorialImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  caption,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#0A1C36] ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full min-h-[240px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#0A1C36] via-[#11294D] to-[#047857]/40 p-6 text-center text-white">
          <Bus className="mb-3 h-10 w-10 text-[#1AD17A]" aria-hidden="true" />
          <p className="font-display text-sm font-semibold tracking-tight">{fallbackTitle}</p>
          <p className="mt-1 text-xs text-slate-300">GoSwift Accra Urban Mobility Concept</p>
        </div>
      )}

      {caption && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#061224]/90 via-[#061224]/50 to-transparent px-5 pb-4 pt-12">
          <p className="text-xs font-medium text-slate-200">{caption}</p>
        </div>
      )}
    </div>
  );
}
