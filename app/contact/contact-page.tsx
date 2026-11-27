'use client'

import { useTina } from 'tinacms/dist/react'
import { Button } from '@/components/Button'
import { Card } from '@/components/Card'
import { Col, Row, Section } from '@/components/Layout'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import type { ContactContent, SiteSettings } from '@/lib/content'

type TinaResult<T> = { data: T; query: string; variables: object }

export default function ContactPage({
  page,
  settings,
}: {
  page: TinaResult<{ contact: unknown }>
  settings: TinaResult<{ settings: unknown }>
}) {
  const live = useTina({ query: page.query, variables: page.variables, data: page.data })
  const liveSettings = useTina({
    query: settings.query, variables: settings.variables, data: settings.data,
  })
  const contact = live.data.contact as ContactContent
  const site = liveSettings.data.settings as SiteSettings

  return (
    <>
      <SiteHeader settings={site} />

      <Section className="page-section contact">
        <Row>
          <Col>
            <h1 className="page-heading contact__heading">{contact.heading}</h1>
          </Col>
        </Row>
        <Row>
          {contact.cards.map((card) => (
            <Card key={card.heading} card={card} variant="plain" imageWidth={100} />
          ))}
        </Row>
      </Section>

      <Section className="page-section contact-cta">
        <Row className="contact-cta__row">
          <Col className="contact-cta__copy">
            <h2 className="contact-cta__heading">{contact.cta.heading}</h2>
            <p className="contact-cta__body">{contact.cta.body}</p>
          </Col>
          <Col className="contact-cta__action">
            <div>
              <Button href={contact.cta.ctaHref} label={contact.cta.ctaLabel} variant="boxy" />
            </div>
          </Col>
        </Row>
      </Section>

      <SiteFooter settings={site} />
    </>
  )
}
