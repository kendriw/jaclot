import { useEffect, useState } from 'react'
import Jaky from '../components/Jaky'
import Modal from '../components/Modal'
import { Reveal, SplitText } from '../components/Reveal'
import { useInView, useTypewriter } from '../utils/hooks'
import { SERVICES, ABOUT, STATS, STEPS, WHY, TRUST, PROMPTS, PHONE, WA, IG } from '../utils/content'

const Ico = ({ n }) => <i className={`bi bi-${n}`} />

function Count({ to, suffix }) {
  const [ref, seen] = useInView(0.5)
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!seen) return
    let id
    const t0 = performance.now()
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / 1400)
      setN(Math.round(to * (1 - (1 - p) ** 3)))
      if (p < 1) id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [seen, to])
  return <b ref={ref}>{n}{suffix}</b>
}

function ContactForm({ service = '' }) {
  const [state, setState] = useState('idle') // idle | loading | done
  const [f, setF] = useState({ name: '', msg: service ? `Me interesa: ${service}. ` : '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const send = (e) => {
    e.preventDefault()
    setState('loading')
    setTimeout(() => {
      setState('done')
      window.open(`https://wa.me/${WA}?text=${encodeURIComponent(`Hola Jaclot, soy ${f.name}. ${f.msg}`)}`, '_blank')
    }, 1800)
  }
  return (
    <form className={`form ${state}`} onSubmit={send}>
      <input required placeholder="Tu nombre" value={f.name} onChange={set('name')} />
      <textarea required rows="4" placeholder="Cuéntanos tu idea" value={f.msg} onChange={set('msg')} />
      <button className="btn big send" disabled={state !== 'idle'}>
        {state === 'idle' && <><Ico n="whatsapp" /> Enviar por WhatsApp</>}
        {state === 'loading' && <span className="spinner" />}
        {state === 'done' && <svg viewBox="0 0 24 24" className="check big-check"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>}
      </button>
      {state === 'done' && <p className="ok">¡Listo! Te esperamos en WhatsApp.</p>}
    </form>
  )
}

function Hero({ openChat }) {
  const text = useTypewriter('¡Hola! Soy Jaky, tu compañero tecnológico. En Jaclot, tus ideas se convierten en tecnología', true, 38)
  return (
    <section id="inicio" className="hero">
      <div className="hero-jaky" style={{ transform: 'translateY(calc(var(--sy) * -0.15))' }}>
        <span className="glow" />
        <div className="code-win w1"><i /><i /><i /><b>&lt;/&gt;</b></div>
        <div className="code-win w2"><i /><i /><i /><b>E&lt;/&gt;</b></div>
        <Jaky size={400} wave className="hero-robot" />
        <div className="bubble">{text}<span className="caret" /></div>
      </div>
      <div className="hero-copy">
        <p className="script tagline">Jaclot: tu idea, nuestra tecnología ♥</p>
        <h1 className="brand">
          <span className="code-tag">&lt;/&gt;</span>
          <SplitText text="JACLOT" />
        </h1>
        <div className="pill">Diseño • Desarrollo</div>
        <p className="script sub">Soluciones digitales a tu medida ♥</p>
        <p className="lead">Creamos páginas web, sistemas e interfaces que se ven bien, funcionan rápido y crecen contigo. Cuéntanos tu idea y la convertimos en tecnología.</p>
        <div className="cta-row">
          <a href="#contacto" className="btn big">¡Contáctanos!</a>
          <button className="btn big ghost" onClick={() => openChat('Hola Jaky, ¿qué puedes hacer por mí?')}><Ico n="robot" /> Habla con Jaky</button>
        </div>
        <ul className="chips">
          {WHY.map((w) => <li key={w}><Ico n="check-circle-fill" />{w}</li>)}
        </ul>
      </div>
      <div className="scroll-hint" aria-hidden="true"><i /></div>
    </section>
  )
}

function Marquee() {
  const items = ['Diseño', 'Desarrollo', 'UI/UX', 'Páginas web', 'Programación', 'Soluciones a tu medida']
  return (
    <div className="marquee" aria-hidden="true">
      <div className="track">
        {[...items, ...items, ...items, ...items].map((t, i) => <span key={i}>{t} <Ico n="stars" /></span>)}
      </div>
    </div>
  )
}

function About({ setModal }) {
  return (
    <section id="nosotros" className="section">
      <Reveal type="left"><h2><SplitText text="Quiénes somos" /></h2></Reveal>
      <div className="about">
        <Reveal className="about-text">
          <p>En Jaclot unimos diseño y desarrollo para que tus ideas dejen de ser un borrador. Somos un equipo pequeño y cercano: te escuchamos, te explicamos todo en palabras simples y trabajamos a tu ritmo.</p>
          <p>Hacemos desde una página personal hasta un sistema completo para tu negocio, siempre con precios accesibles y un trato directo, sin intermediarios.</p>
        </Reveal>
        <div className="stats">
          {STATS.map(([n, s, l], i) => (
            <Reveal key={l} type="pop" delay={i * 120} className="stat"><Count to={n} suffix={s} /><span>{l}</span></Reveal>
          ))}
        </div>
      </div>
      <div className="grid3">
        {ABOUT.map((a, i) => (
          <Reveal key={a.title} delay={i * 140} className="svc-wrap">
            <button className="svc dark" onClick={() => setModal({ t: 'about', d: a })}>
              <span className="card-icon"><Ico n={a.icon} /></span>
              <h3>{a.title}</h3><p>{a.short}</p>
              <span className="more">Leer más <Ico n="arrow-right" /></span>
            </button>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Services({ setModal }) {
  return (
    <section id="servicios" className="section">
      <Reveal type="left"><h2><SplitText text="Nuestros servicios" /></h2></Reveal>
      <p className="section-intro">Todo lo que necesitas para tener presencia digital y sistemas que funcionen. Toca cada servicio para ver qué incluye.</p>
      <div className="grid2">
        {SERVICES.map((s, i) => (
          <Reveal key={s.id} id={s.id} type="pop" delay={i * 140} className="svc-wrap">
            <button className="svc" onClick={() => setModal({ t: 'service', d: s })}>
              <span className="card-icon"><Ico n={s.icon} /></span>
              <h3>{s.title}</h3><p>{s.short}</p>
              <span className="more">Ver detalles <Ico n="arrow-right" /></span>
            </button>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Process() {
  return (
    <section className="section">
      <Reveal type="zoom"><h2><SplitText text="Así trabajamos" /></h2></Reveal>
      <ol className="steps">
        {STEPS.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 180}>
            <span className="step-ic"><Ico n={s.icon} /><b>{i + 1}</b></span>
            <h3>{s.title}</h3><p>{s.text}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}

function Assistant({ openChat }) {
  return (
    <section id="asistente" className="section">
      <div className="asst-grid">
        <Reveal type="left" className="asst-jaky"><Jaky size={260} wow /></Reveal>
        <Reveal type="right">
          <h2><SplitText text="Conoce a Jaky, tu asistente virtual" /></h2>
          <p>Jaky responde dudas sobre nuestros servicios y te ayuda a ordenar tu idea. Es una demostración de lo que podemos crear para tu negocio: un asistente que atiende a tus clientes a cualquier hora.</p>
          <div className="chips-row">
            {PROMPTS.map((p) => <button key={p} className="chip" onClick={() => openChat(p)}>{p}</button>)}
          </div>
          <button className="btn big" onClick={() => openChat()}><Ico n="chat-dots-fill" /> Probar a Jaky</button>
        </Reveal>
      </div>
    </section>
  )
}

function Why() {
  return (
    <section id="porque" className="section why">
      <Reveal type="zoom"><h2><SplitText text="Tu proyecto en las mejores manos" /></h2></Reveal>
      <ul className="checks">
        {WHY.map((w, i) => (
          <Reveal as="li" key={w} type="left" delay={i * 180}>
            <svg viewBox="0 0 24 24" className="check"><circle cx="12" cy="12" r="11" /><path d="M7 12.5l3.2 3.2L17 9" /></svg>
            {w}
          </Reveal>
        ))}
      </ul>
      <div className="trust">
        {TRUST.map(([ic, t], i) => (
          <Reveal key={t} type="pop" delay={i * 150} className="trust-item"><span><Ico n={ic} /></span>{t}</Reveal>
        ))}
      </div>
    </section>
  )
}

function Contact({ openChat }) {
  return (
    <section id="contacto" className="section contact">
      <Reveal type="zoom"><h2><SplitText text="¡Contáctanos!" /></h2></Reveal>
      <div className="contact-grid">
        <Reveal type="left">
          <ContactForm />
          <div className="info-cards">
            <a className="info-card" href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer"><Ico n="whatsapp" /><span><b>WhatsApp</b><small>{PHONE}</small></span></a>
            <a className="info-card" href="https://instagram.com/WebTech.ec" target="_blank" rel="noreferrer"><Ico n="instagram" /><span><b>Instagram</b><small>{IG}</small></span></a>
            <button className="info-card" onClick={() => openChat()}><Ico n="robot" /><span><b>Habla con Jaky</b><small>Asistente virtual de demostración</small></span></button>
          </div>
        </Reveal>
        <Reveal type="right" className="contact-jaky"><Jaky size={300} wave /></Reveal>
      </div>
      <footer>
        <div className="socials">
          <a href={`https://wa.me/${WA}`} aria-label="WhatsApp"><Ico n="whatsapp" /></a>
          <a href="https://instagram.com/WebTech.ec" aria-label="Instagram"><Ico n="instagram" /></a>
        </div>
        © {new Date().getFullYear()} Jaclot · Soluciones digitales a tu medida
      </footer>
    </section>
  )
}

export default function Home({ openChat }) {
  const [modal, setModal] = useState(null)
  const close = () => setModal(null)
  const d = modal?.d
  return (
    <main>
      <Hero openChat={openChat} />
      <Marquee />
      <About setModal={setModal} />
      <Services setModal={setModal} />
      <Process />
      <Assistant openChat={openChat} />
      <Why />
      <Contact openChat={openChat} />
      <Modal open={!!modal} onClose={close} title={d?.title} icon={d?.icon}>
        {modal && (modal.t === 'quote' ? (
          <>
            <p>Cuéntanos qué necesitas y te respondemos por WhatsApp.</p>
            <ContactForm service={d.title} />
          </>
        ) : (
          <>
            <p>{d.long}</p>
            {d.items && <ul className="mlist">{d.items.map((it) => <li key={it}><Ico n="check-circle-fill" />{it}</li>)}</ul>}
            {modal.t === 'service' && (
              <div className="modal-actions">
                <button className="btn" onClick={() => setModal({ t: 'quote', d })}><Ico n="send" /> Cotizar este servicio</button>
                <button className="btn ghost" onClick={() => { close(); openChat(`Cuéntame más sobre ${d.title}`) }}><Ico n="robot" /> Preguntar a Jaky</button>
              </div>
            )}
          </>
        ))}
      </Modal>
    </main>
  )
}
