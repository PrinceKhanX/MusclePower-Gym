import './Logo.css'

export default function Logo() {
  return (
    <span className="logo">
      <svg className="logo-mark" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect x="2" y="13" width="9" height="22" rx="1.5" fill="#E31E24" />
        <rect x="37" y="13" width="9" height="22" rx="1.5" fill="#E31E24" />
        <rect x="12" y="18" width="4" height="12" rx="1" fill="#111111" />
        <rect x="32" y="18" width="4" height="12" rx="1" fill="#111111" />
        <rect x="14" y="21.5" width="20" height="5" rx="2.5" fill="#FFFFFF" />
      </svg>
      <span className="logo-wordmark">
        <span className="logo-line1">MUSCLE<span className="logo-red">POWER</span></span>
        <span className="logo-line2">GYM</span>
      </span>
    </span>
  )
}
