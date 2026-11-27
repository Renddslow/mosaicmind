const join = (...parts: (string | undefined | false)[]) => parts.filter(Boolean).join(' ')

export function Button({
  href,
  label,
  variant = 'dark',
  full = false,
  hero = false,
}: {
  href: string
  label: string
  variant?: 'dark' | 'light' | 'ink' | 'boxy'
  /** Stretch to the column width, as the two band buttons do. */
  full?: boolean
  /** The hero button is tracked tighter and set lighter than the others. */
  hero?: boolean
}) {
  return (
    <a
      className={join('btn', `btn--${variant}`, full && 'btn--full', hero && 'btn--hero')}
      href={href}
    >
      <span className="btn__label">{label}</span>
    </a>
  )
}
