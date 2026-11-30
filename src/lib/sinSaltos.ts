/**
 * Un prototipo dentro de un iframe puede mover la página que lo contiene: al
 * enfocar un campo, al colocar un chat (scrollIntoView), al saltar a un ancla o
 * cuando la rueda o el dedo llegan al final de su scroll. Se llama cada vez que
 * el iframe carga y deja todo ese movimiento dentro del prototipo.
 */
type Ventana = Window & typeof globalThis & { sinSaltos?: boolean }

export function sinSaltos(marco: HTMLIFrameElement) {
  let w: Ventana
  let d: Document
  try {
    w = marco.contentWindow as Ventana
    d = w.document
  } catch {
    // Abierta con doble clic (file://), el prototipo es de otro origen
    return
  }
  if (w.sinSaltos) return
  w.sinSaltos = true

  const raiz = () => d.scrollingElement as HTMLElement

  /** Los contenedores con scroll que hay desde un elemento hacia fuera, sin salir del iframe. */
  const contenedores = (el: Element) => {
    const lista: HTMLElement[] = []
    let fijo = false
    for (let e: Element | null = el; e && e !== d.body && e !== d.documentElement; e = e.parentElement) {
      const css = w.getComputedStyle(e)
      if (e !== el && /auto|scroll|hidden/.test(css.overflowY + css.overflowX)) lista.push(e as HTMLElement)
      // Lo que está fijo no se mueve con la página
      if (css.position === 'fixed') {
        fijo = true
        break
      }
    }
    if (!fijo) lista.push(raiz())
    return lista
  }

  /** Cuánto hay que desplazar para llevar [a, b] dentro de [desde, hasta]. */
  const desplazar = (donde: ScrollLogicalPosition, a: number, b: number, desde: number, hasta: number) => {
    if (donde === 'start') return a - desde
    if (donde === 'end') return b - hasta
    if (donde === 'center') return (a + b) / 2 - (desde + hasta) / 2
    if (a >= desde && b <= hasta) return 0
    if (a < desde && b > hasta) return 0
    const largo = b - a > hasta - desde
    return a < desde === !largo ? a - desde : b - hasta
  }

  w.Element.prototype.scrollIntoView = function (arg?: boolean | ScrollIntoViewOptions) {
    const o: ScrollIntoViewOptions = typeof arg === 'object' ? arg : { block: arg === false ? 'end' : 'start' }
    const r = this.getBoundingClientRect()
    const m = w.getComputedStyle(this)
    const px = (v: string) => parseFloat(v) || 0
    // Lo que ya se ha movido en los contenedores de dentro
    let dx = 0
    let dy = 0
    for (const c of contenedores(this)) {
      const esRaiz = c === raiz()
      const caja = c.getBoundingClientRect()
      const css = w.getComputedStyle(esRaiz ? d.documentElement : c)
      const arriba = (esRaiz ? 0 : caja.top + c.clientTop) + px(css.scrollPaddingTop)
      const abajo = (esRaiz ? w.innerHeight : caja.top + c.clientTop + c.clientHeight) - px(css.scrollPaddingBottom)
      const izq = esRaiz ? 0 : caja.left + c.clientLeft
      const der = izq + c.clientWidth
      const y = desplazar(o.block ?? 'start', r.top - dy - px(m.scrollMarginTop), r.bottom - dy + px(m.scrollMarginBottom), arriba, abajo)
      const x = desplazar(o.inline ?? 'nearest', r.left - dx, r.right - dx, izq, der)
      const limite = (v: number, actual: number, max: number) => Math.min(Math.max(v, -actual), Math.max(0, max - actual))
      const my = limite(y, c.scrollTop, c.scrollHeight - c.clientHeight)
      const mx = limite(x, c.scrollLeft, c.scrollWidth - c.clientWidth)
      if (my || mx) c.scrollBy({ top: my, left: mx, behavior: o.behavior })
      dy += my
      dx += mx
    }
  }

  const enfocar = w.HTMLElement.prototype.focus
  w.HTMLElement.prototype.focus = function (o?: FocusOptions) {
    enfocar.call(this, { ...o, preventScroll: true })
    if (!o?.preventScroll) this.scrollIntoView({ block: 'nearest' })
  }

  // Anclas propias del prototipo (las rutas «#/algo» no son de ningún elemento)
  w.addEventListener('click', ev => {
    const a = (ev.target as Element).closest?.('a[href^="#"]')
    const destino = a && d.getElementById(decodeURIComponent(a.getAttribute('href')!.slice(1)))
    if (ev.defaultPrevented || !destino) return
    ev.preventDefault()
    destino.scrollIntoView()
    w.history.replaceState(null, '', a.getAttribute('href'))
  })

  /** Los que de verdad se pueden desplazar en vertical bajo el puntero. */
  const deslizables = (ev: Event) =>
    contenedoresDe(ev).filter(
      c =>
        c.scrollHeight > c.clientHeight + 1 &&
        (c === raiz()
          ? !/hidden|clip/.test(w.getComputedStyle(d.documentElement).overflowY)
          : /auto|scroll/.test(w.getComputedStyle(c).overflowY)),
    )
  const contenedoresDe = (ev: Event) => {
    const el = ev.target as Element
    if (el.nodeType !== 1) return [raiz()]
    // Sobre una pieza fija, el gesto también mueve la página del prototipo
    return [...new Set([el as HTMLElement, ...contenedores(el), raiz()])]
  }
  const queda = (c: HTMLElement, dy: number) =>
    dy < 0 ? c.scrollTop > 1 : c.scrollTop < c.scrollHeight - c.clientHeight - 1

  /** El gesto se queda en el contenedor de más fuera: al llegar a su final no sigue en la página. */
  const retener = (zonas: HTMLElement[]) => {
    const c = zonas.at(-1)
    if (c) (c === raiz() ? d.documentElement : c).style.overscrollBehaviorY = 'contain'
  }

  // La página del prototipo, desde el principio: después, el gesto ya ha empezado
  d.documentElement.style.overscrollBehaviorY = 'contain'
  w.addEventListener('pointerover', ev => retener(deslizables(ev)), { passive: true })

  // Rueda: si al prototipo no le queda nada que mover, la página tampoco se mueve
  w.addEventListener(
    'wheel',
    ev => {
      if (ev.ctrlKey || ev.defaultPrevented || !ev.deltaY || Math.abs(ev.deltaX) > Math.abs(ev.deltaY)) return
      const zonas = deslizables(ev)
      retener(zonas)
      if (!zonas.some(c => queda(c, ev.deltaY))) ev.preventDefault()
    },
    { passive: false },
  )

  // Dedo: igual, pero donde no hay nada que desplazar la página se mueve como
  // siempre; en el móvil el prototipo ocupa casi todo el ancho
  let inicio = 0
  let zonas: HTMLElement[] = []
  let decidido = false
  w.addEventListener(
    'touchstart',
    ev => {
      inicio = ev.touches[0].clientY
      zonas = deslizables(ev)
      retener(zonas)
      decidido = false
    },
    { passive: true },
  )
  w.addEventListener(
    'touchmove',
    ev => {
      const dy = inicio - ev.touches[0].clientY
      if (decidido || ev.touches.length > 1 || !zonas.length || !dy) return
      decidido = true
      if (ev.cancelable && !zonas.some(c => queda(c, dy))) ev.preventDefault()
    },
    { passive: false },
  )
}
