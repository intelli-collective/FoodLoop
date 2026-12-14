export function CountRings({ className, stroke = 'rgba(255,255,255,0.08)' }: { className?: string; stroke?: string }) {
  return (
    <svg aria-hidden="true" width="220" height="220" viewBox="0 0 220 220" className={className}>
      <circle cx="110" cy="110" r="30" fill="none" stroke={stroke} strokeWidth="1.5" />
      <circle cx="110" cy="110" r="55" fill="none" stroke={stroke} strokeWidth="1.5" />
      <circle cx="110" cy="110" r="80" fill="none" stroke={stroke} strokeWidth="1.5" />
      <circle cx="110" cy="110" r="105" fill="none" stroke={stroke} strokeWidth="1.5" />
    </svg>
  )
}

export function PastrySvg({ size = 34 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 64 64">
      <path d="M8 40c2-14 12-24 24-24s22 10 24 24c-4 2-8 1-10-2-2 4-6 6-14 6s-12-2-14-6c-2 3-6 4-10 2z" fill="#F2B44E" />
      <path d="M20 20c3 6 4 14 2 22M32 16v28M44 20c-3 6-4 14-2 22" stroke="#C9822A" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M12 38c3 1 6 0 8-2" stroke="#FFE3A6" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export function RollSvg({ size = 34 }: { size?: number }) {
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

export function BackArrow() {
  return (
    <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 6l-6 6 6 6" />
    </svg>
  )
}

export function ChevronRight({ size = 16, stroke = 'currentColor' }: { size?: number; stroke?: string }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 6l6 6-6 6" />
    </svg>
  )
}

export function CheckMark({ size = 19, strokeWidth = 1.9 }: { size?: number; strokeWidth?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  )
}

export function CameraIcon() {
  return (
    <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 8h3l1.5-2.5h7L17 8h3v11H4z" />
      <circle cx="12" cy="13.2" r="3.4" />
    </svg>
  )
}

export function ClockIcon() {
  return (
    <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  )
}

export function ShieldIcon({ size = 17, stroke = 'currentColor' }: { size?: number; stroke?: string }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  )
}

export function PersonIcon() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8.5" r="3.5" />
      <path d="M5 20c1-3.6 3.8-5.5 7-5.5s6 1.9 7 5.5" />
    </svg>
  )
}

export function SparkleIcon() {
  return (
    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#0B3D2E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" />
    </svg>
  )
}
