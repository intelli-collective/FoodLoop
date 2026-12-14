export function KitchenPotSvg() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 10h16v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" />
      <path d="M2.5 10h19M9 6.5c0-1 1-1.5 1-2.5M13 6.5c0-1 1-1.5 1-2.5" />
    </svg>
  )
}

export function PastrySvg({ size = 36 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 64 64">
      <path d="M8 40c2-14 12-24 24-24s22 10 24 24c-4 2-8 1-10-2-2 4-6 6-14 6s-12-2-14-6c-2 3-6 4-10 2z" fill="#F2B44E" />
      <path d="M20 20c3 6 4 14 2 22M32 16v28M44 20c-3 6-4 14-2 22" stroke="#C9822A" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M12 38c3 1 6 0 8-2" stroke="#FFE3A6" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export function RollSvg({ size = 36 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 64 64">
      <ellipse cx="32" cy="36" rx="24" ry="16" fill="#D99A52" />
      <ellipse cx="32" cy="32" rx="22" ry="14" fill="#E9B36B" />
      <path d="M22 26l6 10M31 24l6 10M40 25l5 8" stroke="#B87633" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="25" cy="34" r="1.2" fill="#FFF3DA" />
      <circle cx="37" cy="37" r="1.2" fill="#FFF3DA" />
      <circle cx="44" cy="31" r="1.2" fill="#FFF3DA" />
    </svg>
  )
}

export function MiniRouteMapSvg() {
  return (
    <svg role="img" aria-label="Mini map of the route" width="76" height="48" viewBox="0 0 76 48" style={{ display: 'block' }}>
      <rect width="76" height="48" fill="#E9ECE4" />
      <path d="M0 0 L11.3 0 C9.7 9.1 13.6 17.1 10.1 26.3 C7.8 34.3 12.1 41.1 9.4 48.0 L0 48 Z" fill="#C8DCE2" />
      <path d="M11.3 0 C9.7 9.1 13.6 17.1 10.1 26.3 C7.8 34.3 12.1 41.1 9.4 48.0" fill="none" stroke="#B7CFD6" strokeWidth="1.2" />
      <path d="M41.9 17.1 c18 -10 46 -6 54 8 c8 14 -6 30 -26 32 c-20 2 -42 -6 -40 -20 c1 -8 5 -16 12 -20z" fill="#C8DCE2" stroke="#B7CFD6" strokeWidth="1" />
      <rect x="23.4" y="28.6" width="13.6" height="5.9" rx="6" fill="#D2E4CC" />
      <rect x="58.5" y="4.6" width="11.3" height="5.0" rx="6" fill="#D2E4CC" />
      <rect x="55.5" y="34.3" width="9.0" height="6.9" rx="6" fill="#D2E4CC" />
      <polyline points="13.6,10.3 76.0,10.3" fill="none" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" />
      <polyline points="12.7,24.0 76.0,24.0" fill="none" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" />
      <polyline points="11.7,36.6 76.0,36.6" fill="none" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" />
      <polyline points="28.3,0.0 28.3,48.0" fill="none" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" />
      <polyline points="40.9,0.0 40.9,48.0" fill="none" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" />
      <polyline points="15.2,0.0 14.4,13.7 16.4,27.4 14.8,48.0" fill="none" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
      <polyline points="11.7,17.1 39.0,17.1 50.7,29.7 76.0,32.0" fill="none" stroke="#FFF6E0" strokeWidth="9" strokeLinecap="round" />
      <polyline points="17.9,34.3 16.4,27.4 15.2,21.7 25.3,17.1 39.0,17.1 45.2,23.4 50.7,29.7 64.3,31.1" fill="none" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="17.9,34.3 16.4,27.4 15.2,21.7 25.3,17.1 39.0,17.1 45.2,23.4 50.7,29.7 64.3,31.1" fill="none" stroke="#0B3D2E" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function RingsSvg({ className, stroke = 'rgba(255,255,255,0.10)' }: { className?: string; stroke?: string }) {
  return (
    <svg aria-hidden="true" width="220" height="220" viewBox="0 0 220 220" className={className}>
      <circle cx="110" cy="110" r="30" fill="none" stroke={stroke} strokeWidth="1.5" />
      <circle cx="110" cy="110" r="55" fill="none" stroke={stroke} strokeWidth="1.5" />
      <circle cx="110" cy="110" r="80" fill="none" stroke={stroke} strokeWidth="1.5" />
      <circle cx="110" cy="110" r="105" fill="none" stroke={stroke} strokeWidth="1.5" />
    </svg>
  )
}

export function BackSvg() {
  return (
    <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 6l-6 6 6 6" />
    </svg>
  )
}

export function CheckSvg({ size = 19, strokeWidth = 1.9 }: { size?: number; strokeWidth?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  )
}

export function ClockSvg({ size = 14 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  )
}

export function ShieldSvg({ size = 16, stroke = 'currentColor' }: { size?: number; stroke?: string }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  )
}

export function BikeSvg() {
  return (
    <svg aria-hidden="true" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="16" r="3.5" />
      <circle cx="18" cy="16" r="3.5" />
      <path d="M6 16l4-7h5l3 7M9 9h3M12 16l3-7" />
    </svg>
  )
}

export function HeartSvg({ size = 14 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
    </svg>
  )
}

export function LeafSvg() {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14z" />
      <path d="M5 19c3-4 6-6 9-7.5" />
    </svg>
  )
}
