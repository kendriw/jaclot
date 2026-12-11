import { useEffect, useRef, useState } from 'react'
import { PROMPTS } from '../utils/content'

const API = import.meta.env.VITE_API_URL || 'http://localhost:3001'
const HELLO = { role: 'assistant', content: '¡Hola! Soy Jaky, el asistente virtual de Jaclot. Esto es una demostración: pregúntame lo que quieras o ponme a prueba.' }
const MESSAGE_LIMIT = 15
const STORAGE_KEY = 'jaclot-jaky-messages-used'

export default function Chat({ chat, setChat }) {
  const [used, setUsed] = useState(() => {
    const saved = Number(localStorage.getItem(STORAGE_KEY) || 0)
    return Math.min(MESSAGE_LIMIT, Math.max(0, saved))
  })

  const remaining = MESSAGE_LIMIT - used
  const progress = (used / MESSAGE_LIMIT) * 100

  const [msgs, setMsgs] = useState([HELLO])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [tip, setTip] = useState(false)
  const [big, setBig] = useState(false)
  const ref = useRef([HELLO])
  const end = useRef(null)

  const push = (m) => { ref.current = [...ref.current, m]; setMsgs(ref.current) }

const send = async (text) => {
  text = text.trim()

  if (!text || busy || used >= MESSAGE_LIMIT) return

  const next = used + 1
  setUsed(next)
  localStorage.setItem(STORAGE_KEY, String(next))

  push({ role: 'user', content: text })
  setInput('')
  setBusy(true)

  try {
    const r = await fetch(`${API}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: ref.current.slice(-10) }),
    })

    const d = await r.json()
    if (!r.ok) throw new Error(d.error)

    push({ role: 'assistant', content: d.reply })
  } catch (e) {
    push({
      role: 'assistant',
      content: 'No pude conectarme con el servidor de Jaky. Revisa que esté encendido y que la configuración de la API sea correcta.'
    })
  }

  setBusy(false)
}

  useEffect(() => { if (chat.seed) send(chat.seed) }, [chat.id]) // eslint-disable-line
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth' }) }, [msgs, busy, chat.open])
  useEffect(() => { const t = setTimeout(() => setTip(true), 5000); return () => clearTimeout(t) }, [])

  const toggle = () => { setTip(false); setChat((c) => ({ ...c, open: !c.open })) }

  return (
    <>
      {tip && !chat.open && <div className="fab-tip">¿Hablamos? Soy Jaky</div>}
      <button className="fab" onClick={toggle} aria-label="Abrir asistente virtual">
        <i className={`bi ${chat.open ? 'bi-x-lg' : 'bi-chat-dots-fill'}`} />
      </button>
      {chat.open && (
        <section className={`chat ${big ? 'big' : ''}`} aria-label="Chat con Jaky">
          <div className="chat-head">
            <span className="av"><i className="bi bi-robot" /></span>
            <div><b>Jaky</b><small><i className="dot-on" /> Asistente virtual · Demo</small></div>
            <button className="expand" onClick={() => setBig(!big)} aria-label={big ? 'Reducir chat' : 'Agrandar chat'}><i className={`bi ${big ? 'bi-arrows-angle-contract' : 'bi-arrows-angle-expand'}`} /></button>
            <button onClick={toggle} aria-label="Cerrar chat"><i className="bi bi-dash-lg" /></button>
          </div>

<div style={{
  padding: '12px 16px',
  borderBottom: '1px solid var(--border, #e5e7eb)',
  background: 'var(--surface, #fff)'
}}>
  <div style={{
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '8px'
  }}>
    <div>
      <strong style={{ display: 'block', fontSize: '13px' }}>
        Mensajes disponibles
      </strong>
      <small style={{ opacity: 0.7 }}>
        Demostración gratuita
      </small>
    </div>

    <strong style={{ fontSize: '20px' }}>
      {remaining} / {MESSAGE_LIMIT}
    </strong>
  </div>

  <div style={{
    height: '6px',
    background: '#e5e7eb',
    borderRadius: '20px',
    overflow: 'hidden'
  }}>
    <div style={{
      height: '100%',
      width: `${progress}%`,
      background: remaining > 0 ? '#16a34a' : '#dc2626',
      borderRadius: '20px',
      transition: 'width 0.3s ease'
    }} />
  </div>

  <small style={{ display: 'block', marginTop: '7px', opacity: 0.7 }}>
    {remaining > 0
      ? `Te quedan ${remaining} mensajes de prueba.`
      : 'Has alcanzado el límite de mensajes de prueba.'}
  </small>
</div>

<div className="msgs">
            {msgs.map((m, i) => <div key={i} className={`msg ${m.role === 'user' ? 'me' : 'bot'}`}>{m.content}</div>)}
            {busy && <div className="msg bot dots"><i /><i /><i /></div>}
            <div ref={end} />
          </div>
          {msgs.length === 1 && (
            <div className="chat-chips">
              {PROMPTS.map((p) => <button key={p} className="chip" onClick={() => send(p)}>{p}</button>)}
            </div>
          )}
          {remaining > 0 ? (
  <form className="chat-in" onSubmit={(e) => {
    e.preventDefault()
    send(input)
  }}>
    <input
      value={input}
      onChange={(e) => setInput(e.target.value)}
      placeholder="Escribe tu mensaje…"
      maxLength={400}
      disabled={busy}
    />
    <button
      disabled={busy || !input.trim()}
      aria-label="Enviar"
    >
      <i className="bi bi-send-fill" />
    </button>
  </form>
) : (
  <div style={{
    padding: '16px',
    textAlign: 'center',
    fontSize: '13px'
  }}>
    Has terminado tus 15 mensajes gratuitos de demostración.
  </div>
)}
        </section>
      )}
    </>
  )
}
