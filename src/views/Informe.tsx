import type { CSSProperties, ReactNode } from 'react'
import { expedientes, informes, laboratorio, pages, ui } from '../content'
import { Boton } from '../ds/atoms/Boton'
import { Icono } from '../ds/atoms/Icono'
import { Peligro } from '../ds/atoms/Peligro'
import { BotonArriba } from '../ds/layouts/BotonArriba'
import { Lamina, LaminaPestanas } from '../ds/organisms/Diagramas'
import { Encuesta } from '../ds/organisms/Encuesta'
import { Header } from '../ds/organisms/Header'
import { Threads, cubicPath, type ThreadDef } from '../ds/organisms/Threads'
import { useRevela } from '../lib/revela'
import { EXPERIMENTOS, informeHref, Link, paths, urlPublica, type IdExperimento } from '../lib/router'
import type { Diagrama, Expediente } from '../textos/es'
import type { Informe as DatosInforme, InformeObs } from '../textos/informesEs'
import p from '../ds/layouts/PageShell.module.css'
import l from './Laboratorio.module.css'
import s from './Informe.module.css'

/** Capturas de cada experimento (las mismas carpetas que los casos) */
const pantallas = import.meta.glob<string>('../assets/casos/*/pant-*.webp', { eager: true, import: 'default' })
const pantalla = (id: string, k: string) => pantallas[`../assets/casos/${id}/pant-${k}.webp`]

/** Portada de cada informe: una captura de escritorio y otra de móvil */
const PORTADA: Record<IdExperimento, { escritorio: string; movil: string }> = {
  path6: { escritorio: 'web-inicio', movil: 'inicio' },
  socio: { escritorio: 'mundo', movil: 'movil' },
  desinfo: { escritorio: 'mundo', movil: 'movil' },
}

/** Path 6 cuenta su informe con el contenido de su expediente, en el formato del laboratorio */
function desdeExpediente(e: Expediente): DatosInforme {
  const sol = e.solucion
  const grupos: DatosInforme['solucion']['grupos'] = [{ titulo: sol.pasosTitulo, formato: 'movil', pasos: sol.pasos }]
  if (sol.manual) grupos.push({ titulo: sol.manual.titulo, nota: sol.manual.nota, formato: 'movil', pasos: sol.manual.pasos })
  if (sol.cliente) grupos.push({ titulo: sol.cliente.titulo, nota: sol.cliente.nota, formato: 'movil', pasos: sol.cliente.pasos })
  if (sol.web) grupos.push({ titulo: sol.web.titulo, formato: 'escritorio', pasos: sol.web.pasos })
  return {
    categoria: e.categoria,
    lead: e.lead,
    ficha: e.ficha,
    url: urlPublica(e.prototipo),
    resumen: e.resumen,
    resultado: e.resultado,
    reto: { titulo: e.reto.titulo, texto: e.reto.texto, objetivo: e.reto.objetivo },
    investigacion: { titulo: e.investigacion.titulo, nota: e.investigacion.nota, metodos: e.investigacion.metodos, hallazgos: e.investigacion.hallazgos },
    solucion: { titulo: sol.titulo, nota: sol.nota, aviso: sol.aviso, grupos },
    decisiones: e.cambios,
    ia: e.ia,
    resultados: { conclusiones: e.resuelve ?? e.probado },
    alt: e.alt,
  }
}

/** Junta en una lámina con pestañas los diagramas seguidos del mismo grupo (los sitemaps por perfil) */
function laminas(ds: Diagrama[]) {
  const out: { titulo: string; ds: Diagrama[] }[] = []
  for (const d of ds) {
    const g = d.tipo === 'arbol' ? d.grupo : undefined
    const ultima = out[out.length - 1]
    if (g && ultima && ultima.titulo === g) ultima.ds.push(d)
    else out.push({ titulo: g ?? d.titulo, ds: [d] })
  }
  return out
}

/* El hilo rojo baja por el margen izquierdo, de la hoja de cabecera a cada apartado */
const ANCLAS = ['i0', 'i1', 'i2', 'i3', 'i4']
const HILOS: ThreadDef[] = ANCLAS.slice(1).map((to, i) => ({
  id: `h${i}`,
  from: ANCLAS[i],
  to,
  draw: [0.2 + i * 0.12, 0.6],
  path: (a, b, u, t) => {
    // Sin salirse de la pantalla en el móvil
    const x = Math.max(Math.min(a.x, b.x) - 40 * u * t, -10)
    return cubicPath(a, { x, y: a.y + 80 * u }, { x, y: b.y - 80 * u }, b)
  },
}))

