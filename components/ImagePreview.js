'use client';

import Image from 'next/image';
import { useState } from 'react';

export default function ImagePreview({ src, alt = 'Preview image' }) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  if (!src) {
    return null;
  }

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-tea-golden-50 to-tea-golden-100 rounded-lg overflow-hidden border-2 border-tea-golden-300 shadow-lg">
      {isLoading && !error && (
        <div className="absolute inset-0 flex items-center justify-center bg-tea-golden-50">
          <div className="text-tea-golden-700 font-cormorant text-sm">Loading image...</div>
        </div>
      )}

      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-tea-golden-50">
          <div className="text-tea-golden-800 font-cormorant text-sm text-center p-4">
            <div className="text-2xl mb-2">🖼️</div>
            Failed to load image
          </div>
        </div>
      )}

      <div className="flex items-center justify-center p-4">
        <div className="relative w-full max-w-[300px] aspect-[3/4]">
          <Image
            src={src}
            alt={alt}
            fill
            className="object-contain rounded shadow-md"
            onLoad={() => setIsLoading(false)}
            onError={() => {
              setIsLoading(false);
              setError(true);
            }}
            unoptimized
          />
        </div>
      </div>
    </div>
  );
}
