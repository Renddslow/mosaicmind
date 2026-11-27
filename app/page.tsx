import type { Metadata } from 'next'
import client from '@/tina/__generated__/client'
import HomePage from './home-page'

const HOME = 'home.json'
const SITE = 'site.json'

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await client.queries.page({ relativePath: HOME })
  return {
    title: data.page.title ?? 'Mosaic Mind Counseling',
    description: data.page.description ?? undefined,
  }
}

export default async function Page() {
  const [page, settings] = await Promise.all([
    client.queries.page({ relativePath: HOME }),
    client.queries.settings({ relativePath: SITE }),
  ])

  return <HomePage page={page} settings={settings} />
}
