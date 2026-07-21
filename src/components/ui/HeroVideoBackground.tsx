'use client';

import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

type HeroVideoBackgroundProps = {
  src: string;
  poster: string;
};

export default function HeroVideoBackground({ src, poster }: HeroVideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const allowMotion = !reduceMotion;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reduceMotion) {
      video.pause();
      video.currentTime = 0;
      return;
    }
    void video.play().catch(() => {
      /* autoplay may be blocked; poster remains */
    });
  }, [reduceMotion]);

  return (
    <video
      ref={videoRef}
      className="absolute inset-0 h-full w-full object-cover"
      autoPlay={allowMotion}
      muted
      loop={allowMotion}
      playsInline
      preload={allowMotion ? 'auto' : 'metadata'}
      poster={poster}
      aria-hidden="true"
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
