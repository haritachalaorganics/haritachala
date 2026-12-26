/**
 * Line-art icons for the "Reasons to Love Us" row on /india.
 * Thin forest-green outlines with terracotta details, drawn on a 24 x 24 grid.
 * Colours come from the page theme (see .icon in india-theme.module.css).
 */
import type { CSSProperties } from 'react';
import styles from './india-theme.module.css';

interface IconProps {
  className?: string;
  style?: CSSProperties;
}

function Svg({ className = '', style, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={`${styles.icon} ${className}`}
      style={style}
    >
      {children}
    </svg>
  );
}

export function OrganicIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path className="f l" d="M12 13.6C12 10.2 9.6 8 5.4 8c0 4 2.4 6 6.6 5.6Z"/>
      <path className="f l" d="M12 10.6c0-3.8 2.4-6.2 6.9-6.2 0 4.4-2.4 6.6-6.9 6.2Z"/>
      <path className="l" d="M12 21V10.6"/>
      <path className="a" d="M12 13.6 8.6 10.6M12 10.6l3.4-3"/>
      <path className="a" d="M8 21h8"/>
    </Svg>
  );
}

export function ChemicalFreeIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path className="l" d="M9.4 7.6h5.2"/>
      <path className="f l" d="M10.2 7.6v5.4L5.3 20.2c-.6 1 0 2.1 1.2 2.1h11c1.2 0 1.8-1.1 1.2-2.1L13.8 13V7.6"/>
      <path className="a" d="M6.9 17.4h10.2"/>
      <path className="f l" d="M12 7.6V5.4"/>
      <path className="f a" d="M12 5.6c0-2.2 1.9-3.3 4.2-3.2 0 2.4-1.8 3.7-4.2 3.2Z"/>
      <path className="k" d="M3.2 3.2l17.6 17.6"/>
      <path className="a" d="M3.2 3.2l17.6 17.6"/>
    </Svg>
  );
}

export function HandPickedIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path className="l" d="M10.5 15.2h2.1a1.6 1.6 0 1 0 0-3.2H9.7c-.5 0-.9.2-1.2.5L3.6 17.4"/>
      <path className="l" d="m7.2 20.6 1.5-1.3c.3-.3.7-.5 1.2-.5h3.7c1 0 1.9-.4 2.6-1.1l4.2-4a1.7 1.7 0 0 0-2.4-2.5l-3.8 3.4"/>
      <path className="l" d="m2.6 16.4 5.1 5.1"/>
      <path className="f l" d="M12.8 11c-1.7-3.4.1-7.6 6.4-8.2.5 5.6-2.1 8.9-6.4 8.2Z"/>
      <path className="a" d="M12.8 11 17 6.4"/>
    </Svg>
  );
}

export function SunDriedIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <circle className="f l" cx="12" cy="8.2" r="3.1"/><path className="a" d="M16.90 8.20L18.60 8.20M15.46 11.66L16.67 12.87M8.54 11.66L7.33 12.87M7.10 8.20L5.40 8.20M8.54 4.74L7.33 3.53M12.00 3.30L12.00 1.60M15.46 4.74L16.67 3.53"/><path className="l" d="M3.6 16.8h16.8l-1.6 4.2H5.2Z"/>
      <path className="f a" d="M7.2 16.8c0-1.6 1.2-2.6 2.8-2.4 0 1.6-1.1 2.6-2.8 2.4ZM13 16.8c0-1.7 1.3-2.7 3-2.5 0 1.7-1.2 2.7-3 2.5Z"/>
    </Svg>
  );
}

export function WomenEmpoweredIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path className="l" d="M7.70 14.00L10.50 9.90L6.60 6.40L3.40 10.90Z"/>
      <path className="l thin" d="M8.63 12.63L4.47 9.40M9.57 11.27L5.53 7.90M6.27 12.97L9.20 8.73M4.83 11.93L7.90 7.57"/>
      <path className="l p" d="M6.3 15.5 3.6 21.4h8.8L10.4 16.2"/>
      <path className="l p" d="M6.3 15.5 10 9.5l2.9 1.5-2.5 5.2Z"/>
      <path className="a" d="M10.3 9.9C9.7 13.2 9.4 17.2 8.5 21.4M11.9 10.7c-.4 3.2-.9 6.6-1.8 10.7"/>
      <path className="l" d="M12.8 11C14.5 11.6 16 12.8 17.3 14.5M17.3 14.5l1 .3M11 12.4c.5 1.9 1.6 3.4 3.1 4.4"/>
      <path className="l p" d="M11.1 9.6l1.1-1.6"/>
      <circle className="h" cx="11.2" cy="6.5" r="1.05"/>
      <circle className="l p" cx="13.4" cy="7.1" r="1.7"/>
      <path className="a" d="M11.9 6.6C12.6 5 14.9 5.1 15.1 6.9M12 6.4 9.6 8.2"/>
      <path className="l" d="M14.3 7.7q.5.4 1.1 0"/>
      <path className="l" d="M19.8 21.4V9.2"/>
      <path className="l" d="M19.8 17.6c-1.800-.2-2.900-1.200-3-2.700 1.600 0 2.800.9 3 2.700ZM19.8 15c1.900-.2 3-1.300 3-2.800-1.700 0-2.900.9-3 2.800ZM19.8 12.6c-1.600-.2-2.200-1.100-2.200-2.400 1.400 0 2.100.8 2.200 2.400Z"/>
      <path className="l" d="M2.6 21.4h18.8"/>
    </Svg>
  );
}
