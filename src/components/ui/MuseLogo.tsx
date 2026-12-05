import { useId } from 'react';

export function MuseMark({ size = 32 }: { size?: number }) {
  const gradId = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="20" fill="#FFFFFF" />
      <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="19.25" stroke="#0064E0" strokeOpacity="0.16" strokeWidth="1.5" />
      <path
        d="M12.5 34.5C15.5 28 20 19.5 23 19.5C25.5 19.5 25 27 23.2 42.5C23 44.5 24.4 45.5 26 43.2C29.4 38.2 33.8 26.8 36.8 23.2C38.6 21 40.5 22.5 39.8 28.5L38.4 42.2C38.2 44.5 40.1 45.2 41.8 42.8C45.2 38.2 48.2 31.8 50.8 29.8C52.6 28.4 53.8 30.2 52.8 33.6L50.8 40.8C50.2 43 52 44.2 54.4 41.5"
        stroke={`url(#${gradId})`}
        strokeWidth="6.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id={gradId} x1="56" y1="50" x2="10" y2="12" gradientUnits="userSpaceOnUse">
          <stop offset="0.15" stopColor="#0082FB" />
          <stop offset="0.6" stopColor="#0064E0" />
          <stop offset="1" stopColor="#0040DC" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function MuseMiniAvatar({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="24" fill="#F4EAE0" />
      <path d="M12 23 C12 10, 36 10, 36 23" stroke="#1E1E22" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M24 12 C32 12, 35 20, 35 31 C35 40, 31 44, 24 44 C17 44, 13 40, 13 31 C13 20, 16 12, 24 12 Z" fill="#E6D3BC" />
      <rect x="9.5" y="19" width="4.5" height="10" rx="2.2" fill="#1E1E22" />
      <rect x="34" y="19" width="4.5" height="10" rx="2.2" fill="#1E1E22" />
      <ellipse cx="24" cy="24.5" rx="8.5" ry="6.8" fill="#F7DCC6" />
      <circle cx="20.8" cy="24" r="1.4" fill="#141414" />
      <circle cx="27.2" cy="24" r="1.4" fill="#141414" />
      <path d="M22.2 26.8 Q24 28.4 25.8 26.8" stroke="#241B17" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}
