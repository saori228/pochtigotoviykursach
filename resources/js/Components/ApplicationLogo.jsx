export default function ApplicationLogo({ className = "w-12 h-12" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="MFO logo"
    >
      <defs>
        <linearGradient id="mfoLogoBg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C4FF0D" />
          <stop offset="100%" stopColor="#d4ff4f" />
        </linearGradient>
        <linearGradient id="mfoArrow" x1="14" y1="50" x2="50" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#050505" />
          <stop offset="100%" stopColor="#1b1b1b" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="url(#mfoLogoBg)" />
      <path
        d="M17 46h13.5L45 31.5V40h9V17H31v9h7L24.5 39.5H17V46Z"
        fill="url(#mfoArrow)"
      />
      <path
        d="M20 43h9.5L42 30.5V36h5V21H35v3.5h5L28.5 36H20V43Z"
        fill="rgba(255,255,255,0.08)"
      />
    </svg>
  )
}
