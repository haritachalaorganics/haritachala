'use client';

/**
 * The header's mountain: one continuous line (drawn on from left to right when the page first
 * loads) made of the Arunachala mountain and a short tail off each foot, centred in the space
 * between the logo and the menu.
 *
 * It is drawn as a single <path> in pixels, rebuilt whenever that space changes size. The mountain
 * is scaled evenly (see navMountainPath.ts), so it is never stretched.
 */

import { useLayoutEffect, useRef, useState } from 'react';
import { buildMountainLine, mountainWidthFor, MOUNTAIN_ASPECT } from './navMountainPath';
import styles from '@/app/india/india-theme.module.css';

const MIN_DRAWABLE_WIDTH = 44; // below this there is no room to draw anything
// The line used to fill the whole space, and each tail is a tenth of that former length. From 640px
// up it was measured beside a "Cart (n)" pill that was this much wider than the cart icon.
const FORMER_CART_PILL_EXTRA = 80;

interface NavMountainLineProps {
  /** A button (the cart) follows on phones and tablets, instead of the menu icon. */
  endsAtButton?: boolean;
}

export default function NavMountainLine({ endsAtButton = false }: NavMountainLineProps) {
  const slotRef = useRef<HTMLDivElement>(null);
  const [line, setLine] = useState<{ d: string; w: number; h: number } | null>(null);
  // The line draws itself on once, the first time it appears. Resizing the window later only
  // reshapes it and never replays the animation.
  const [drawn, setDrawn] = useState(false);

  useLayoutEffect(() => {
    const slot = slotRef.current;
    if (!slot) return;

    const update = () => {
      const w = slot.clientWidth;
      const h = slot.clientHeight;
      if (w < MIN_DRAWABLE_WIDTH || h === 0) {
        setLine(null);
        return;
      }
      const mountainWidth = mountainWidthFor(w, h);
      const pillExtra = endsAtButton && window.matchMedia('(min-width: 640px)').matches ? FORMER_CART_PILL_EXTRA : 0;
      // The space either side looks uneven by this much: the cart icon sits inside a wider tap
      // target, and on desktop the gap before the first menu item is wider than after the logo.
      const nudge = !endsAtButton ? 0 : window.matchMedia('(min-width: 1024px)').matches ? 3 : 5;
      const d = buildMountainLine({
        centerX: w / 2 + nudge,
        footY: h / 2 + (mountainWidth * MOUNTAIN_ASPECT) / 2, // centred top to bottom in the bar
        mountainWidth,
        tail: Math.max(0, (w - pillExtra - mountainWidth) / 2) / 10,
      });
      setLine({ d, w, h });
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(slot);
    return () => observer.disconnect();
  }, [endsAtButton]);

  return (
    <div
      ref={slotRef}
      aria-hidden="true"
      data-nav-mountain
      // Takes all the room between the logo and the menu; the drawing is centred inside it.
      className={`relative self-stretch flex-1 lg:ml-[-10px] lg:mr-[-4px] pointer-events-none ${
        endsAtButton ? 'min-w-0 mx-1.5' : 'min-w-[64px] ml-[-10px] mr-[-24px]'
      }`}
    >
      {line && (
        <svg
          width={line.w}
          height={line.h}
          viewBox={`0 0 ${line.w} ${line.h}`}
          className="absolute inset-0 overflow-visible"
          focusable="false"
        >
          <path
            d={line.d}
            fill="none"
            stroke="var(--hi-menu-art)"
            strokeWidth={1.25}
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            className={drawn ? undefined : styles.navLineDraw}
            onAnimationEnd={() => setDrawn(true)}
          />
        </svg>
      )}
    </div>
  );
}
