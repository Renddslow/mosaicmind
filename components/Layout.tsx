import type { CSSProperties, ReactNode } from 'react'

const join = (...parts: (string | undefined)[]) => parts.filter(Boolean).join(' ')

export function Section({
  as: Tag = 'section',
  className,
  children,
}: {
  as?: 'section' | 'header' | 'footer'
  className?: string
  children: ReactNode
}) {
  return (
    <Tag className={join('section', className)}>
      <div className="section__inner">{children}</div>
    </Tag>
  )
}

export function Row({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={join('row', className)}>
      <div className="row__inner">{children}</div>
    </div>
  )
}

export function Col({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={join('col', className)}>
      <div className="col__inner">{children}</div>
    </div>
  )
}

/** A rounded image card that fills its column - used for the hero and approach bands. */
export function Panel({ className, image, alt }: { className?: string; image: string; alt: string }) {
  const style: CSSProperties = { backgroundImage: `url(${image})` }
  return (
    <div className={join('col', 'panel', className)}>
      <div className="panel__image" style={style} role="img" aria-label={alt} />
    </div>
  )
}
