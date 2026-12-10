import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react'

/** Router mínimo sobre la History API: cuatro pestañas (y un caso por URL), sin dependencias. */

/** Abierta con doble clic (file://) no hay servidor: las rutas van detrás de #. */
export const modoArchivo = location.protocol === 'file:'

/** La versión inglesa vive bajo /en; las rutas internas de la web no llevan ese prefijo. */
export const enIngles = () => !modoArchivo && /^\/en(\/|$)/.test(location.pathname)
export const rutaActual = () =>
  modoArchivo ? location.hash.slice(1) || '/' : location.pathname.replace(/^\/en(?=\/|$)/, '') || '/'

/** Dirección pública de una ruta interna en un idioma (por defecto, en el actual). */
export const urlDe = (ruta: string, en = enIngles()) => (en ? (ruta === '/' ? '/en' : `/en${ruta}`) : ruta)

/** Dirección de un archivo de public (prototipos, PDF): sin servidor, se abre desde esa carpeta. */
export const urlPublica = (url: string) => (modoArchivo ? `public${url}` : url)

export type PageName = 'inicio' | 'sobre-mi' | 'casos' | 'contacto' | 'laboratorio'

export const paths: Record<PageName, string> = {
  inicio: '/',
  'sobre-mi': '/sobre-mi',
  casos: '/casos',
  contacto: '/contacto',
  laboratorio: '/laboratorio',
}

export function matchPage(pathname: string): PageName {
  const clean = pathname.replace(/\/+$/, '') || '/'
  if (clean.startsWith(paths.casos + '/')) return 'casos'
  if (clean.startsWith(paths.laboratorio + '/')) return 'laboratorio'
  const found = (Object.keys(paths) as PageName[]).find(name => paths[name] === clean)
  return found ?? 'inicio'
}

/** Expediente completo de un caso: /casos/<id>/expediente. */
export const expedienteHref = (id: string) => `${paths.casos}/${id}/expediente`

export function matchExpediente(pathname: string): string | undefined {
  return pathname.replace(/\/+$/, '').match(/^\/casos\/([\w-]+)\/expediente$/)?.[1]
}

/** Experimentos del laboratorio, con su informe en /laboratorio/<id> */
export const EXPERIMENTOS = ['path6', 'socio', 'desinfo'] as const
export type IdExperimento = (typeof EXPERIMENTOS)[number]
export const informeHref = (id: IdExperimento) => `${paths.laboratorio}/${id}`

/** Informe abierto: /laboratorio/<id>, o el antiguo expediente de Path 6 (/casos/path6/expediente). */
export function matchInforme(pathname: string): IdExperimento | undefined {
  const limpio = pathname.replace(/\/+$/, '')
  const id = limpio.match(/^\/laboratorio\/([\w-]+)$/)?.[1] ?? (limpio === '/casos/path6/expediente' ? 'path6' : undefined)
  return EXPERIMENTOS.find(e => e === id)
}

/** Caso abierto en /casos/<id>, si lo hay. */
export function matchCase(pathname: string): string | undefined {
  return pathname.replace(/\/+$/, '').match(/^\/casos\/([\w-]+)$/)?.[1]
}

type RouterValue = { page: PageName; path: string; navigate: (to: string, opts?: { scroll?: boolean }) => void }
const RouterContext = createContext<RouterValue | null>(null)

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(rutaActual)
  const page = matchPage(path)

  useEffect(() => {
    const onPop = () => setPath(rutaActual())
    addEventListener('popstate', onPop)
    addEventListener('hashchange', onPop)
    return () => {
      removeEventListener('popstate', onPop)
      removeEventListener('hashchange', onPop)
    }
  }, [])

  const navigate = useCallback((to: string, opts?: { scroll?: boolean }) => {
    if (modoArchivo) location.hash = to
    else if (urlDe(to) !== location.pathname) history.pushState(null, '', urlDe(to))
    if (opts?.scroll !== false) scrollTo(0, 0)
    setPath(to)
  }, [])

  return <RouterContext.Provider value={{ page, path, navigate }}>{children}</RouterContext.Provider>
}

export function useRouter() {
  const value = useContext(RouterContext)
  if (!value) throw new Error('useRouter fuera de <RouterProvider>')
  return value
}

/** Enlace interno: navega sin recargar y deja funcionar ctrl/cmd + clic. */
export function Link({
  to,
  onClick,
  keepScroll = false,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { to: string; keepScroll?: boolean }) {
  const { navigate } = useRouter()
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(to, { scroll: !keepScroll })
  }
  // oxlint-disable-next-line jsx-a11y/anchor-has-content -- el contenido llega en rest.children
  return <a href={modoArchivo ? `#${to}` : urlDe(to)} onClick={handle} {...rest} />
}
