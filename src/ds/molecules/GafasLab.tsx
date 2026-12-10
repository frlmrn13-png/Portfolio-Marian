import { startTransition, useState, type CSSProperties } from 'react'
import { laboratorio } from '../../content'
import { paths, useRouter } from '../../lib/router'
import s from './GafasLab.module.css'

/** Adelanta la descarga del laboratorio para que no haya pantalla en blanco al entrar */
const precargar = () => void import('../../views/Laboratorio')

/** Gafas de protección de laboratorio, a tinta: montura envolvente azul, protectores laterales y patillas. */
function Dibujo() {
  return (
    <svg className={s.svg} viewBox="0 0 260 120" aria-hidden="true">
      {/* Patillas, por detrás del cristal */}
      <path className={s.patilla} d="M20 52 104 80l8-2M240 52l-84 28-8-2" />
      {/* Cristal de una pieza, con el puente de la nariz */}
      <path
        className={s.cristal}
        d="M16 44c-4 26 4 48 34 54 30 6 58-2 70-16 4-6 7-8 10-8s6 2 10 8c12 14 40 22 70 16 30-6 38-28 34-54"
      />
      {/* Sombreado del cristal */}
      <path className={s.trama} d="M30 56l12-10M36 62l16-14M44 66l12-10M206 56l12-10M212 62l14-12" />
      {/* Puente y apoyos de la nariz */}
      <path className={s.linea} d="M120 82c2-20 6-32 10-34 4 2 8 14 10 34M117 84c-3 4-3 8 0 11M143 84c3 4 3 8 0 11" />
      {/* Protectores laterales */}
      <path className={s.linea} d="M14 34C6 50 8 74 18 86l4-6M246 34c8 16 6 40-4 52l-4-6" />
      {/* Montura superior, en azul */}
      <path
        className={s.montura}
        d="M14 34c26-20 91-22 116-14 25-8 90-6 116 14v10c-26-16-91-18-116-12-25-6-90-4-116 12Z"
      />
    </svg>
  )
}

/**
 * Las gafas de laboratorio, dibujadas a tinta sobre la mesa, con un trozo de
 * papel al lado. Al pasar el ratón se balancean; al pulsarlas, entras en el laboratorio.
 */
export function GafasLab({
  className = '',
  style,
  giro = -4,
  papel = 'lado',
}: {
  className?: string
  style?: CSSProperties
  giro?: number
  /** Dónde va el papel: al lado de las gafas (mesa ancha) o debajo (móvil) */
  papel?: 'lado' | 'debajo'
}) {
  const { navigate } = useRouter()

  const [cogidas, setCogidas] = useState(false)

  // Al pulsarlas se levantan un instante y luego se entra; el cambio de página va como
  // transición, así la portada sigue a la vista hasta que el laboratorio está listo
  const entrar = () => {
    if (cogidas) return
    precargar()
    const ir = () => startTransition(() => navigate(paths.laboratorio))
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return ir()
    setCogidas(true)
    window.setTimeout(ir, 260)
  }

  return (
    <button
      type="button"
      className={`${s.gafas} ${cogidas ? s.cogidas : ''} ${className}`}
      style={{ ...style, '--giro': `${giro}deg` } as CSSProperties}
      onClick={entrar}
      onPointerEnter={precargar}
      onFocus={precargar}
      aria-label={laboratorio.gafas.entrar}
    >
      <Dibujo />
      <span className={`${s.papel} ${papel === 'debajo' ? s.debajo : ''}`} aria-hidden="true">
        <span className={s.cinta} />
        <span className={s.papelTit}>{laboratorio.gafas.etiqueta}</span>
        <span className={s.papelLinea}>
          {laboratorio.gafas.posit[0]}
          <br />
          {laboratorio.gafas.posit[1]}
        </span>
      </span>
    </button>
  )
}
