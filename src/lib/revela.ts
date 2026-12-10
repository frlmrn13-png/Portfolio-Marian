import { useEffect, useRef } from 'react'

/**
 * Las piezas marcadas con `data-revela` aparecen al llegar a ellas al bajar:
 * se deslizan un poco y se asientan (estilos en base.css). Un retardo opcional
 * en `--d` encadena las piezas de un mismo grupo.
 *
 * Se mira en cada fotograma de desplazamiento qué piezas han llegado ya a la
 * pantalla (o la han pasado): así ninguna se queda invisible aunque se baje
 * muy deprisa o se salte con el botón de subir.
 */
export function useRevela<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const raiz = ref.current
    if (!raiz) return
    let pendiente = 0
    const revisar = () => {
      pendiente = 0
      const limite = innerHeight * 0.94
      raiz.querySelectorAll<HTMLElement>('[data-revela]:not(.vista)').forEach(el => {
        if (el.getBoundingClientRect().top < limite) el.classList.add('vista')
      })
    }
    const alMover = () => {
      if (!pendiente) pendiente = requestAnimationFrame(revisar)
    }
    revisar()
    addEventListener('scroll', alMover, { passive: true })
    addEventListener('resize', alMover)
    return () => {
      cancelAnimationFrame(pendiente)
      removeEventListener('scroll', alMover)
      removeEventListener('resize', alMover)
    }
  })
  return ref
}
