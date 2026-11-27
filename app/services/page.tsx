import type { Metadata } from 'next'
import client from '@/tina/__generated__/client'
import ServicesPage from './services-page'

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await client.queries.service({ relativePath: 'service.json' })
  return { title: data.service.title, description: data.service.description ?? undefined }
}

export default async function Page() {
  const [page, settings] = await Promise.all([
    client.queries.service({ relativePath: 'service.json' }),
    client.queries.settings({ relativePath: 'site.json' }),
  ])
  return <ServicesPage page={page} settings={settings} />
}
