const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
  focusable: 'false',
};

export const MapPinIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" {...base}>
    <path d="M13.3 6.7c0 4-5.3 8.3-5.3 8.3S2.7 10.7 2.7 6.7a5.3 5.3 0 1 1 10.6 0z" />
    <circle cx="8" cy="6.7" r="1.8" />
  </svg>
);

export const StarIcon = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="var(--color-star)"
    aria-hidden="true"
    focusable="false"
  >
    <path d="m8 1.3 2 4.3 4.7.6-3.4 3.2.9 4.6L8 11.7l-4.2 2.3.9-4.6L1.3 6.2 6 5.6z" />
  </svg>
);

export const HeartIcon = ({ filled = false, size = 26 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 26 26"
    {...base}
    strokeWidth={1.8}
    fill={filled ? 'currentColor' : 'none'}
  >
    <path d="M13 22.2s-9.3-5.7-9.3-12.6A5.2 5.2 0 0 1 13 6.8a5.2 5.2 0 0 1 9.3 2.8c0 6.9-9.3 12.6-9.3 12.6z" />
  </svg>
);

export const ChevronDownIcon = ({ size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 20 20"
    {...base}
    strokeWidth={1.8}
  >
    <path d="m5 7.5 5 5 5-5" />
  </svg>
);

export const EyeIcon = ({ size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 20 20"
    {...base}
    strokeWidth={1.8}
  >
    <path d="M1.7 10S4.7 4.2 10 4.2 18.3 10 18.3 10 15.3 15.8 10 15.8 1.7 10 1.7 10z" />
    <circle cx="10" cy="10" r="2.5" />
  </svg>
);

export const EyeOffIcon = ({ size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 20 20"
    {...base}
    strokeWidth={1.8}
  >
    <path d="M1.7 10S4.7 4.2 10 4.2 18.3 10 18.3 10 15.3 15.8 10 15.8 1.7 10 1.7 10z" />
    <circle cx="10" cy="10" r="2.5" />
    <path d="M3 3l14 14" />
  </svg>
);

export const ClockIcon = ({ size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 20 20"
    {...base}
    strokeWidth={1.8}
  >
    <circle cx="10" cy="10" r="8" />
    <path d="M10 5.5V10l3 1.8" />
  </svg>
);

export const CloseIcon = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" {...base} strokeWidth={2}>
    <path d="M8 8l16 16M24 8 8 24" />
  </svg>
);

export const CheckIcon = ({ size = 30 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 30 30"
    {...base}
    strokeWidth={2.4}
  >
    <path d="m7 15.5 5.5 5.5L23 10" />
  </svg>
);

export const ArrowUpRightIcon = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 18 18"
    {...base}
    strokeWidth={1.6}
  >
    <path d="M4 14 14 4M6 4h8v8" />
  </svg>
);

export const UserIcon = ({ size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
  >
    <circle cx="12" cy="8" r="4" />
    <path d="M4 20c0-3.8 3.6-6 8-6s8 2.2 8 6z" />
  </svg>
);
