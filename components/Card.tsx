import { Col } from './Layout'

export type CardContent = {
  image?: string
  imageAlt?: string
  heading?: string
  body?: string
}

/**
 * One card. `variant` picks the dressing: outlined on About, filled on
 * Services, plain on Contact.
 */
export function Card({
  card,
  variant,
  imageWidth,
}: {
  card: CardContent
  variant: 'outlined' | 'filled' | 'plain'
  imageWidth?: number
}) {
  return (
    <Col className={`card card--${variant}`}>
      {card.image && (
        <div className="card__media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={card.image} alt={card.imageAlt ?? ''} width={imageWidth} />
        </div>
      )}
      {card.heading && <h3 className="card__heading">{card.heading}</h3>}
      {card.body && <p className="card__body">{card.body}</p>}
    </Col>
  )
}
