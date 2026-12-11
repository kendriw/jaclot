import { useEffect, useRef, useState } from 'react'

// Detecta cuando un elemento entra en pantalla (una sola vez)
export function useInView(threshold = 0.2) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect() }
    }, { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, seen]
}

// Efecto máquina de escribir
export function useTypewriter(text, start = true, speed = 35) {
  const [out, setOut] = useState('')
  useEffect(() => {
    if (!start) return
    let i = 0
    setOut('')
    const t = setInterval(() => {
      i++
      setOut(text.slice(0, i))
      if (i >= text.length) clearInterval(t)
    }, speed)
    return () => clearInterval(t)
  }, [text, start, speed])
  return out
}

// Variables CSS globales: --mx/--my (mouse -1..1) y --scroll (0..1), --sy (px)
export function useGlobalFx() {
  useEffect(() => {
    const r = document.documentElement
    const mm = (e) => {
      r.style.setProperty('--mx', (e.clientX / innerWidth * 2 - 1).toFixed(3))
      r.style.setProperty('--my', (e.clientY / innerHeight * 2 - 1).toFixed(3))
    }
    const sc = () => {
      const max = document.body.scrollHeight - innerHeight
      r.style.setProperty('--scroll', (max > 0 ? scrollY / max : 0).toFixed(4))
      r.style.setProperty('--sy', scrollY + 'px')
    }
    addEventListener('mousemove', mm)
    addEventListener('scroll', sc, { passive: true })
    sc()
    return () => { removeEventListener('mousemove', mm); removeEventListener('scroll', sc) }
  }, [])
}
