'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { shouldEnableWebGLHero } from '@/lib/webgl-capability';
import WebGLErrorBoundary from '@/components/webgl/WebGLErrorBoundary';

const HeroWebGLScene = dynamic(() => import('@/components/webgl/HeroWebGLScene'), {
  ssr: false,
  loading: () => null,
});

type HeroWebGLLayerProps = {
  isRTL?: boolean;
  className?: string;
};

type IdleWindow = Window & {
  requestIdleCallback?: (callback: IdleRequestCallback, options?: IdleRequestOptions) => number;
  cancelIdleCallback?: (handle: number) => void;
};

export default function HeroWebGLLayer({ isRTL = false, className = '' }: HeroWebGLLayerProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const enable = () => {
      if (!cancelled && shouldEnableWebGLHero()) {
        setEnabled(true);
      }
    };

    const idleWindow = window as IdleWindow;
    if (typeof idleWindow.requestIdleCallback === 'function') {
      idleId = idleWindow.requestIdleCallback(enable, { timeout: 1800 });
    } else {
      timeoutId = setTimeout(enable, 900);
    }

    return () => {
      cancelled = true;
      if (idleId !== undefined) {
        idleWindow.cancelIdleCallback?.(idleId);
      }
      if (timeoutId !== undefined) {
        clearTimeout(timeoutId);
      }
    };
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || !enabled) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [enabled]);

  return (
    <div
      ref={rootRef}
      className={`pointer-events-none absolute inset-0 z-[1] ${enabled && visible && !failed ? 'opacity-70 mix-blend-screen' : 'opacity-0'} ${className}`}
      aria-hidden="true"
    >
      {enabled && visible && !failed ? (
        <div className="absolute inset-0">
          <WebGLErrorBoundary fallback={null} onError={() => setFailed(true)}>
            <HeroWebGLScene isRTL={isRTL} />
          </WebGLErrorBoundary>
        </div>
      ) : null}
    </div>
  );
}
