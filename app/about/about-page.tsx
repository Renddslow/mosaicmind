'use client'

import { useTina } from 'tinacms/dist/react'
import { Button } from '@/components/Button'
import { Card } from '@/components/Card'
import { Col, Row, Section } from '@/components/Layout'
import { PageBanner } from '@/components/PageBanner'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import { TherapistBand } from '@/components/TherapistBand'
import type { AboutContent, SiteSettings } from '@/lib/content'

type TinaResult<T> = { data: T; query: string; variables: object }

export default function AboutPage({
  page,
  settings,
}: {
  page: TinaResult<{ about: unknown }>
  settings: TinaResult<{ settings: unknown }>
}) {
  const live = useTina({ query: page.query, variables: page.variables, data: page.data })
  const liveSettings = useTina({
    query: settings.query, variables: settings.variables, data: settings.data,
  })
  const about = live.data.about as AboutContent
  const site = liveSettings.data.settings as SiteSettings
  const { approach } = about

  return (
    <>
      <SiteHeader settings={site} />

      <PageBanner
        heading={about.banner.heading}
        body={about.banner.body}
        image={about.banner.image}
      />

      <Section className="page-section about-approach">
        <Row className="approach-intro">
          <Col>
            <p className="approach-intro__eyebrow">{approach.eyebrow}</p>
            <h2 className="page-heading approach-intro__heading">{approach.heading}</h2>
          </Col>
        </Row>

        <Row className="about-cards">
          {approach.cards.map((card) => (
            <Card key={card.heading} card={card} variant="outlined" imageWidth={91} />
          ))}
        </Row>

        <Row className="about-cta">
          <Col>
            <Button href={approach.ctaHref} label={approach.ctaLabel} variant="dark" full />
          </Col>
        </Row>
      </Section>

      <TherapistBand therapist={site.therapist} />
      <SiteFooter settings={site} />
    </>
  )
}
