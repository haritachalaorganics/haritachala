/**
 * Curved section divider for the /india page.
 *
 * Sits absolutely inside a `relative` section, on its top or bottom edge, and
 * is filled with the NEIGHBOURING section's colour, so the boundary between
 * the two sections becomes a soft, flowing curve instead of a straight line.
 *
 * `color` must be a theme role token, e.g. 'var(--hi-bg-alt)'.
 */
export default function SectionWave({
  color,
  position = 'bottom',
  flip = false,
}: {
  color: string;
  position?: 'top' | 'bottom';
  /** Mirror horizontally, so consecutive waves don't look identical */
  flip?: boolean;
}) {
  const transforms = [position === 'top' ? 'scaleY(-1)' : '', flip ? 'scaleX(-1)' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 z-10 h-10 md:h-16 lg:h-20 ${
        position === 'top' ? '-top-px' : '-bottom-px'
      }`}
      style={{ transform: transforms || undefined }}
    >
      <svg
        className="block w-full h-full"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Low on the left, a long gentle rise through the middle, easing down on the right */}
        <path
          d="M0,96 C180,70 360,18 640,22 C900,26 1120,92 1300,98 C1360,100 1410,90 1440,82 L1440,121 L0,121 Z"
          fill={color}
        />
      </svg>
    </div>
  );
}
