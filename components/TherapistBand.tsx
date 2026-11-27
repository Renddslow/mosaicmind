import { Button } from './Button'
import { Col, Row, Section } from './Layout'
import type { HomeContent } from '@/lib/content'

export function TherapistBand({ therapist }: { therapist: HomeContent['therapist'] }) {
  return (
    <Section className="therapist">
      <Row className="therapist__row">
        <Col className="therapist__col">
          <hgroup className="therapist__heading">
            {therapist.headingLines.map((line) => (
              <h2 key={line}>
                <span>{line}</span>
              </h2>
            ))}
          </hgroup>

          <Row className="therapist__split">
            <Col className="therapist__photo-col">
              <div className="therapist__photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={therapist.photo} alt={therapist.photoAlt} />
              </div>
            </Col>
            <Col className="therapist__copy-col">
              <div className="therapist__body">
                {therapist.body.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
              <div className="therapist__cta">
                <Button href={therapist.ctaHref} label={therapist.ctaLabel} variant="light" full />
              </div>
            </Col>
          </Row>
        </Col>
      </Row>
    </Section>
  )
}
