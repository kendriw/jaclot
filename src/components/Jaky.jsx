// Jaky, la mascota. Sus ojos siguen al mouse (variables --mx / --my).
// props: wave (saluda), wow (ojos redondos), typing (mueve los brazos como si programara)
export default function Jaky({ size = 320, wave = false, wow = false, typing = false, className = '' }) {
  return (
    <svg
      className={`jaky ${wave ? 'is-wave' : ''} ${typing ? 'is-typing' : ''} ${className}`}
      width={size}
      viewBox="0 0 200 230"
      role="img"
      aria-label="Jaky, la mascota de Jaclot"
    >
      <defs>
        <radialGradient id="jBody" cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#d9ddff" />
          <stop offset="1" stopColor="#8f98e6" />
        </radialGradient>
        <filter id="jGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      <ellipse className="j-shadow" cx="100" cy="222" rx="60" ry="7" fill="#0b0d2e" opacity=".35" />

      <g className="j-float">
        <ellipse cx="100" cy="170" rx="56" ry="46" fill="url(#jBody)" />
        <ellipse cx="100" cy="182" rx="30" ry="24" fill="#eef0ff" opacity=".55" />
        <ellipse cx="72" cy="212" rx="20" ry="10" fill="#aeb6f3" />
        <ellipse cx="128" cy="212" rx="20" ry="10" fill="#aeb6f3" />
        <g className="j-arm-r">
          <ellipse cx="158" cy="168" rx="13" ry="24" fill="#aeb6f3" transform="rotate(-18 158 168)" />
        </g>
        <g className="j-arm-l">
          <ellipse cx="42" cy="168" rx="13" ry="24" fill="#aeb6f3" transform="rotate(18 42 168)" />
        </g>

        <g className="j-head">
          <rect x="28" y="22" width="144" height="124" rx="56" fill="url(#jBody)" />
          <ellipse cx="100" cy="28" rx="26" ry="9" fill="#f4f5ff" />
          <ellipse cx="26" cy="86" rx="9" ry="24" fill="#f4f5ff" />
          <ellipse cx="174" cy="86" rx="9" ry="24" fill="#f4f5ff" />
          <rect x="46" y="50" width="108" height="72" rx="34" fill="#12142e" />
          <ellipse cx="72" cy="62" rx="16" ry="5" fill="#fff" opacity=".12" />
          <g className="j-eyes" filter="url(#jGlow)">
            {wow ? (
              <>
                <circle cx="78" cy="88" r="9" fill="#5ee0ff" />
                <circle cx="122" cy="88" r="9" fill="#5ee0ff" />
              </>
            ) : (
              <>
                <path d="M66 94 Q78 76 90 94" stroke="#5ee0ff" strokeWidth="7" strokeLinecap="round" fill="none" />
                <path d="M110 94 Q122 76 134 94" stroke="#5ee0ff" strokeWidth="7" strokeLinecap="round" fill="none" />
              </>
            )}
          </g>
        </g>
      </g>
    </svg>
  )
}
