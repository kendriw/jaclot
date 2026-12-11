import { useState } from 'react'
import { SERVICES } from '../utils/content'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav">
      <div className="progress" />
      <a href="#inicio" className="logo"><i className="bi bi-code-slash" /> JACLOT</a>
      <button className="burger" aria-label="Menú" aria-expanded={open} onClick={() => setOpen(!open)}>
        <i className={`bi ${open ? 'bi-x-lg' : 'bi-list'}`} />
      </button>
      <div className={`menu ${open ? 'open' : ''}`} onClick={(e) => e.target.closest('a') && setOpen(false)}>
        <a href="#inicio">Inicio</a>
        <a href="#nosotros">Nosotros</a>
        <div className="drop">
          <a href="#servicios" className="drop-t">Servicios <i className="bi bi-chevron-down" /></a>
          <div className="drop-m">
            {SERVICES.map((s) => (
              <a key={s.id} href={`#${s.id}`}><i className={`bi bi-${s.icon}`} />{s.title}</a>
            ))}
          </div>
        </div>
        <a href="#asistente">Asistente virtual</a>
        <a href="#contacto" className="btn small">Contacto</a>
      </div>
    </header>
  )
}
