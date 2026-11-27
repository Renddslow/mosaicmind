import { Button } from './Button'
import { Col, Panel, Row, Section } from './Layout'
import type { HomeContent } from '@/lib/content'

export function Hero({ hero }: { hero: HomeContent['hero'] }) {
  return (
    <Section className="hero">
      <Row className="hero__row">
        <Col className="hero__copy">
          <h1 className="hero__heading">
            <span>{hero.heading}</span>
          </h1>
          <p className="hero__body">{hero.body}</p>
        </Col>
        <Panel className="hero__media" image={hero.image} alt={hero.imageAlt} />
      </Row>

      {/* The button lives in its own row so it can tuck up beside the panel. */}
      <Row className="hero__cta-row">
        <Col className="hero__cta-col">
          <div className="hero__cta">
            <Button href={hero.ctaHref} label={hero.ctaLabel} variant="dark" hero />
          </div>
        </Col>
      </Row>
    </Section>
  )
}
