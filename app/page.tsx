import type { Metadata } from 'next'
import client from '@/tina/__generated__/client'
import HomePage from './home-page'

const HOME = 'home.json'
const SITE = 'site.json'

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await client.queries.home({ relativePath: HOME })
  return {
    title: data.home.title,
    description: data.home.description ?? undefined,
  }
}

export default async function Page() {
  const [page, settings] = await Promise.all([
    client.queries.home({ relativePath: HOME }),
    client.queries.settings({ relativePath: SITE }),
  ])

  return <HomePage page={page} settings={settings} />
}
