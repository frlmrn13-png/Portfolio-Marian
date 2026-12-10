import { useEffect, useId, useState, type CSSProperties } from 'react'
import path6 from '../assets/casos/path6/pant-web-inicio.webp'
import socio from '../assets/laboratorio/obs-socio.webp'
import desinfo from '../assets/laboratorio/obs-desinfo.webp'
import { expedientes, laboratorio, pages, ui, type Experimento } from '../content'
import { Boton } from '../ds/atoms/Boton'
import { Peligro as Rombo } from '../ds/atoms/Peligro'
import { BotonArriba } from '../ds/layouts/BotonArriba'
import { Header } from '../ds/organisms/Header'
import { Threads, cubicPath, type ThreadDef } from '../ds/organisms/Threads'
import { informeHref, Link, paths, urlPublica } from '../lib/router'
import { Icono } from '../ds/atoms/Icono'
import p from '../ds/layouts/PageShell.module.css'
import s from './Laboratorio.module.css'

const capturas: Record<Experimento['id'], string> = { path6, socio, desinfo }

/* El hilo baja por el margen izquierdo, de la hoja del título a la balda */
const HILOS: ThreadDef[] = [
  {
    id: 'l0',
    from: 'l0',
    to: 'l1',
    draw: [0.3, 0.7],
    path: (pa, pb, u, t) => {
      const x = Math.max(Math.min(pa.x, pb.x) - 56 * u * t, -6)
      return cubicPath(pa, { x, y: pa.y + 60 * u }, { x, y: pb.y - 90 * u }, pb)
    },
  },
]

/** El rombo de peligro, con el tamaño de cada sitio del laboratorio */
const Peligro = () => <Rombo className={s.rombo} />

/** La ficha de un experimento: su captura sujeta con una pinza y sus datos. */
function Contenido({ e }: { e: Experimento }) {
  const t = laboratorio
  return (
    <div className={s.contenido}>
      <figure className={s.placa}>
        <span className={s.clip} aria-hidden="true" />
        <img src={capturas[e.id]} alt={e.alt} loading="lazy" decoding="async" />
      </figure>
      <div className={s.ficha}>
        <p className={s.tipo}>{e.tipo}</p>
        <h2 className={s.nombre}>{e.nombre}</h2>
        <p className={s.texto}>{e.texto}</p>
        <ul className={s.etiquetas}>
          {e.etiquetas.map(k => (
            <li key={k}>
              <span>{k}</span>
            </li>
          ))}
        </ul>
        <dl className={s.datos}>
          <div>
            <dt>{t.estado}</dt>
            <dd>
              <span className={s.piloto} aria-hidden="true" />
              {e.estado}
            </dd>
          </div>
          <div className={s.aviso}>
            <Peligro />
            <dd>{e.aviso}</dd>
          </div>
        </dl>
        <div className={s.acciones}>
          <Boton to={informeHref(e.id)} icono="siguiente">
            {t.abrir}
          </Boton>
          <a className={s.enVivo} href={e.url ?? urlPublica(expedientes.path6.prototipo)} target="_blank" rel="noopener noreferrer">
            {t.visitar}
            <Icono nombre="externo" />
          </a>
        </div>
      </div>
    </div>
  )
}

/**
 * Archivadores de palanca de pie en una balda, uno por experimento: el
 * elegido sale un poco y su contenido se abre debajo. Patrón de pestañas
 * accesible: flechas para moverse y una sola en el orden de tabulación.
 */
