import type { SVGProps } from 'react';
import type { DomainItem } from '@/lib/i18n/pt-BR';

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function SvgBase({ size = 16, children, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flexShrink: 0, display: 'inline-block', verticalAlign: 'middle' }}
      {...props}
    >
      {children}
    </svg>
  );
}

export function IconSparkle(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
    </SvgBase>
  );
}

export function IconPlay(props: IconProps) {
  return (
    <SvgBase {...props}>
      <polygon points="7 4 20 12 7 20 7 4" fill="currentColor" stroke="none" />
    </SvgBase>
  );
}

export function IconPause(props: IconProps) {
  return (
    <SvgBase {...props}>
      <rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none" />
      <rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none" />
    </SvgBase>
  );
}

export function IconVolumeOn(props: IconProps) {
  return (
    <SvgBase {...props}>
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M19 5a9.5 9.5 0 0 1 0 14" />
    </SvgBase>
  );
}

export function IconVolumeOff(props: IconProps) {
  return (
    <SvgBase {...props}>
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <line x1="22" y1="9" x2="16" y2="15" />
      <line x1="16" y1="9" x2="22" y2="15" />
    </SvgBase>
  );
}

export function IconFlag(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M4 21V4" />
      <path d="M4 5h12l-2 4.5L16 14H4" />
    </SvgBase>
  );
}

export function IconCheck(props: IconProps) {
  return (
    <SvgBase {...props}>
      <polyline points="20 6 9 17 4 12" />
    </SvgBase>
  );
}

export function IconClock(props: IconProps) {
  return (
    <SvgBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <polyline points="12 7 12 12 15.5 14" />
    </SvgBase>
  );
}

export function IconAlert(props: IconProps) {
  return (
    <SvgBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <line x1="12" y1="8" x2="12" y2="12.5" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </SvgBase>
  );
}

export function IconClose(props: IconProps) {
  return (
    <SvgBase {...props}>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </SvgBase>
  );
}

export function IconCursor(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M4 4l7.2 16 2.6-6.2L20 11.2 4 4z" />
    </SvgBase>
  );
}

export function IconReturn(props: IconProps) {
  return (
    <SvgBase {...props}>
      <polyline points="9 14 4 9 9 4" />
      <path d="M20 20v-7a4 4 0 0 0-4-4H4" />
    </SvgBase>
  );
}

export function IconMessage(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M21 12a8.5 8.5 0 0 1-8.5 8.5 8.4 8.4 0 0 1-3.8-.9L3 21l1.4-5.4A8.5 8.5 0 1 1 21 12z" />
    </SvgBase>
  );
}

export function IconMic(props: IconProps) {
  return (
    <SvgBase {...props}>
      <rect x="9" y="2" width="6" height="12" rx="3" />
      <path d="M5 10a7 7 0 0 0 14 0" />
      <line x1="12" y1="17" x2="12" y2="22" />
    </SvgBase>
  );
}

export function IconShield(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z" />
    </SvgBase>
  );
}

export function IconLock(props: IconProps) {
  return (
    <SvgBase {...props}>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </SvgBase>
  );
}

export function IconSend(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M22 2L11 13" />
      <path d="M22 2l-7 20-4-9-9-4 20-7z" />
    </SvgBase>
  );
}

export function IconPlug(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M12 22v-5" />
      <path d="M9 7V2" />
      <path d="M15 7V2" />
      <path d="M6 7h12v4a6 6 0 0 1-12 0V7z" />
    </SvgBase>
  );
}

export function IconWrench(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </SvgBase>
  );
}

export function IconDocument(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="8" y1="13" x2="16" y2="13" />
      <line x1="8" y1="17" x2="13" y2="17" />
    </SvgBase>
  );
}

export function DomainIcon({ id, size = 15 }: { id: DomainItem['id']; size?: number }) {
  switch (id) {
    case 'mail':
      return (
        <SvgBase size={size}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <polyline points="3 7 12 13 21 7" />
        </SvgBase>
      );
    case 'travel':
      return (
        <SvgBase size={size}>
          <path d="M22 2L11 13" />
          <path d="M22 2l-7 20-4-9-9-4 20-7z" />
        </SvgBase>
      );
    case 'shop':
      return (
        <SvgBase size={size}>
          <circle cx="9" cy="20" r="1.5" />
          <circle cx="18" cy="20" r="1.5" />
          <path d="M2 3h3l2.5 12h11l2-8H6" />
        </SvgBase>
      );
    case 'money':
      return (
        <SvgBase size={size}>
          <circle cx="12" cy="12" r="9" />
          <path d="M15 9.5a3 3 0 0 0-6 0c0 2 6 1.5 6 4a3 3 0 0 1-6 0" />
          <line x1="12" y1="6" x2="12" y2="18" />
        </SvgBase>
      );
    case 'calendar':
      return (
        <SvgBase size={size}>
          <rect x="3" y="4" width="18" height="17" rx="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </SvgBase>
      );
    case 'fitness':
      return (
        <SvgBase size={size}>
          <polyline points="22 12 18 12 15 20 9 4 6 12 2 12" />
        </SvgBase>
      );
  }
}
