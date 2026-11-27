'use client'

import { useTina } from 'tinacms/dist/react'
import { Button } from '@/components/Button'
import { Card } from '@/components/Card'
import { Col, Row, Section } from '@/components/Layout'
import { Faq } from '@/components/Faq'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import type { CardContent, ServiceContent, SiteSettings } from '@/lib/content'

type TinaResult<T> = { data: T; query: string; variables: object }

/** The grid runs three to a row. */
const rowsOf3 = (cards: CardContent[]) =>
  cards.reduce<CardContent[][]>((rows, card, i) => {
    if (i % 3 === 0) rows.push([])
    rows[rows.length - 1].push(card)
    return rows
  }, [])

export default function ServicesPage({
  page,
  settings,
}: {
  page: TinaResult<{ service: unknown }>
  settings: TinaResult<{ settings: unknown }>
}) {
  const live = useTina({ query: page.query, variables: page.variables, data: page.data })
  const liveSettings = useTina({
    query: settings.query, variables: settings.variables, data: settings.data,
  })
  const service = live.data.service as ServiceContent
  const site = liveSettings.data.settings as SiteSettings

  return (
    <>
      <SiteHeader settings={site} />

      <Section className="page-section services">
        <Row className="services__heading-row">
          <Col>
            <h1 className="page-heading services__heading">{service.heading}</h1>
          </Col>
        </Row>
        {rowsOf3(service.cards).map((row) => (
          <Row className="services__row" key={row[0]?.heading}>
            {row.map((card) => (
              <Card key={card.heading} card={card} variant="filled" />
            ))}
          </Row>
        ))}
      </Section>

      <Section className="services-cta">
        {service.cta.pattern && (
          <div
            className="services-cta__pattern"
            style={{ backgroundImage: `url(${service.cta.pattern})` }}
            aria-hidden
          />
        )}
        <Row className="services-cta__card">
          <Col>
            <h2 className="services-cta__heading">{service.cta.heading}</h2>
            <div>
              <Button href={service.cta.ctaHref} label={service.cta.ctaLabel} variant="ink" />
            </div>
          </Col>
        </Row>
      </Section>

      <Section className="page-section faq-section">
        <Row>
          <Col>
            {service.faq.eyebrow && <p className="faq__eyebrow">{service.faq.eyebrow}</p>}
            <h2 className="page-heading faq__heading">{service.faq.heading}</h2>
            <Faq items={service.faq.items} />
          </Col>
        </Row>
      </Section>

      <SiteFooter settings={site} />
    </>
  )
}
