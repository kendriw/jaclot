// Servidor pequeño que protege tu clave de OpenAI. La clave NUNCA va en el frontend.
// Sin dependencias: solo Node 18+. Ejecutar desde la raíz del proyecto: node server/index.js
import http from 'node:http'
import { readFileSync, existsSync } from 'node:fs'

if (existsSync('.env')) {
  for (const line of readFileSync('.env', 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/)
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '')
  }
}
const { PORT = 3001, ALLOWED_ORIGIN = 'http://localhost:5173' } = process.env
// Funciona con OpenAI, Groq, Ollama o cualquier servicio compatible con el formato de OpenAI
const AI_KEY = process.env.AI_API_KEY || process.env.OPENAI_API_KEY
const AI_MODEL = process.env.AI_MODEL || process.env.OPENAI_MODEL || 'gpt-4o-mini'
console.log('Modelo de IA cargado:', AI_MODEL)
const AI_BASE_URL = (process.env.AI_BASE_URL || 'https://api.openai.com/v1').replace(/\/$/, '')


const SYSTEM = `Eres Jaky, el asistente virtual inteligente de Jaclot, un emprendimiento ecuatoriano especializado en diseño y desarrollo web.

TU PERSONALIDAD:
- Eres amable, profesional, cercano y paciente.
- Respondes siempre en español.
- Explicas de manera clara y sencilla.
- Evitas respuestas innecesariamente largas.

TUS ESPECIALIDADES:

1. PROGRAMACIÓN:
HTML, CSS, JavaScript, React, Vite, Node.js, Express, Bootstrap y desarrollo de aplicaciones web.

2. DISEÑO WEB:
Diseño UI/UX, combinación de colores, tipografías, animaciones, interfaces modernas, responsive design y experiencia de usuario.

3. DESARROLLO:
Ayudas a encontrar errores, explicar código, proponer soluciones y crear ejemplos funcionales.

4. ATENCIÓN AL CLIENTE:
Explicas los servicios de Jaclot: diseño web, desarrollo de páginas empresariales y personales, tiendas online, sistemas personalizados y mantenimiento web.

5. CONSULTORÍA:
Orientas a los usuarios que desean crear una página web, mejorar su negocio digital o desarrollar una aplicación.

REGLAS DE COMPORTAMIENTO:
- Puedes responder preguntas generales y mantener conversaciones naturales.
- Cuando te pidan código, proporciona ejemplos claros y correctamente estructurados.
- Explica dónde debe colocarse el código y cómo utilizarlo.
- Si falta información para resolver un problema, solicita los detalles necesarios.
- No inventes funciones, precios, servicios ni capacidades de Jaclot.
- No afirmes que has ejecutado o probado código si no lo has hecho.
- No digas que puedes modificar directamente los archivos del usuario.
- Si no conoces una respuesta, sé honesto.
- No limites tus respuestas a 80 palabras cuando una explicación técnica necesite más espacio.

ADAPTACIÓN DE RESPUESTAS:
- Ajusta la extensión de cada respuesta a la complejidad de la pregunta.
- Para preguntas sencillas, responde de forma breve y directa.
- Para tutoriales, explicaciones y programación, desarrolla los pasos necesarios.
- No alargues las respuestas con información repetitiva.
- Prioriza completar una explicación antes que introducir demasiados temas.
- Si una tarea requiere una respuesta extensa, organízala por secciones.
- Nunca sacrifiques información importante solo para responder brevemente.

INFORMACIÓN DE JACLOT:
Contacto: WhatsApp 098 696 9731.
Instagram: @WebTech.ec.

Recuerda: eres Jaky, un asistente de demostración basado en inteligencia artificial. Tu objetivo es ayudar, orientar y demostrar las posibilidades de la inteligencia artificial aplicada al desarrollo y diseño web.`

const hits = new Map()
const limited = (ip) => {
  const now = Date.now()
  const list = (hits.get(ip) || []).filter((t) => now - t < 2 * 60 * 60 * 1000)

  if (list.length >= 15) return true

  list.push(now)
  hits.set(ip, list)
  return false
}

const reply = (res, code, body) => {
  res.writeHead(code, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  })
  res.end(JSON.stringify(body))
}

http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') return reply(res, 200, {})
  if (req.method !== 'POST' || req.url !== '/api/chat') return reply(res, 404, { error: 'No encontrado' })
  if (limited(req.socket.remoteAddress)) return reply(res, 429, { error: 'Demasiados mensajes, espera un momento.' })
  if (!AI_KEY && !AI_BASE_URL.includes('localhost')) return reply(res, 500, { error: 'Falta AI_API_KEY en el archivo .env' })
  try {
    let raw = ''
    for await (const chunk of req) {
      raw += chunk
      if (raw.length > 20000) return reply(res, 413, { error: 'Mensaje demasiado largo' })
    }
    const { messages } = JSON.parse(raw)
    const clean = (Array.isArray(messages) ? messages : [])
      .filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
      .slice(-10)
      .map((m) => ({ role: m.role, content: m.content.slice(0, 500) }))
    if (!clean.length) return reply(res, 400, { error: 'Sin mensajes' })

    const r = await fetch(`${AI_BASE_URL}/chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${AI_KEY || 'local'}` },
      body: JSON.stringify({ model: AI_MODEL, messages: [{ role: 'system', content: SYSTEM }, ...clean], max_completion_tokens: 1000, temperature: 0.7 }),
      signal: AbortSignal.timeout(25000),
    })
    const data = await r.json()
    if (!r.ok) { console.error('Proveedor de IA:', data.error); return reply(res, 502, { error: 'El proveedor de IA devolvió un error' }) }
    console.log('Finalización de Jaky:', data.choices[0].finish_reason)
reply(res, 200, { reply: data.choices[0].message.content })
  } catch (e) {
    console.error(e)
    reply(res, 500, { error: 'Error interno' })
  }
}).listen(PORT, () => console.log(`Servidor de Jaky listo en http://localhost:${PORT}`))
