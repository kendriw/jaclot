// Iconos Bootstrap que flotan por el fondo
const ICONS = ['code-slash', 'stars', 'heart-fill', 'braces', 'rocket-takeoff', 'shield-check', 'gear', 'stars', 'code-slash', 'cursor', 'lightbulb', 'heart-fill', 'braces', 'globe2']

export default function FloatingIcons() {
  return (
    <div className="floaters" aria-hidden="true">
      {ICONS.map((ic, i) => (
        <span
          key={i}
          className="floater"
          style={{
            left: `${(i * 37 + 8) % 96}%`,
            fontSize: `${18 + (i * 7) % 26}px`,
            '--dur': `${14 + (i * 5) % 12}s`,
            '--delay': `${-(i * 2.3)}s`,
            '--sway': `${(i % 2 ? 1 : -1) * (20 + (i * 9) % 50)}px`,
            '--spin': `${(i % 2 ? 1 : -1) * 180}deg`,
          }}
        >
          <i className={`bi bi-${ic}`} />
        </span>
      ))}
    </div>
  )
}
