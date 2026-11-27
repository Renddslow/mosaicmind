import { Button } from './Button'
import { Col, Panel, Row, Section } from './Layout'
import type { HomeContent } from '@/lib/content'

export function ApproachBand({ approach }: { approach: HomeContent['approach'] }) {
  return (
    <Section className="approach">
      <Row className="approach__row">
        <Col className="approach__copy">
          <h3 className="approach__heading">{approach.heading}</h3>
          <p className="approach__body">{approach.body}</p>
          <div className="approach__cta">
            <Button href={approach.ctaHref} label={approach.ctaLabel} variant="dark" full />
          </div>
        </Col>
        <Panel className="approach__media" image={approach.image} alt={approach.imageAlt} />
      </Row>
    </Section>
  )
}
