import { useInView } from '../utils/hooks'

// Aparece al hacer scroll. type: up | left | right | zoom | pop
export function Reveal({ as: Tag = 'div', type = 'up', delay = 0, className = '', children, ...rest }) {
  const [ref, seen] = useInView()
  return (
    <Tag ref={ref} className={`reveal ${type} ${seen ? 'in' : ''} ${className}`} style={{ '--d': `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  )
}

// Texto que entra letra por letra al hacer scroll
export function SplitText({ text, className = '' }) {
  const [ref, seen] = useInView(0.4)
  let n = 0
  return (
    <span ref={ref} className={`split ${seen ? 'in' : ''} ${className}`} aria-label={text}>
      {text.split(' ').map((w, wi) => (
        <span key={wi} aria-hidden="true">
          <span className="w">
            {[...w].map((c, i) => (
              <span className="ch" key={i} style={{ '--i': n++ }}>{c}</span>
            ))}
          </span>{' '}
        </span>
      ))}
    </span>
  )
}
