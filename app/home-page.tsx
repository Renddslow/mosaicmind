'use client'

import { useTina } from 'tinacms/dist/react'
import { ApproachBand } from '@/components/ApproachBand'
import { Hero } from '@/components/Hero'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import { TherapistBand } from '@/components/TherapistBand'
import type { HomeContent, SiteSettings } from '@/lib/content'

type TinaResult<T> = { data: T; query: string; variables: object }

/**
 * Client half of the home page. `useTina` swaps in live values while the Tina
 * editor is open; in a production build it just returns what the server sent.
 */
export default function HomePage({
  page,
  settings,
}: {
  page: TinaResult<{ home: unknown }>
  settings: TinaResult<{ settings: unknown }>
}) {
  const livePage = useTina({ query: page.query, variables: page.variables, data: page.data })
  const liveSettings = useTina({
    query: settings.query,
    variables: settings.variables,
    data: settings.data,
  })

  const home = livePage.data.home as HomeContent
  const site = liveSettings.data.settings as SiteSettings

  return (
    <>
      <SiteHeader settings={site} />
      <Hero hero={home.hero} />
      <TherapistBand therapist={site.therapist} />
      <ApproachBand approach={home.approach} />
      <SiteFooter settings={site} />
    </>
  )
}