/** Cabecera de cada apartado: número en etiqueta de rotuladora, título y un rótulo de protocolo */
function Apartado({ n, id, titulo, children }: { n: number; id: string; titulo: string; children: ReactNode }) {
  return (
    <section className={s.apartado} aria-labelledby={id}>
      <span className={s.ancla} data-anchor={ANCLAS[n]} aria-hidden="true" />
      <h2 id={id} className={s.titulo} data-revela>
        <span className={s.numero}>{String(n).padStart(2, '0')}</span>
        {titulo}
      </h2>
      {children}
    </section>
  )
}

/** Una captura como figura del informe: placa sujeta con pinza, número de figura y pie */
function Figura({ src, alt, n, titulo, texto, movil }: { src: string; alt: string; n: number; titulo: string; texto: string; movil: boolean }) {
  return (
    <figure className={`${s.figura} ${movil ? s.figuraMovil : ''}`} data-revela style={{ '--d': `${((n - 1) % 3) * 90}ms` } as CSSProperties}>
      <div className={s.placa}>
        <span className={s.pinza} aria-hidden="true" />
        <img src={src} alt={alt} loading="lazy" decoding="async" />
      </div>
      <figcaption>
        <span className={s.fig}>
          {laboratorio.informe.figura} {n}
        </span>
        <strong>{titulo}</strong>
        {texto}
      </figcaption>
    </figure>
  )
}

/** Decisiones de diseño como un registro de cambios: lo de antes, tachado; lo de después, en marino */
function Decisiones({ d }: { d: DatosInforme['decisiones'] }) {
  const t = ui.expediente
  return (
    <div className={s.bloque} data-revela>
      <h3 className={s.subtitulo}>{d.titulo}</h3>
      <p className={s.nota}>{d.nota.replace(/ Pasa las pestañas\.| Flip through the tabs\./, '')}</p>
      <ol className={s.cambios}>
        {d.items.map(it => (
          <li key={it.tab}>
            <span className={s.dymo}>{it.tab}</span>
            <p className={s.antes}>
              <span className={s.etq}>{t.antes}</span>
              <s>{it.antes}</s>
            </p>
            <p className={s.despues}>
              <span className={s.etq}>{t.despues}</span>
              {it.despues}
            </p>
          </li>
        ))}
      </ol>
    </div>
  )
}

/** Paleta y tipografía del sistema de diseño (Path 6) */
function Estilo({ e }: { e: NonNullable<Expediente['estilo']> }) {
  return (
    <div className={s.bloque} data-revela>
      <h3 className={s.subtitulo}>{e.titulo}</h3>
      <p className={s.nota}>{e.nota}</p>
      <ul className={s.muestras} aria-label={ui.expediente.colores}>
        {e.colores.map(c => (
          <li key={c.hex}>
            <span className={s.tubo} style={{ '--c': c.hex } as CSSProperties} aria-hidden="true" />
            <span className={s.muestraNombre}>{c.nombre}</span>
            <span className={s.hex}>{c.hex}</span>
          </li>
        ))}
      </ul>
      <p className={s.tipografia}>
        <strong>{e.tipografia}</strong> · {e.tipografiaNota}
      </p>
    </div>
  )
}

/**
 * Informe de un experimento del laboratorio. La misma estructura que los
 * expedientes de los proyectos (cabecera, en resumen, contexto y reto,
 * investigación, solución, resultados), con el diseño del laboratorio:
 * mesa blanca, hojas de registro, figuras con pinza, rombos de peligro en
 * azul marino y el hilo rojo.
 */
