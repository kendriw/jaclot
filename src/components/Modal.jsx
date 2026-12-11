import { useEffect } from 'react'
import { createPortal } from 'react-dom'

export default function Modal({ open, onClose, title, icon, children }) {
  useEffect(() => {
    if (!open) return
    const key = (e) => e.key === 'Escape' && onClose()
    addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => { removeEventListener('keydown', key); document.body.style.overflow = '' }
  }, [open, onClose])

  if (!open) return null
  return createPortal(
    <div className="modal-bg" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <button className="modal-x" onClick={onClose} aria-label="Cerrar"><i className="bi bi-x-lg" /></button>
        <div className="modal-head">
          {icon && <span className="card-icon"><i className={`bi bi-${icon}`} /></span>}
          <h3>{title}</h3>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>,
    document.body,
  )
}
