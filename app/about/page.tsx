import type { Metadata } from 'next'
import client from '@/tina/__generated__/client'
import AboutPage from './about-page'

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await client.queries.about({ relativePath: 'about.json' })
  return { title: data.about.title, description: data.about.description ?? undefined }
}

export default async function Page() {
  const [page, settings] = await Promise.all([
    client.queries.about({ relativePath: 'about.json' }),
    client.queries.settings({ relativePath: 'site.json' }),
  ])
  return <AboutPage page={page} settings={settings} />
}
