import {useState} from 'react';
import {Sparkles} from 'lucide-react';

interface LuxuryImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

export function LuxuryImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  fallbackTitle,
}: LuxuryImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#E8DCC8]/70 ${className}`}
    >
      {/* Subtle ivory-champagne blur-up placeholder while image decodes */}
      {!loaded && !errored && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#F8F1E5] via-[#E8DCC8] to-[#D9BD83]/45 transition-opacity duration-500"
        />
      )}

      {!errored ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          className={`h-full w-full object-cover transition-[opacity,filter,transform] duration-700 ease-out ${
            loaded ? 'opacity-100 blur-0 scale-100' : 'opacity-0 blur-sm scale-[1.02]'
          } ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#30251C] via-[#413226] to-[#30251C] p-6 text-center text-[#F8F1E5]">
          <Sparkles className="mb-3 h-7 w-7 text-[#C9A45C]" strokeWidth={1.3} aria-hidden="true" />
          <p className="font-display text-lg tracking-wide text-[#D9BD83]">
            {fallbackTitle || alt}
          </p>
        </div>
      )}
    </div>
  );
}