export function Informe({ id }: { id: IdExperimento }) {
  const lab = laboratorio
  const t = lab.informe
  const te = ui.expediente
  const exp = id === 'path6' ? expedientes.path6 : undefined
  const d: DatosInforme = exp ? desdeExpediente(exp) : informes[id as InformeObs]
  const meta = lab.experimentos.find(e => e.id === id)!
  const img = (k: string) => pantalla(id, k)
  const alt = (k: string) => d.alt[k] ?? ''
  const conCaptura = PORTADA[id]

  // Experimentos vecinos, en el orden de los archivadores
  const pos = EXPERIMENTOS.indexOf(id)
  const vecino = (paso: number) => lab.experimentos.find(e => e.id === EXPERIMENTOS[(pos + paso + EXPERIMENTOS.length) % EXPERIMENTOS.length])!
  const ant = vecino(-1)
  const sig = vecino(1)

  let fig = 0
  const raiz = useRevela<HTMLElement>()

  return (
    <div className={`${l.banco} ${l.listo} ${l.recta}`}>
      <Header variant="flow" />
      <p className={`${p.numero} ${l.numero}`} aria-label={ui.pagina(pages.laboratorio.numero)}>
        {pages.laboratorio.numero}
      </p>
      <main ref={raiz} className={`${l.main} ${s.informe}`}>
        <nav className={s.migas} aria-label={te.migas}>
          <Link to={paths.laboratorio} className={s.volver}>
            <Icono nombre="anterior" />
            {lab.volver}
          </Link>
        </nav>

        {/* ——— Cabecera: la hoja de registro del experimento ——— */}
        <header className={s.cabecera}>
          <div className={s.hoja}>
            <span className={s.ancla} data-anchor="i0" aria-hidden="true" />
            <div className={s.banda}>
              <span className={s.codigo}>{meta.codigo}</span>
              <span>{t.rotulo}</span>
            </div>
            <p className={s.aviso}>
              <Peligro className={s.rombo} />
              {meta.aviso}
            </p>
            <h1 className={s.h1}>{meta.nombre}</h1>
            <p className={s.categoria}>{d.categoria}</p>
            <p className={s.lead}>{d.lead}</p>
            <p className={s.registroTit}>{t.ficha}</p>
            <dl className={s.registro}>
              {d.ficha.map(f => (
                <div key={f.k}>
                  <dt>{f.k}</dt>
                  <dd>{f.v}</dd>
                </div>
              ))}
            </dl>
            <div className={s.estado}>
              <span className={s.piloto} aria-hidden="true" />
              {meta.estado}
            </div>
            <Boton href={d.url} icono="externo" className={s.probar}>
              {t.probar}
            </Boton>
          </div>
          <div className={s.portada} aria-hidden="true">
            <div className={`${s.placa} ${s.placaGrande}`}>
              <span className={s.pinza} />
              <img src={img(conCaptura.escritorio)} alt="" decoding="async" />
            </div>
            <div className={`${s.placa} ${s.placaMovil}`}>
              <img src={img(conCaptura.movil)} alt="" decoding="async" />
            </div>
          </div>
        </header>

        {/* ——— En resumen ——— */}
        <section className={s.resumen} aria-labelledby="en-resumen" data-revela>
          <h2 id="en-resumen" className={s.resumenTit}>
            <Peligro className={s.rombo} />
            {te.enResumen}
          </h2>
          <dl>
            {(
              [
                [te.problemaEtq, d.resumen.problema],
                [te.papelEtq, d.resumen.papel],
                [te.decisionEtq, d.resumen.decision],
                [te.resultadoEtq, d.resultado],
              ] as const
            ).map(([k, v], i) => (
              <div key={k}>
                <dt>
                  <span className={s.muestra}>{`M-${i + 1}`}</span>
                  {k}
                </dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ——— 01 Contexto y reto ——— */}
        <Apartado n={1} id="reto" titulo={d.reto.titulo}>
          <div className={s.dosCol}>
            <div className={s.prosa}>
              {d.reto.texto.map(x => (
                <p key={x}>{x}</p>
              ))}
            </div>
            <aside className={s.objetivo} data-revela style={{ '--d': `${120}ms` } as CSSProperties}>
              <span className={s.etiquetaObjetivo}>{te.objetivoEtq}</span>
              <p>{d.reto.objetivo}</p>
            </aside>
          </div>
        </Apartado>

        {/* ——— 02 Investigación ——— */}
        <Apartado n={2} id="investigacion" titulo={d.investigacion.titulo}>
          <p className={s.nota}>{d.investigacion.nota}</p>
          <ul className={s.dymos} aria-label={te.metodos}>
            {d.investigacion.metodos.map(m => (
              <li key={m}>
                <span className={s.dymo}>{m}</span>
              </li>
            ))}
          </ul>
          <h3 className={s.subtitulo}>{t.observaciones}</h3>
          <ol className={s.observaciones}>
            {d.investigacion.hallazgos.map((h, i) => (
              <li key={h} data-revela style={{ '--d': `${(i % 2) * 90}ms` } as CSSProperties}>
                <span className={s.obsNum}>{`O-${String(i + 1).padStart(2, '0')}`}</span>
                <p>{h}</p>
              </li>
            ))}
          </ol>
          {exp && (
            <div className={s.laminas}>
              {laminas(exp.investigacion.diagramas).map((g, i) =>
                g.ds.length > 1 ? (
                  <LaminaPestanas key={g.titulo} titulo={g.titulo} ds={g.ds} giro={i % 2 ? 0.3 : -0.3} />
                ) : (
                  <Lamina key={g.titulo} d={g.ds[0]} giro={i % 2 ? 0.3 : -0.3} />
                ),
              )}
            </div>
          )}
        </Apartado>

        {/* ——— 03 La solución ——— */}
        <Apartado n={3} id="solucion" titulo={d.solucion.titulo}>
          <p className={s.nota}>{d.solucion.nota}</p>
          {d.solucion.aviso && (
            <p className={s.precaucion}>
              <Peligro className={s.rombo} />
              {d.solucion.aviso}
            </p>
          )}
          {d.solucion.grupos.map(g => (
            <div key={g.titulo} className={s.bloque}>
              <h3 className={s.subtitulo}>{g.titulo}</h3>
              {g.nota && <p className={s.nota}>{g.nota}</p>}
              <div className={`${s.figuras} ${g.formato === 'movil' ? s.figurasMovil : ''}`}>
                {g.pasos.map(st => (
                  <Figura key={st.img} src={img(st.img)} alt={alt(st.img)} n={++fig} titulo={st.titulo} texto={st.texto} movil={g.formato === 'movil'} />
                ))}
              </div>
            </div>
          ))}

          <div className={s.enVivo} data-revela>
            <p>{exp ? exp.solucion.probarNota : meta.texto}</p>
            <Boton href={d.url} icono="externo">
              {t.probar}
            </Boton>
          </div>

          {exp?.solucion.encuesta && (
            <div className={s.bloque} data-revela>
              <Encuesta t={exp.solucion.encuesta} proyecto="path6" />
            </div>
          )}

          <Decisiones d={d.decisiones} />
          {exp?.estilo && <Estilo e={exp.estilo} />}

          <div className={s.bloque} data-revela>
            <h3 className={s.subtitulo}>{te.ia}</h3>
            <p className={s.nota}>{d.ia.intro}</p>
            <ul className={s.dymos}>
              {d.ia.etiquetas.map(m => (
                <li key={m}>
                  <span className={s.dymo}>{m}</span>
                </li>
              ))}
            </ul>
            <ol className={s.protocolo}>
              {d.ia.pasos.map(st => (
                <li key={st.titulo}>
                  <strong>{st.titulo}</strong>
                  <p>{st.texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </Apartado>

        {/* ——— 04 Resultados ——— */}
        <Apartado n={4} id="resultados" titulo={te.resultados}>
          <p className={s.resultado} data-revela>
            {d.resultado}
          </p>
          <div className={s.dosCol}>
            <div>
              <h3 className={s.subtitulo}>{t.conclusiones}</h3>
              <ul className={s.conclusiones} data-revela>
                {d.resultados.conclusiones.map(c => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            {d.resultados.limites && (
              <div className={s.limites} data-revela style={{ '--d': `${120}ms` } as CSSProperties}>
                <h3 className={s.subtitulo}>
                  <Peligro className={s.rombo} />
                  {t.limites}
                </h3>
                <ul>
                  {d.resultados.limites.map(c => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Apartado>

        <nav className={s.final} aria-label={t.navegacion} data-revela>
          <Link to={informeHref(ant.id)} className={s.vecino}>
            <span className={s.etq}>{t.anterior}</span>
            <span className={s.vecinoCodigo}>{ant.codigo}</span>
            <span className={s.vecinoNombre}>{ant.nombre}</span>
          </Link>
          <Link to={paths.laboratorio} className={s.todos}>
            {lab.todos}
          </Link>
          <Link to={informeHref(sig.id)} className={`${s.vecino} ${s.vecinoSig}`}>
            <span className={s.etq}>{t.siguiente}</span>
            <span className={s.vecinoCodigo}>{sig.codigo}</span>
            <span className={s.vecinoNombre}>{sig.nombre}</span>
          </Link>
        </nav>

        <Threads defs={HILOS} pins={ANCLAS} unit={1} />
      </main>
      <BotonArriba />
    </div>
  )
}
