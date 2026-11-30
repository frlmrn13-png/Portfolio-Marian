import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { contacto, ui } from '../../content'
import { CLAVE_FORMULARIO } from '../../lib/formulario'
import type { Pregunta, TextosEncuesta } from '../../textos/encuestaPath6'
import { Boton } from '../atoms/Boton'
import p from '../layouts/PageShell.module.css'
import c from '../../views/Contact.module.css'
import s from './Encuesta.module.css'

/** Cada respuesta es una lista: una opción, varias, o una nota por fila en las matrices. */
type Respuestas = Record<string, string[]>

const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const rango = (desde: number, hasta: number) => Array.from({ length: hasta - desde + 1 }, (_, i) => String(desde + i))

/** Lo respondido se guarda en la pestaña: recargar no borra la encuesta a medias. */
function leer(clave: string): Respuestas {
  try {
    return JSON.parse(sessionStorage.getItem(clave) ?? '{}')
  } catch {
    return {}
  }
}
function guardar(clave: string, r?: Respuestas) {
  try {
    if (r) sessionStorage.setItem(clave, JSON.stringify(r))
    else sessionStorage.removeItem(clave)
  } catch {
    // Sin almacenamiento (ventana privada), la encuesta funciona igual
  }
}

/** System Usability Scale: impares suman (nota − 1), pares (5 − nota); total × 2,5. */
const puntosSus = (notas: string[]) =>
  notas.reduce((t, n, i) => t + (i % 2 ? 5 - Number(n) : Number(n) - 1), 0) * 2.5

function enTexto(q: Pregunta, v: string[] = []) {
  if (q.tipo === 'matriz') return q.filas.map((f, i) => `${f} ${v[i] ?? '—'}`).join('\n')
  return v.filter(Boolean).join(', ').trim() || '—'
}

/**
 * Encuesta por partes sobre un prototipo. Cerrada es una tira de papel; al
 * pulsarla se despliega la ficha impresa, como la de Contacto.
 */
