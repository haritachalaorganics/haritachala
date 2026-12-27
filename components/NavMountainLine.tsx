'use client';

/**
 * The header's mountain: one continuous, naturally flowing line (drawn on from left to right when
 * the page first loads) that leaves the end of the logo text,
 * draws the Arunachala mountain in the middle, and runs on to the menu (the menu button on phones and tablets,
 * the first menu item on desktop).
 *
 * It fills the space between the logo and the menu and is drawn as a single <path> in pixels,
 * rebuilt whenever that space changes size. The mountain is scaled evenly (see navMountainPath.ts),
 * so it is never stretched.
 */

import { useLayoutEffect, useRef, useState } from 'react';
import { buildMountainLine, mountainWidthFor } from './navMountainPath';
import styles from '@/app/india/india-theme.module.css';

const MIN_DRAWABLE_WIDTH = 44; // below this there is no room to draw anything

interface NavMountainLineProps {
  /** A button (the cart) follows on phones and tablets: stop short of it instead of running up to the menu icon. */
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
      // line up with the logo text that sits just before this element
      const logo = slot.previousElementSibling as HTMLElement | null;
      const fontSize = logo ? parseFloat(getComputedStyle(logo).fontSize) || 20 : 20;
      // The line leaves the middle of the lowercase letters, drifts gently, crosses the mountain
      // (feet a touch lower, at the baseline side) and arrives at the middle of the menu.
      const mid = h / 2;
      const { d } = buildMountainLine({
        width: w,
        startY: mid + fontSize * 0.08,
        lineY: mid + fontSize * 0.12,
        endY: mid,
        mountainWidth: mountainWidthFor(w, h),
        wave: Math.min(fontSize * 0.28, 6),
      });
      setLine({ d, w, h });
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(slot);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={slotRef}
      aria-hidden="true"
      data-nav-mountain
      // Starts 6px after the logo text. On phones and tablets it ends at the menu icon (the negative
      // right margin cancels the gap plus the button's padding), or 6px short of the cart button when
      // there is one. On desktop it ends 12px before the first menu item.
      className={`relative self-stretch flex-1 xl:ml-[-10px] xl:mr-[-4px] pointer-events-none ${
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