function Archivadores() {
  const t = laboratorio
  const [activo, setActivo] = useState(0)
  const uid = useId()
  const n = t.experimentos.length
  return (
    <div className={s.estanteria}>
      <div className={s.fila} role="tablist" aria-label={t.etiquetaCajon}>
        {t.experimentos.map((e, i) => {
          const on = i === activo
          return (
            <button
              key={e.id}
              type="button"
              role="tab"
              id={`${uid}-t${i}`}
              aria-selected={on}
              aria-controls={`${uid}-p${i}`}
              aria-label={`${e.codigo}: ${e.nombre}`}
              tabIndex={on ? 0 : -1}
              className={`${s.lomo} ${on ? s.fuera : ''}`}
              style={{ '--giro': `${[-1.2, 0.6, -0.4][i % 3]}deg` } as CSSProperties}
              onClick={() => setActivo(i)}
              onKeyDown={ev => {
                const d = ev.key === 'ArrowRight' || ev.key === 'ArrowDown' ? 1 : ev.key === 'ArrowLeft' || ev.key === 'ArrowUp' ? -1 : 0
                if (!d) return
                ev.preventDefault()
                const sig = (activo + d + n) % n
                setActivo(sig)
                document.getElementById(`${uid}-t${sig}`)?.focus()
              }}
            >
              <span className={s.banda}>{e.codigo}</span>
              <span className={s.etiquetaLomo}>
                <span className={s.manuscrito}>{e.corto}</span>
              </span>
              <span className={s.agujero} />
              <span className={s.pegatina}>
                <Peligro />
              </span>
              <span className={s.pie}>{String(i + 1).padStart(2, '0')}</span>
            </button>
          )
        })}
      </div>
      <div className={s.tabla} aria-hidden="true">
        <span className={`${s.ancla} ${s.anclaBalda}`} data-anchor="l1" />
        <span className={s.cinta}>{t.cinta.repeat(4)}</span>
        <span className={s.cuidado}>
          <Peligro />
          {t.cuidado}
        </span>
      </div>
      {t.experimentos.map((e, i) => (
        <div
          key={e.id}
          role="tabpanel"
          id={`${uid}-p${i}`}
          aria-labelledby={`${uid}-t${i}`}
          hidden={i !== activo}
          className={s.abierto}
        >
          <span className={s.clipHoja} aria-hidden="true" />
          <Contenido e={e} />
        </div>
      ))}
    </div>
  )
}

/**
 * Laboratorio: proyectos propios y experimentos en archivadores de palanca, sobre
 * una mesa más blanca que la de la portada, con el mismo hilo rojo y
 * detalles en azul marino.
 */
export function Laboratorio() {
  const t = laboratorio
  // Si llegas poniéndote las gafas, el tinte del cristal se va mientras entras
  const [listo, setListo] = useState(false)
  useEffect(() => {
    const id = requestAnimationFrame(() => setListo(true))
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    <div className={`${s.banco} ${listo ? s.listo : ''}`}>
      <Header variant="flow" />
      <p className={`${p.numero} ${s.numero}`} aria-label={ui.pagina(pages.laboratorio.numero)}>
        {pages.laboratorio.numero}
      </p>
      <main className={s.main}>
        {/* Salida del laboratorio, como el «Volver» de los informes */}
        <nav className={s.migas} aria-label={ui.expediente.migas}>
          <Link to={paths.inicio} className={s.volver}>
            <Icono nombre="anterior" />
            {t.salir}
          </Link>
        </nav>
        <div className={s.mesa}>
          <header className={s.portada}>
            <span className={`${p.tape} ${s.cintaHoja}`} />
            <p className={s.rotulo}>
              <Peligro />
              {t.aviso}
            </p>
            <h1 className={`${p.title} ${s.titulo}`}>{t.titulo}</h1>
            <p className={`${p.lead} ${s.sub}`}>{t.sub}</p>
            <span className={s.ancla} data-anchor="l0" />
          </header>

          <p className={`${p.note} ${s.nota}`}>
            {t.nota.map(l => (
              <span key={l}>{l}</span>
            ))}
          </p>

          <Archivadores />

          <Threads defs={HILOS} pins={['l0', 'l1']} unit={1} />
        </div>
      </main>
      <BotonArriba />
    </div>
  )
}