export function Encuesta({ t, proyecto }: { t: TextosEncuesta; proyecto: string }) {
  const id = useId()
  const clave = `encuesta-${proyecto}`
  const ref = useRef<HTMLDivElement>(null)
  const tituloRef = useRef<HTMLHeadingElement>(null)
  // El enlace directo (#encuesta) la trae ya abierta
  const [abierta, setAbierta] = useState(() => location.hash === '#encuesta')
  const [r, setR] = useState<Respuestas>(() => leer(clave))
  // −1: portada con la primera pregunta
  const [paso, setPaso] = useState(-1)
  const [errores, setErrores] = useState<Record<string, string>>({})
  const [estado, setEstado] = useState<'' | 'enviando' | 'ok' | 'error'>('')
  // Campo oculto: solo lo rellenan los robots
  const [trampa, setTrampa] = useState('')

  // El enlace directo (#encuesta) llega antes de que la página esté pintada: se
  // recoloca mientras crece, hasta que alguien la mueve o pasan unos segundos
  useEffect(() => {
    if (location.hash !== '#encuesta') return
    const ro = new ResizeObserver(() => ref.current?.scrollIntoView())
    const parar = () => ro.disconnect()
    ro.observe(document.body)
    const fin = setTimeout(parar, 3000)
    const gestos = ['wheel', 'touchstart', 'keydown', 'pointerdown']
    gestos.forEach(g => addEventListener(g, parar, { passive: true }))
    return () => {
      parar()
      clearTimeout(fin)
      gestos.forEach(g => removeEventListener(g, parar))
    }
  }, [])

  // Abierta y en pantalla, «Volver arriba» se aparta (PageShell): taparía las casillas
  useEffect(() => {
    if (!abierta || !ref.current) return
    const raiz = document.documentElement
    const io = new IntersectionObserver(([e]) => raiz.toggleAttribute('data-encuesta', e.isIntersecting), {
      rootMargin: '-70% 0px 0px',
    })
    io.observe(ref.current)
    return () => {
      io.disconnect()
      raiz.removeAttribute('data-encuesta')
    }
  }, [abierta])

  const set = (k: string, v: string[]) => {
    const nuevas = { ...r, [k]: v }
    setR(nuevas)
    guardar(clave, nuevas)
    setErrores(e => ({ ...e, [k]: '' }))
    setEstado('')
  }

  const irA = (n: number) => {
    setPaso(n)
    setErrores({})
    setEstado('')
    requestAnimationFrame(() => {
      ref.current?.scrollIntoView()
      tituloRef.current?.focus({ preventScroll: true })
    })
  }

  const sinProbar = r.probado?.[0] === String(t.probado.opciones.length - 1)
  const seccion = t.secciones[paso]
  const ultima = paso === t.secciones.length - 1

  const validar = (preguntas: Pregunta[]) => {
    const e: Record<string, string> = {}
    for (const q of preguntas) {
      const v = r[q.id] ?? []
      if (q.tipo === 'matriz' && q.obligatoria && q.filas.some((_, i) => !v[i])) e[q.id] = t.faltanFilas
      else if (q.obligatoria && !v.some(Boolean)) e[q.id] = t.falta
      else if (q.tipo === 'email' && v[0]?.trim() && !CORREO.test(v[0].trim())) e[q.id] = ui.form.emailMal
    }
    setErrores(e)
    const primero = Object.keys(e)[0]
    if (!primero) return true
    const zona = document.getElementById(`${id}-${primero}`)
    zona?.scrollIntoView({ block: 'center' })
    zona?.querySelector<HTMLElement>('input')?.focus({ preventScroll: true })
    return false
  }

  const enviar = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault()
    if (estado === 'enviando') return
    if (paso < 0) {
      if (!r.probado) setErrores({ probado: t.falta })
      else if (!sinProbar) irA(0)
      return
    }
    if (!validar(seccion.preguntas)) return
    if (!ultima) {
      irA(paso + 1)
      return
    }
    setEstado('enviando')
    try {
      const preguntas = t.secciones.flatMap(x => x.preguntas)
      const email = r.email?.[0]?.trim()
      const datos: Record<string, string> = {
        [t.probado.pregunta]: t.probado.opciones[Number(r.probado[0])],
        SUS: `${puntosSus(r.sus)} / 100`,
      }
      for (const q of preguntas) if (q.tipo !== 'email') datos[q.pregunta] = enTexto(q, r[q.id])
      // Una línea con tabuladores, para pegarla en una hoja de cálculo (cada frase de una matriz, en su columna)
      const fila = [
        new Date().toISOString(),
        datos[t.probado.pregunta],
        String(puntosSus(r.sus)).replace('.', ','),
        ...preguntas.flatMap(q =>
          q.tipo === 'matriz' ? q.filas.map((_, i) => r[q.id]?.[i] || '—') : [enTexto(q, r[q.id]).replace(/\s+/g, ' ')],
        ),
      ].join('\t')
      const resp = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: CLAVE_FORMULARIO,
          subject: `Encuesta ${proyecto}`,
          from_name: `Encuesta ${proyecto}`,
          ...datos,
          'Fila para la hoja de cálculo': fila,
          ...(email && { email, replyto: email }),
          botcheck: trampa,
        }),
      })
      const cuerpo = await resp.json()
      if (!cuerpo.success) throw new Error(cuerpo.message)
      setR({})
      guardar(clave)
      setPaso(-1)
      setEstado('ok')
      requestAnimationFrame(() => ref.current?.scrollIntoView())
    } catch {
      setEstado('error')
    }
  }

  const error = (k: string) =>
    errores[k] && (
      <p id={`${id}-${k}-error`} className={c.error}>
        {errores[k]}
      </p>
    )

  /** Casillas de una pregunta: se guarda el valor (el número de opción o la nota). */
  const casillas = (q: string, valores: string[], textos: string[], varias: boolean, clase = '', fila?: number) => {
    const v = r[q] ?? []
    const marcada = (x: string) => (fila === undefined ? v.includes(x) : v[fila] === x)
    const pulsar = (x: string) => {
      if (fila !== undefined) {
        const copia = [...v]
        copia[fila] = x
        set(q, Array.from(copia, y => y ?? ''))
      } else if (varias) set(q, v.includes(x) ? v.filter(y => y !== x) : [...v, x])
      else set(q, [x])
    }
    return (
      <div className={`${s.opciones} ${clase}`}>
        {valores.map((x, i) => (
          <label key={x} className={s.opcion}>
            <input
              type={varias ? 'checkbox' : 'radio'}
              name={`${id}-${q}-${fila ?? ''}`}
              value={x}
              checked={marcada(x)}
              onChange={() => pulsar(x)}
            />
            <span>{textos[i]}</span>
          </label>
        ))}
      </div>
    )
  }

  const extremos = ([a, b]: [string, string], desde: number, hasta: number, clase = '') => (
    <p className={`${s.extremos} ${clase}`}>
      <span>
        {desde} · {a}
      </span>
      <span>
        {hasta} · {b}
      </span>
    </p>
  )

  const pregunta = (q: Pregunta) => {
    const cabecera = (
      <>
        {q.pregunta}
        {q.obligatoria && <span aria-hidden="true"> *</span>}
      </>
    )
    const ayuda = q.ayuda && <p className={s.ayuda}>{q.ayuda}</p>
    if (q.tipo === 'texto' || q.tipo === 'email') {
      const campo = {
        id: `${id}-${q.id}-campo`,
        value: r[q.id]?.[0] ?? '',
        'aria-invalid': errores[q.id] ? true : undefined,
        'aria-describedby': errores[q.id] ? `${id}-${q.id}-error` : undefined,
      }
      return (
        <div key={q.id} id={`${id}-${q.id}`} className={`${c.campo} ${s.grupo}`}>
          <label htmlFor={campo.id}>{cabecera}</label>
          {ayuda}
          {q.tipo === 'texto' ? (
            <textarea {...campo} rows={3} className={s.texto} onChange={e => set(q.id, [e.target.value])} />
          ) : (
            <input {...campo} type="email" autoComplete="email" onChange={e => set(q.id, [e.target.value])} />
          )}
          {error(q.id)}
        </div>
      )
    }
    return (
      <fieldset
        key={q.id}
        id={`${id}-${q.id}`}
        className={s.grupo}
        aria-describedby={errores[q.id] ? `${id}-${q.id}-error` : undefined}
      >
        <legend>{cabecera}</legend>
        {ayuda}
        {(q.tipo === 'una' || q.tipo === 'varias') && casillas(q.id, q.opciones, q.opciones, q.tipo === 'varias')}
        {q.tipo === 'escala' && (
          <>
            {casillas(q.id, rango(q.desde, q.hasta), rango(q.desde, q.hasta), false, q.hasta > 5 ? s.once : s.cinco)}
            {extremos(q.extremos, q.desde, q.hasta)}
          </>
        )}
        {q.tipo === 'matriz' && (
          <>
            {extremos(q.extremos, 1, 5, s.leyenda)}
            {q.filas.map((f, i) => (
              <div key={f} className={s.fila} role="radiogroup" aria-label={f}>
                <p>{f}</p>
                {casillas(q.id, rango(1, 5), rango(1, 5), false, s.cinco, i)}
              </div>
            ))}
          </>
        )}
        {error(q.id)}
      </fieldset>
    )
  }

  return (
    <div ref={ref} id="encuesta" className={s.zona}>
      <button
        type="button"
        className={s.tira}
        aria-expanded={abierta}
        aria-controls={`${id}-ficha`}
        onClick={() => setAbierta(!abierta)}
      >
        <span>{abierta ? t.cerrar : t.abrir}</span>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 6l5 5 5-5" />
        </svg>
      </button>
      {abierta && ficha()}
    </div>
  )

  function ficha() {
    return (
      <form
        id={`${id}-ficha`}
        className={`${p.sheet} ${c.ficha} ${s.ficha}`}
        onSubmit={enviar}
        noValidate
        aria-labelledby={`${id}-titulo`}
      >
        <span className={p.tape} style={{ right: '12%', top: -14, width: 90, height: 28, rotate: '2deg' }} />
        <header className={c.fichaHead}>
          <h3 id={`${id}-titulo`} className={s.titulo}>
            {t.titulo}
          </h3>
          {seccion && <span className={`${c.fichaNum} ${s.paso}`}>{t.paso(paso + 1, t.secciones.length)}</span>}
        </header>

        {!seccion && estado !== 'ok' && (
          <>
            <p className={s.intro}>{t.intro}</p>
            <fieldset
              id={`${id}-probado`}
              className={s.grupo}
              aria-describedby={errores.probado ? `${id}-probado-error` : undefined}
            >
              <legend>{t.probado.pregunta}</legend>
              {casillas('probado', rango(0, t.probado.opciones.length - 1), t.probado.opciones, false)}
              {error('probado')}
            </fieldset>
            {sinProbar ? (
              <p className={s.intro}>{t.sinProbar}</p>
            ) : (
              <Boton type="submit" className={c.enviar}>
                {t.empezar}
              </Boton>
            )}
            <p className={s.privacidad}>{t.privacidad}</p>
          </>
        )}

        {seccion && (
          <>
            <div className={s.avance} aria-hidden="true">
              {t.secciones.map((x, i) => (
                <span key={x.titulo} className={i <= paso ? s.hecha : ''} />
              ))}
            </div>
            <h4 ref={tituloRef} tabIndex={-1} className={s.seccion}>
              {seccion.titulo}
            </h4>
            {seccion.nota && <p className={s.intro}>{seccion.nota}</p>}
            {seccion.preguntas.map(pregunta)}
            <input
              className={c.trampa}
              type="text"
              name="botcheck"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={trampa}
              onChange={e => setTrampa(e.target.value)}
            />
            <div className={s.botones}>
              <button type="button" className={s.atras} onClick={() => irA(paso - 1)}>
                {t.atras}
              </button>
              <Boton type="submit" disabled={estado === 'enviando'}>
                {estado === 'enviando' ? ui.form.enviando : ultima ? t.enviar : t.siguiente}
              </Boton>
            </div>
          </>
        )}

        {/* oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- es un aviso, no el resultado de un cálculo */}
        <p className={c.estado} role="status">
          {estado === 'ok' && t.ok}
          {estado === 'error' && (
            <>
              {ui.form.errorEnvio} <a href={`mailto:${contacto.email}`}>{contacto.email}</a>.
            </>
          )}
        </p>
      </form>
    )
  }
}
