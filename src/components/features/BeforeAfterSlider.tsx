'use client';

import { useState } from 'react';
import Image from 'next/image';

type Props = {
  before: { src: string; alt: string; label: string };
  after: { src: string; alt: string; label: string };
  // Accessible name of the drag control.
  controlLabel: string;
  sizes?: string;
  className?: string;
};

// Two photos stacked, the top one clipped at the handle position. A native range
// input sits over the whole frame, so mouse, touch and keyboard all work.
export default function BeforeAfterSlider({
  before,
  after,
  controlLabel,
  sizes = '(min-width: 1024px) 40vw, 100vw',
  className = 'aspect-[3/4]',
}: Props) {
  const [pos, setPos] = useState(50);

  return (
    <div className={`relative select-none overflow-hidden bg-plaster-200 ${className}`}>
      <Image src={after.src} alt={after.alt} fill sizes={sizes} className="object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={before.src} alt={before.alt} fill sizes={sizes} className="object-cover" />
      </div>

      <span className="absolute left-3 top-3 bg-sage-900/85 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-white">
        {before.label}
      </span>
      <span className="absolute right-3 top-3 bg-cta px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-cta-ink">
        {after.label}
      </span>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white"
        style={{ left: `${pos}%` }}
      >
        <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-white text-ink-900 shadow-strong">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={controlLabel}
        className="peer absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        style={{ touchAction: 'pan-y' }}
      />
      <div className="pointer-events-none absolute inset-0 hidden outline outline-2 -outline-offset-2 outline-cta peer-focus-visible:block" />
    </div>
  );
}
