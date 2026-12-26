// Decorative Ottoman-style SVG ornaments

export function Tulip({ className = '', size = 24 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      fill="currentColor"
      aria-hidden
    >
      <path d="M12 2.5C9.8 6.5 9.8 10.5 12 14c2.2-3.5 2.2-7.5 0-11.5Z" />
      <path d="M12 14c-4-.8-6.3-3.8-6.5-8.2 2.3 1.7 4.6 3.4 6.5 8.2Z" opacity=".8" />
      <path d="M12 14c4-.8 6.3-3.8 6.5-8.2-2.3 1.7-4.6 3.4-6.5 8.2Z" opacity=".8" />
      <path d="M11.4 14h1.2v7.5h-1.2z" />
      <path d="M12 19c-2-1.8-4-2.2-5.5-1.8 1.4 1.6 3.4 2.2 5.5 1.8Zm0 0c2-1.8 4-2.2 5.5-1.8-1.4 1.6-3.4 2.2-5.5 1.8Z" opacity=".7" />
    </svg>
  )
}

export function Divider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden>
      <span className="h-px w-16 bg-gradient-to-l from-gold to-transparent sm:w-24" />
      <span className="size-1.5 rotate-45 bg-turq" />
      <Tulip className="text-gold" size={26} />
      <span className="size-1.5 rotate-45 bg-turq" />
      <span className="h-px w-16 bg-gradient-to-r from-gold to-transparent sm:w-24" />
    </div>
  )
}

export function Rosette({ className = '' }) {
  const petals = Array.from({ length: 16 }, (_, i) => i * 22.5)

  return (
    <svg viewBox="-100 -100 200 200" className={className} fill="none" aria-hidden>
      <g stroke="#e6c47c" strokeWidth=".8">
        <circle r="96" />
        <circle r="90" strokeDasharray="2 4" />
        {petals.map((a) => (
          <ellipse key={a} cx="0" cy="-52" rx="11" ry="36" transform={`rotate(${a})`} />
        ))}
        <rect x="-34" y="-34" width="68" height="68" />
        <rect x="-34" y="-34" width="68" height="68" transform="rotate(45)" />
        <circle r="20" />
      </g>
      <g stroke="#40c4bc" strokeWidth=".7" opacity=".7">
        {petals.map((a) => (
          <circle key={a} cx="0" cy="-82" r="5" transform={`rotate(${a + 11.25})`} />
        ))}
      </g>
    </svg>
  )
}

export function Lantern({ className = '', delay = '0s', cord = 60 }) {
  return (
    <div className={`swing ${className}`} style={{ animationDelay: delay }} aria-hidden>
      <svg viewBox={`0 0 48 ${cord + 96}`} width="48" height={cord + 96}>
        <defs>
          <radialGradient id="lglow" cx="50%" cy="55%" r="50%">
            <stop offset="0" stopColor="#fff3c4" />
            <stop offset=".5" stopColor="#f0b54a" />
            <stop offset="1" stopColor="#b8432a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <line x1="24" y1="0" x2="24" y2={cord} stroke="#e6c47c" strokeWidth="1" />
        <g transform={`translate(0 ${cord})`}>
          <circle cx="24" cy="3" r="3" fill="none" stroke="#e6c47c" strokeWidth="1.2" />
          <path d="M14 14 Q24 2 34 14 Z" fill="#c99a3e" />
          <ellipse className="flicker" cx="24" cy="44" rx="22" ry="30" fill="url(#lglow)" opacity=".7" />
          <path d="M12 16 H36 L40 30 Q42 50 34 68 H14 Q6 50 8 30 Z" fill="#9b1c2e" opacity=".85" />
          <path d="M18 18 L16 66 M24 17 V68 M30 18 L32 66" stroke="#e6c47c" strokeWidth=".8" opacity=".9" />
          <path d="M8.5 32 H39.5 M7.5 50 H40.5" stroke="#e6c47c" strokeWidth=".8" />
          <path d="M13 68 H35 L30 76 H18 Z" fill="#c99a3e" />
          <path d="M24 76 V92" stroke="#e6c47c" strokeWidth="1.2" />
          <circle cx="24" cy="93" r="2" fill="#e6c47c" />
        </g>
      </svg>
    </div>
  )
}
