'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Icon } from './icon';

export function MediaImage({ src, alt, className = '', priority = false, sizes = '100vw', fallback = 'burner' }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`media-frame ${className} ${failed ? 'media-frame--fallback' : ''}`}>
      {!failed ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          {...(priority ? { preload: true } : { loading: 'lazy' })}
          onError={() => setFailed(true)}
          className="media-frame__image"
        />
      ) : (
        <div className={`media-fallback media-fallback--${fallback}`}>
          <Image src={`/images/${fallback}-art.svg`} alt={alt} fill sizes={sizes} className="media-fallback__art" />
          <div className="media-fallback__overlay" />
          <span className="media-fallback__eyebrow">JOUPAN / ENGINEERING</span>
          <Icon name={fallback === 'factory' ? 'factory' : fallback === 'air' ? 'gauge' : 'flame'} size={62} />
          <span className="media-fallback__code">THERMAL SYSTEMS</span>
        </div>
      )}
    </div>
  );
}
