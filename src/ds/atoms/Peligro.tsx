import s from './Peligro.module.css'

/** Rombo de peligro del laboratorio: azul marino, con la exclamación en granate. */
export function Peligro({ className = '' }: { className?: string }) {
  return (
    <svg className={`${s.rombo} ${className}`} viewBox="0 0 40 40" aria-hidden="true">
      <path d="M20 2 38 20 20 38 2 20Z" />
      <path className={s.exclamacion} d="M20 11v12M20 28v.5" />
    </svg>
  )
}
