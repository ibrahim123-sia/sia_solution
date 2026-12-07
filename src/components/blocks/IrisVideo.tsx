'use client';

import React, { useEffect, useRef, useState } from 'react';

const VIDEO_SRC = '/iris/iris-demo-15s.mp4';
const POSTER_SRC = '/iris/iris-demo-poster.webp';

type NetworkInformation = { saveData?: boolean; effectiveType?: string };

function prefersStill() {
  if (typeof window === 'undefined') return true;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection;
  const slow = !!connection && (connection.saveData || /(^|-)2g$/.test(connection.effectiveType ?? ''));
  return reducedMotion || slow;
}

/**
 * Silent screen recording of Iris taking an order. The file is only requested once the
 * player is near the viewport. Reduced-motion and Save-Data / 2G visitors get the poster only.
 */
export function IrisVideo({ className = '' }: { className?: string }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mode, setMode] = useState<'poster' | 'video'>('poster');
  const [load, setLoad] = useState(false);

  useEffect(() => {
    if (prefersStill()) return;
    setMode('video');

    const el = wrapperRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setLoad(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (load) videoRef.current?.play().catch(() => {});
  }, [load]);

  const label = 'Screen recording: a customer asks Iris for a white shirt in size M, Iris shows matching shirts and places the order.';

  return (
    <div
      ref={wrapperRef}
      className={`relative aspect-video w-full overflow-hidden rounded-card border border-hairline bg-[#F2EFEA] ${className}`}
    >
      {mode === 'video' ? (
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          poster={POSTER_SRC}
          src={load ? VIDEO_SRC : undefined}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          width={1280}
          height={720}
          aria-label={label}
        />
      ) : (
        // Plain img keeps the poster as a single, cacheable request with no video download.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={POSTER_SRC}
          alt={label}
          width={1280}
          height={720}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      )}
    </div>
  );
}
