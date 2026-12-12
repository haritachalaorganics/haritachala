/**
 * Small botanical divider used under section headings on the /india page.
 * A sprig of olive leaves between two fine rules (colours from the theme).
 */
export default function IndiaOrnament({
  className = '',
  tone = 'dark',
}: {
  className?: string;
  /** dark = on ivory/cream, light = on footer, feature = on the green shop section */
  tone?: 'dark' | 'light' | 'feature';
}) {
  const line =
    tone === 'light' ? 'var(--hi-footer-muted)' : tone === 'feature' ? 'var(--hi-feature-muted)' : 'var(--hi-accent)';
  const leaf =
    tone === 'light' ? 'var(--hi-accent-alt)' : tone === 'feature' ? 'var(--hi-feature-leaf)' : 'var(--hi-leaf)';

  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-10 md:w-16" style={{ backgroundColor: line, opacity: 0.7 }} />
      <svg width="34" height="16" viewBox="0 0 34 16" fill="none">
        <path d="M2 8h30" stroke={line} strokeWidth="1" strokeLinecap="round" opacity="0.7" />
        <path d="M17 8c-2.6-4.4-6.4-5.6-9.5-5 0.9 3.4 4.3 5.4 9.5 5z" fill={leaf} />
        <path d="M17 8c2.6-4.4 6.4-5.6 9.5-5-0.9 3.4-4.3 5.4-9.5 5z" fill={leaf} />
        <path d="M17 8c-2.6 4.4-6.4 5.6-9.5 5 0.9-3.4 4.3-5.4 9.5-5z" fill={leaf} opacity="0.65" />
        <path d="M17 8c2.6 4.4 6.4 5.6 9.5 5-0.9-3.4-4.3-5.4-9.5-5z" fill={leaf} opacity="0.65" />
        <circle cx="17" cy="8" r="1.6" fill={line} />
      </svg>
      <span className="h-px w-10 md:w-16" style={{ backgroundColor: line, opacity: 0.7 }} />
    </div>
  );
}
