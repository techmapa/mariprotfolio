import { useState } from 'react';
import { withBase } from '../../lib/asset';

interface MediaProps {
  src: string;
  alt: string;
  className?: string;
  fit?: 'cover' | 'contain';
  loading?: 'lazy' | 'eager';
}

/**
 * Image that falls back to a clearly labelled placeholder when the file
 * is not in public/ yet, so missing work never shows as a broken image.
 */
export function Media({ src, alt, className = '', fit = 'cover', loading = 'lazy' }: MediaProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`media-ph ${className}`} role="img" aria-label={`${alt} (image coming soon)`}>
        <span>
          Add image
          <br />
          public{src}
        </span>
      </div>
    );
  }

  return (
    <img
      src={withBase(src)}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setFailed(true)}
      className={`block h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} ${className}`}
    />
  );
}
