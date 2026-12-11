import { useEffect, useState } from 'react'
import Jaky from './Jaky'

const STEPS = ['Despertando a Jaky…', 'Cargando ideas…', 'Compilando magia…', 'Puliendo detalles…', '¡Listo!']

export default function Loader({ onDone }) {
  const [pct, setPct] = useState(0)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const t = setInterval(() => setPct((p) => Math.min(100, p + 1 + Math.random() * 4)), 90)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    if (pct < 100) return
    const a = setTimeout(() => setLeaving(true), 500)
    const b = setTimeout(onDone, 1300)
    return () => { clearTimeout(a); clearTimeout(b) }
  }, [pct, onDone])

  const step = STEPS[Math.min(STEPS.length - 1, Math.floor(pct / 25))]

  return (
    <div className={`loader ${leaving ? 'leave' : ''}`}>
      <div className="loader-stage">
        <div className="loader-orbit"><i /><i /><i /></div>
        <Jaky size={190} typing wow={pct < 50} />
      </div>
      <p className="loader-step" key={step}>{step}</p>
      <div className="loader-bar"><span style={{ width: `${pct}%` }} /></div>
      <b className="loader-pct">{Math.floor(pct)}%</b>
    </div>
  )
}
